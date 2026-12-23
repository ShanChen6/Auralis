import { BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MOODS, formatDurationLabel } from "@/lib/format";
import type { PostCard } from "@/lib/types";
import { CoverArt } from "./cover-art";
import { PlayPostButton } from "./play-post-button";

export function PostTile({ post, queue }: { post: PostCard; queue: PostCard[] }) {
  const href = `/radio/${post.slug}`;
  const mood = MOODS[post.moodTag]?.label;
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
        <Link href={href} tabIndex={-1} aria-hidden className="block size-full">
          <CoverArt
            slug={post.slug}
            mood={post.moodTag}
            coverUrl={post.coverUrl}
            title={post.title}
            className="transition-transform duration-700 ease-calm group-hover:scale-[1.03]"
          />
        </Link>
        {post.audioUrl ? (
          <PlayPostButton post={post} queue={queue} variant="onScene" size="icon" className="absolute right-3 bottom-3" />
        ) : (
          <Button asChild variant="onScene" size="icon" className="absolute right-3 bottom-3">
            <Link href={href} aria-label={`Đọc ${post.title}`}>
              <BookOpen className="size-4" />
            </Link>
          </Button>
        )}
      </div>
      <h3 className="mt-3 font-display text-xl leading-snug font-semibold text-balance">
        <Link href={href} className="text-foreground transition-colors hover:text-primary">
          {post.title}
        </Link>
      </h3>
      {post.summary && <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{post.summary}</p>}
      <p className="mt-2 text-sm text-muted">
        {mood} · {post.audioUrl ? formatDurationLabel(post.duration) : "Bài đọc"}
      </p>
    </article>
  );
}
