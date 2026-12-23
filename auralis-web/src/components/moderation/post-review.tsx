"use client";

import { Check, ExternalLink, EyeOff, Pencil, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { MOODS, type MoodTag, formatDate, formatTime, musicLabel, voiceLabel } from "@/lib/format";
import type { PostEdit, ReviewPost } from "@/lib/moderation";
import { AI_AUDIO_ENABLED, POST_STATUS, estimateMinutes } from "@/lib/studio";
import { type AttachedAudio, AudioCreator } from "./audio-creator";
import { PostEditor } from "./post-editor";
import { Fact, RejectForm, StoryText } from "./review-parts";

function audioSummary(post: ReviewPost): string {
  const voice = post.narrator
    ? `Giọng: ${post.narrator.displayName}`
    : post.voiceName
      ? voiceLabel(post.voiceName, post.audioSource !== "UPLOAD")
      : "Bản thu đính kèm";
  const music = post.backgroundMusic ? ` · ${musicLabel(post.backgroundMusic)}` : "";
  return `${voice}${music} · ${formatTime(post.duration)}`;
}

function noAudioText(post: ReviewPost): string {
  if (post.audioStatus === "PROCESSING") return "Radio AI đang được tạo…";
  if (AI_AUDIO_ENABLED && post.audioStatus === "FAILED") return "Lần tạo Radio AI trước bị lỗi.";
  return "Bài chỉ có chữ, có thể xuất bản ngay.";
}

export function PostReview({
  post,
  categories,
  canEdit,
  editing,
  onEditing,
  onApprove,
  onReject,
  onUnpublish,
  onUpdate,
  onAttachAudio,
}: {
  post: ReviewPost;
  categories: { slug: string; name: string }[];
  /** API đang chạy có hỗ trợ sửa và gỡ bài */
  canEdit: boolean;
  editing: boolean;
  onEditing: (editing: boolean) => void;
  onApprove: (input: { moodTag: MoodTag; isFeatured: boolean }) => Promise<boolean>;
  onReject: (reason: string) => Promise<boolean>;
  onUnpublish: () => Promise<boolean>;
  onUpdate: (input: PostEdit) => Promise<boolean>;
  onAttachAudio: (audio: AttachedAudio) => Promise<boolean>;
}) {
  const [mood, setMood] = useState<MoodTag>(post.moodTag);
  const [featured, setFeatured] = useState(post.isFeatured);
  const [confirm, setConfirm] = useState<"reject" | "unpublish" | null>(null);
  const [busy, setBusy] = useState(false);
  const status = POST_STATUS[post.status];
  const pending = post.status === "PENDING";
  const processing = post.audioStatus === "PROCESSING";
  const words = post.content?.wordCount ?? 0;

  async function run(action: () => Promise<boolean>) {
    setBusy(true);
    await action();
    setBusy(false);
  }

  return (
    <article>
      <header className="flex flex-wrap items-start gap-x-4 gap-y-4 border-b border-border px-5 py-5 sm:px-6">
        <div className="min-w-0 flex-1 basis-72">
          <Badge tone={status.tone}>{status.label}</Badge>
          <h2 className="mt-2 font-display text-2xl leading-tight font-semibold text-balance text-foreground sm:text-3xl">{post.title}</h2>
        </div>
        {!editing && (
          <div className="flex flex-wrap gap-2">
            {canEdit && (
              <Button size="sm" variant="ghost" onClick={() => onEditing(true)}>
                <Pencil className="size-3.5" />
                Sửa bài
              </Button>
            )}
            {post.status === "PUBLISHED" && (
              <>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/radio/${post.slug}`} target="_blank">
                    <ExternalLink className="size-3.5" />
                    Xem trên trang
                  </Link>
                </Button>
                {canEdit && (
                  <Button size="sm" variant="outline" onClick={() => setConfirm("unpublish")}>
                    <EyeOff className="size-3.5" />
                    Gỡ bài
                  </Button>
                )}
              </>
            )}
            {pending && (
              <>
                <Button size="sm" variant="outline" disabled={busy} onClick={() => setConfirm("reject")}>
                  <X className="size-3.5" />
                  Từ chối
                </Button>
                <Button
                  size="sm"
                  disabled={busy || processing}
                  onClick={() => void run(() => onApprove({ moodTag: mood, isFeatured: featured }))}
                >
                  <Check className="size-3.5" />
                  Duyệt và đăng
                </Button>
              </>
            )}
          </div>
        )}
      </header>

      {!editing && confirm === "reject" && pending && (
        <RejectForm busy={busy} onReject={(reason) => void run(() => onReject(reason))} onCancel={() => setConfirm(null)} />
      )}
      {!editing && confirm === "unpublish" && post.status === "PUBLISHED" && (
        <div className="flex flex-wrap items-center gap-3 border-b border-border bg-danger/5 px-5 py-4 text-sm text-foreground sm:px-6">
          <p className="min-w-0 flex-1 basis-60">Bài sẽ biến mất khỏi trang công khai và trở lại mục Chờ duyệt.</p>
          <Button size="sm" variant="outline" disabled={busy} onClick={() => void run(onUnpublish)}>
            Xác nhận gỡ
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setConfirm(null)}>
            Hủy
          </Button>
        </div>
      )}

      {editing ? (
        <PostEditor post={post} categories={categories} onSave={onUpdate} onCancel={() => onEditing(false)} />
      ) : (
        <div className="grid xl:grid-cols-[minmax(0,1fr)_280px]">
          <aside className="border-b border-border px-5 py-5 sm:px-6 xl:order-last xl:border-b-0 xl:border-l">
            <dl className="divide-y divide-border">
              <Fact label="Người gửi">{post.author.displayName}</Fact>
              <Fact label="Ngày gửi">{formatDate(post.createdAt)}</Fact>
              {post.publishedAt && <Fact label="Ngày đăng">{formatDate(post.publishedAt)}</Fact>}
              <Fact label="Chuyên mục">{post.category?.name ?? "Chưa chọn"}</Fact>
              <Fact label="Độ dài">
                {words.toLocaleString("vi-VN")} từ · {estimateMinutes(words)} phút
              </Fact>
            </dl>
            <div className="mt-4 space-y-4 border-t border-border pt-4">
              <label className="block text-sm text-muted">
                Tâm trạng
                <Select
                  value={mood}
                  onChange={(e) => {
                    const value = e.target.value as MoodTag;
                    setMood(value);
                    if (!pending) void onUpdate({ moodTag: value });
                  }}
                  className="mt-1.5 rounded-lg text-sm"
                >
                  {(Object.keys(MOODS) as MoodTag[]).map((m) => (
                    <option key={m} value={m}>
                      {MOODS[m].label}
                    </option>
                  ))}
                </Select>
              </label>
              <label className="flex min-h-11 items-center gap-3 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => {
                    setFeatured(e.target.checked);
                    if (!pending) void onUpdate({ isFeatured: e.target.checked });
                  }}
                  className="size-5 accent-[var(--primary)]"
                />
                Nổi bật trên trang chủ
              </label>
            </div>
          </aside>

          <div className="min-w-0 px-5 py-6 sm:px-6">
            {post.rejectReason && (
              <p className="mb-6 rounded-lg border border-danger/25 bg-danger/10 px-4 py-3 text-sm text-danger">
                Lý do từ chối: {post.rejectReason}
              </p>
            )}
            <section aria-label="Âm thanh" className="mb-8 space-y-3 rounded-lg border border-border bg-background/50 p-4">
              <p className="text-sm text-muted">{post.audioUrl ? audioSummary(post) : noAudioText(post)}</p>
              {post.audioUrl && <audio src={post.audioUrl} controls preload="metadata" className="w-full" />}
              {!processing && post.status !== "REJECTED" && (
                <AudioCreator hasAudio={Boolean(post.audioUrl)} onSubmit={onAttachAudio} />
              )}
            </section>
            {post.summary && <p className="mb-6 max-w-[68ch] font-serif text-lg text-muted italic">{post.summary}</p>}
            {post.content && <StoryText content={post.content.content} />}
          </div>
        </div>
      )}
    </article>
  );
}
