import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  countWords,
  estimateTimestamps,
  splitParagraphs,
} from '../common/text.js';
import {
  AudioSource,
  AudioStatus,
  NarrationStatus,
  PostStatus,
} from '../generated/prisma/enums.js';
import type { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { audioFields } from '../radio-queue/audio-plan.js';
import { RadioQueueService } from '../radio-queue/radio-queue.service.js';
import { ContentEvents } from '../security/web-revalidator.service.js';
import { StorageService } from '../storage/storage.service.js';
import type { StaffAudioInput } from '../studio/studio.schemas.js';
import type {
  ApprovePostInput,
  RejectInput,
  UpdatePostInput,
} from './moderation.schemas.js';

const reviewSelect = {
  id: true,
  slug: true,
  title: true,
  summary: true,
  moodTag: true,
  status: true,
  audioSource: true,
  audioStatus: true,
  audioUrl: true,
  duration: true,
  voiceName: true,
  backgroundMusic: true,
  isFeatured: true,
  rejectReason: true,
  createdAt: true,
  publishedAt: true,
  author: { select: { username: true, displayName: true } },
  narrator: { select: { username: true, displayName: true } },
  category: { select: { slug: true, name: true } },
  content: { select: { content: true, wordCount: true } },
} satisfies Prisma.PostSelect;

export type ReviewPost = Prisma.PostGetPayload<{ select: typeof reviewSelect }>;

const narrationSelect = {
  id: true,
  status: true,
  audioUrl: true,
  duration: true,
  note: true,
  rejectReason: true,
  createdAt: true,
  updatedAt: true,
  narrator: { select: { username: true, displayName: true } },
  post: {
    select: {
      id: true,
      slug: true,
      title: true,
      audioStatus: true,
      content: { select: { content: true } },
    },
  },
} satisfies Prisma.NarrationClaimSelect;

export type ReviewNarration = Prisma.NarrationClaimGetPayload<{
  select: typeof narrationSelect;
}>;

@Injectable()
export class ModerationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly events: ContentEvents,
    private readonly storage: StorageService,
    private readonly radioQueue: RadioQueueService,
  ) {}

  async stats(): Promise<{
    pendingPosts: number;
    submittedNarrations: number;
    publishedPosts: number;
    rejectedPosts: number;
  }> {
    const [pendingPosts, submittedNarrations, publishedPosts, rejectedPosts] =
      await Promise.all([
        this.prisma.post.count({ where: { status: PostStatus.PENDING } }),
        this.prisma.narrationClaim.count({
          where: { status: NarrationStatus.SUBMITTED },
        }),
        this.prisma.post.count({ where: { status: PostStatus.PUBLISHED } }),
        this.prisma.post.count({ where: { status: PostStatus.REJECTED } }),
      ]);
    return { pendingPosts, submittedNarrations, publishedPosts, rejectedPosts };
  }

  listPosts(status: PostStatus): Promise<ReviewPost[]> {
    return this.prisma.post.findMany({
      where: { status },
      // Hàng chờ duyệt: bài cũ trước; các trạng thái khác: mới nhất trước
      orderBy: { createdAt: status === PostStatus.PENDING ? 'asc' : 'desc' },
      take: 100,
      select: reviewSelect,
    });
  }

  async approvePost(
    reviewerId: string,
    id: string,
    input: ApprovePostInput,
  ): Promise<ReviewPost> {
    const post = await this.findPost(id);
    if (post.status !== PostStatus.PENDING) {
      throw new ConflictException('Chỉ duyệt được bài đang chờ duyệt');
    }
    if (post.audioStatus === AudioStatus.PROCESSING) {
      throw new ConflictException(
        'Radio AI đang được tạo, hãy đợi xong rồi duyệt',
      );
    }
    const published = await this.prisma.post.update({
      where: { id },
      data: {
        status: PostStatus.PUBLISHED,
        publishedAt: new Date(),
        rejectReason: null,
        reviewer: { connect: { id: reviewerId } },
        ...(input.moodTag ? { moodTag: input.moodTag } : {}),
        ...(input.isFeatured !== undefined
          ? { isFeatured: input.isFeatured }
          : {}),
      },
      select: reviewSelect,
    });
    await this.events.postsChanged([published.slug]);
    return published;
  }

  async rejectPost(
    reviewerId: string,
    id: string,
    input: RejectInput,
  ): Promise<ReviewPost> {
    const post = await this.findPost(id);
    if (post.status !== PostStatus.PENDING) {
      throw new ConflictException('Chỉ từ chối được bài đang chờ duyệt');
    }
    return this.prisma.post.update({
      where: { id },
      data: {
        status: PostStatus.REJECTED,
        rejectReason: input.reason,
        reviewer: { connect: { id: reviewerId } },
      },
      select: reviewSelect,
    });
  }

  /** Biên tập bài viết. Slug giữ nguyên khi đổi tiêu đề để không hỏng link đã chia sẻ. */
  async updatePost(id: string, input: UpdatePostInput): Promise<ReviewPost> {
    const current = await this.findPost(id);
    const { content, categorySlug, summary, ...rest } = input;
    if (categorySlug) {
      const category = await this.prisma.category.findUnique({
        where: { slug: categorySlug },
        select: { id: true },
      });
      if (!category) throw new BadRequestException('Chuyên mục không tồn tại');
    }
    const post = await this.prisma.post.update({
      where: { id },
      data: {
        ...rest,
        ...(summary !== undefined ? { summary: summary || null } : {}),
        ...(categorySlug !== undefined
          ? {
              category: categorySlug
                ? { connect: { slug: categorySlug } }
                : { disconnect: true },
            }
          : {}),
        ...(content !== undefined
          ? {
              content: {
                update: {
                  content,
                  wordCount: countWords(content),
                  // Đoạn văn đã đổi: ước lượng lại mốc thời gian theo audio đang có
                  ...(current.audioUrl && current.duration
                    ? {
                        timestamps: estimateTimestamps(
                          splitParagraphs(content),
                          current.duration,
                        ),
                      }
                    : {}),
                },
              },
            }
          : {}),
      },
      select: reviewSelect,
    });
    if (post.status === PostStatus.PUBLISHED) {
      await this.events.postsChanged([post.slug]);
    }
    return post;
  }

  /** Gỡ bài khỏi trang công khai, đưa về hàng chờ duyệt để sửa, đăng lại hoặc từ chối */
  async unpublishPost(id: string): Promise<ReviewPost> {
    const current = await this.findPost(id);
    if (current.status !== PostStatus.PUBLISHED) {
      throw new ConflictException('Chỉ gỡ được bài đã xuất bản');
    }
    const post = await this.prisma.post.update({
      where: { id },
      data: {
        status: PostStatus.PENDING,
        publishedAt: null,
        isFeatured: false,
      },
      select: reviewSelect,
    });
    await this.events.postsChanged([post.slug]);
    return post;
  }

  listNarrations(status: NarrationStatus): Promise<ReviewNarration[]> {
    return this.prisma.narrationClaim.findMany({
      where: { status },
      orderBy: { updatedAt: 'asc' },
      take: 100,
      select: narrationSelect,
    });
  }

  /** Duyệt bản lồng tiếng: gắn audio vào bài, các bản khác của bài đó bị từ chối */
  async approveNarration(id: string): Promise<ReviewNarration> {
    const claim = await this.prisma.narrationClaim.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        audioUrl: true,
        duration: true,
        narratorId: true,
        post: {
          select: {
            id: true,
            audioStatus: true,
            content: { select: { content: true } },
          },
        },
      },
    });
    if (!claim) throw new NotFoundException('Không tìm thấy bản lồng tiếng');
    if (
      claim.status !== NarrationStatus.SUBMITTED ||
      !claim.audioUrl ||
      !claim.duration
    ) {
      throw new ConflictException('Chỉ duyệt được bản lồng tiếng đã nộp');
    }
    if (claim.post.audioStatus !== AudioStatus.TEXT_ONLY) {
      throw new ConflictException('Bài viết này đã có giọng đọc');
    }
    const paragraphs = splitParagraphs(claim.post.content?.content ?? '');

    const approved = await this.prisma.$transaction(async (tx) => {
      await tx.post.update({
        where: { id: claim.post.id },
        data: {
          audioUrl: claim.audioUrl,
          duration: claim.duration,
          audioSource: AudioSource.UPLOAD,
          audioStatus: AudioStatus.READY,
          voiceName: null,
          narrator: { connect: { id: claim.narratorId } },
          content: {
            update: {
              timestamps: estimateTimestamps(paragraphs, claim.duration ?? 0),
            },
          },
        },
      });
      await tx.narrationClaim.updateMany({
        where: {
          postId: claim.post.id,
          id: { not: id },
          status: { in: [NarrationStatus.CLAIMED, NarrationStatus.SUBMITTED] },
        },
        data: {
          status: NarrationStatus.REJECTED,
          rejectReason: 'Bài viết đã có giọng đọc khác được chọn. Cảm ơn bạn!',
        },
      });
      return tx.narrationClaim.update({
        where: { id },
        data: { status: NarrationStatus.APPROVED, rejectReason: null },
        select: narrationSelect,
      });
    });
    await this.events.postsChanged([approved.post.slug]);
    return approved;
  }

  async rejectNarration(
    id: string,
    input: RejectInput,
  ): Promise<ReviewNarration> {
    const claim = await this.prisma.narrationClaim.findUnique({
      where: { id },
      select: { status: true },
    });
    if (!claim) throw new NotFoundException('Không tìm thấy bản lồng tiếng');
    if (claim.status !== NarrationStatus.SUBMITTED) {
      throw new ConflictException('Chỉ từ chối được bản lồng tiếng đã nộp');
    }
    return this.prisma.narrationClaim.update({
      where: { id },
      data: { status: NarrationStatus.REJECTED, rejectReason: input.reason },
      select: narrationSelect,
    });
  }

  /**
   * Ban biên tập tạo / thay giọng đọc cho bài viết (VD: bài chữ của người dùng):
   * Radio AI (đưa vào hàng đợi) hoặc bản thu tải lên.
   */
  async attachAudio(id: string, audio: StaffAudioInput): Promise<ReviewPost> {
    const post = await this.prisma.post.findUnique({
      where: { id },
      select: { audioStatus: true, content: { select: { content: true } } },
    });
    if (!post) throw new NotFoundException('Không tìm thấy bài viết');
    if (post.audioStatus === AudioStatus.PROCESSING) {
      throw new ConflictException('Radio AI của bài này đang được tạo');
    }
    if (audio.mode === 'upload' && !this.storage.ownsUrl(audio.audioUrl)) {
      throw new BadRequestException(
        'audioUrl phải là file đã tải lên kho lưu trữ của Auralis',
      );
    }

    const fields = audioFields(
      audio,
      splitParagraphs(post.content?.content ?? ''),
    );
    const updated = await this.prisma.post.update({
      where: { id },
      data: {
        ...fields.post,
        // Giọng đọc mới do ban biên tập tạo → bỏ gắn CTV cũ (nếu có)
        narrator: { disconnect: true },
        ...(fields.timestamps
          ? { content: { update: { timestamps: fields.timestamps } } }
          : {}),
      },
      select: reviewSelect,
    });

    if (audio.mode === 'ai') {
      try {
        await this.radioQueue.enqueue({
          postId: id,
          voice: audio.voice,
          music: audio.music,
        });
      } catch (error) {
        await this.prisma.post.update({
          where: { id },
          data: { audioStatus: AudioStatus.FAILED },
        });
        throw error;
      }
    } else if (updated.status === PostStatus.PUBLISHED) {
      await this.events.postsChanged([updated.slug]);
    }
    return updated;
  }

  private async findPost(id: string) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      select: {
        id: true,
        status: true,
        audioStatus: true,
        audioUrl: true,
        duration: true,
      },
    });
    if (!post) throw new NotFoundException('Không tìm thấy bài viết');
    return post;
  }
}
