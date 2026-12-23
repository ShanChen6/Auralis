import { ArrowLeft, BookOpen, CalendarDays, Clock3, Mic2, Music2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CoverArt } from "@/components/radio/cover-art";
import { PlayPostButton } from "@/components/radio/play-post-button";
import { ReadingProgress } from "@/components/radio/reading-progress";
import { ReadingSizeControl } from "@/components/radio/reading-size";
import { RelatedPosts } from "@/components/radio/related-posts";
import { SoundscapeMixer } from "@/components/radio/soundscape-mixer";
import { StoryReader } from "@/components/radio/story-reader";
import { getFeaturedPosts, getPost } from "@/lib/api";
import { categoryMoodLabel, formatDate, formatDurationLabel, musicLabel, readingTimeLabel, voiceLabel } from "@/lib/format";

/** Số Radio mẫu luôn có trong seed – dùng khi API tắt lúc build */
const FALLBACK_SLUG = "tram-dem-mua";

export async function generateStaticParams() {
  const featured = await getFeaturedPosts();
  return featured?.length ? featured.map((p) => ({ slug: p.slug })) : [{ slug: FALLBACK_SLUG }];
}

export async function generateMetadata({ params }: PageProps<"/radio/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Không tìm thấy" };
  return {
    title: post.title,
    description: post.summary ?? undefined,
    openGraph: {
      siteName: "Auralis",
      locale: "vi_VN",
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      authors: [post.author.displayName],
    },
  };
}

export default function RadioPage(props: PageProps<"/radio/[slug]">) {
  return (
    <Suspense fallback={<RadioSkeleton />}>
      <RadioDetail params={props.params} />
    </Suspense>
  );
}

async function RadioDetail({ params }: Pick<PageProps<"/radio/[slug]">, "params">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const isAi = post.voiceName?.endsWith("Neural") ?? false;
  const meta = [
    ...(post.audioUrl
      ? [
          { icon: Mic2, text: post.narrator ? `CTV · ${post.narrator.displayName}` : voiceLabel(post.voiceName, isAi) },
          { icon: Music2, text: musicLabel(post.backgroundMusic) },
          { icon: Clock3, text: formatDurationLabel(post.duration) },
        ]
      : []),
    ...(post.wordCount > 0 ? [{ icon: BookOpen, text: readingTimeLabel(post.wordCount) }] : []),
    { icon: CalendarDays, text: formatDate(post.publishedAt) },
  ];

  return (
    <article>
      <ReadingProgress targetId="noi-dung" />
      <header className="relative overflow-hidden">
        <div className="absolute inset-0">
          <CoverArt slug={post.slug} mood={post.moodTag} coverUrl={post.coverUrl} title={post.title} eager />
        </div>
        <div className="scene-scrim absolute inset-0" />
        <div className="relative mx-auto flex min-h-[460px] max-w-6xl flex-col justify-between gap-16 px-4 pt-4 pb-8 text-white sm:min-h-[500px] sm:px-6 sm:pb-12">
          <Link
            href="/"
            className="-ml-3 inline-flex h-11 items-center gap-2 self-start rounded-full bg-black/35 px-4 text-sm transition-colors hover:bg-black/55"
          >
            <ArrowLeft className="size-4" />
            Về trạm
          </Link>
          <div>
            <p className="text-sm text-white/85">{categoryMoodLabel(post.category?.name, post.moodTag)}</p>
            <h1 className="mt-1 max-w-2xl font-display text-4xl leading-[1.1] font-semibold text-balance sm:text-6xl">
              {post.title}
            </h1>
            <p className="mt-3 text-white/90">Viết bởi {post.author.displayName}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white">
              {meta.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-1.5">
                  <Icon className="size-4" />
                  {text}
                </li>
              ))}
            </ul>
            {post.audioUrl && (
              <div className="mt-6">
                <PlayPostButton post={post} label="Nghe số này" size="lg" variant="onScene" />
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="max-w-2xl">
          {post.summary && <p className="mb-8 font-serif text-xl leading-relaxed text-muted italic">{post.summary}</p>}
          <div className="mb-4 flex justify-end">
            <ReadingSizeControl />
          </div>
          <div id="noi-dung">
            <StoryReader post={post} />
          </div>
          {post.timestamps.length > 0 && (
            <p className="mt-8 text-sm text-muted">Mẹo: bấm vào một đoạn văn để nghe từ đoạn đó.</p>
          )}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SoundscapeMixer />
        </div>
      </div>

      <RelatedPosts post={post} />
    </article>
  );
}

function RadioSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-[460px] bg-surface sm:h-[500px]" />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        <div className="max-w-2xl space-y-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="h-24 rounded-xl bg-surface" />
          ))}
        </div>
      </div>
    </div>
  );
}
