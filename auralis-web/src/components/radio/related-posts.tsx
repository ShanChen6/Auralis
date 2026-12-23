import { getPosts } from "@/lib/api";
import { pickRelated } from "@/lib/posts";
import type { PostCard } from "@/lib/types";
import { PostTile } from "./post-tile";

const COUNT = 3;

/** "Đọc tiếp" cuối bài: ưu tiên bài cùng tâm trạng, thiếu thì bù bằng bài mới nhất */
export async function RelatedPosts({ post }: { post: PostCard }) {
  const [sameMood, latest] = await Promise.all([getPosts({ mood: post.moodTag }), getPosts()]);
  const related = pickRelated(post.id, sameMood?.items ?? [], latest?.items ?? [], COUNT);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-title" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-20">
      <h2 id="related-title" className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
        Đọc tiếp
      </h2>
      <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((p) => (
          <PostTile key={p.id} post={p} queue={related} />
        ))}
      </div>
    </section>
  );
}
