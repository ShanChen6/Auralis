import type { Metadata } from "next";
import Link from "next/link";
import { PostFeed } from "@/components/radio/post-feed";
import { SceneCover } from "@/components/radio/scene-cover";
import { getPosts } from "@/lib/api";
import { MOOD_LIST } from "@/lib/format";

export const metadata: Metadata = {
  title: "Khám phá",
  description: "Chọn tản văn theo tâm trạng của bạn lúc này.",
};

export default async function ExplorePage() {
  const posts = await getPosts();
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-balance text-foreground sm:text-5xl">Hôm nay bạn thấy thế nào?</h1>
      <p className="mt-3 max-w-2xl text-muted">Chọn một tâm trạng, trạm sẽ tìm bài hợp với bạn lúc này.</p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {MOOD_LIST.map(({ tag, label, slug }) => (
          <li key={tag}>
            <Link href={`/kham-pha/${slug}`} className="group relative block aspect-[3/2] overflow-hidden rounded-xl">
              <div className="size-full transition-transform duration-700 ease-calm group-hover:scale-[1.03]">
                <SceneCover slug={slug} mood={tag} />
              </div>
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/60 to-transparent px-4 pt-12 pb-3 font-display text-lg font-semibold text-white sm:text-xl">
                {label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <section aria-labelledby="all-posts-title" className="pt-16">
        <h2 id="all-posts-title" className="mb-6 font-display text-2xl font-semibold text-foreground sm:text-3xl">
          Tất cả bài viết
        </h2>
        <PostFeed initial={posts} />
      </section>
    </div>
  );
}
