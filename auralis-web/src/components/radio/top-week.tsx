import Link from "next/link";
import { MOODS } from "@/lib/format";
import type { RankedPost } from "@/lib/types";
import { CoverArt } from "./cover-art";
import { PlayPostButton } from "./play-post-button";

/** "Nghe nhiều trong tuần" – bảng xếp hạng theo lượt nghe tuần này */
export function TopOfWeek({ posts }: { posts: RankedPost[] }) {
  if (posts.length === 0) return null;
  return (
    <ol className="divide-y divide-border border-y border-border">
      {posts.map((post, i) => (
        <li key={post.id} className="flex items-center gap-3 py-3">
          <span className="w-6 shrink-0 font-display text-xl font-semibold text-muted tabular-nums">{i + 1}</span>
          <div className="size-14 shrink-0 overflow-hidden rounded-lg">
            <CoverArt slug={post.slug} mood={post.moodTag} coverUrl={post.coverUrl} title={post.title} />
          </div>
          <div className="min-w-0 flex-1">
            <Link href={`/radio/${post.slug}`} className="block truncate font-medium text-foreground transition-colors hover:text-primary">
              {post.title}
            </Link>
            <p className="mt-0.5 truncate text-sm text-muted">
              {MOODS[post.moodTag]?.label}
              {post.weeklyListens > 0 && ` · ${post.weeklyListens} lượt nghe`}
            </p>
          </div>
          <PlayPostButton post={post} queue={posts} variant="ghost" size="icon" />
        </li>
      ))}
    </ol>
  );
}
