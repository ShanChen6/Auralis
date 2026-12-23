import type { PostCard } from "./types";

/** Nối các danh sách, bỏ bài trùng, giữ nguyên thứ tự */
export function mergePosts(...lists: PostCard[][]): PostCard[] {
  const seen = new Set<string>();
  return lists.flat().filter((p) => !seen.has(p.id) && seen.add(p.id));
}

export function pickRelated(currentId: string, sameMood: PostCard[], latest: PostCard[], count: number): PostCard[] {
  return mergePosts(sameMood, latest)
    .filter((p) => p.id !== currentId)
    .slice(0, count);
}

/**
 * Bài trên sân khấu trang chủ và danh sách bên dưới. Chưa có bài nào được chọn nổi bật
 * thì đưa các bài mới nhất lên sân khấu và không lặp lại chúng ở dưới.
 */
export function arrangeHome(featured: PostCard[], latest: PostCard[], stageSize = 5) {
  if (featured.length > 0) return { stage: featured, list: latest };
  return { stage: latest.slice(0, stageSize), list: latest.slice(stageSize) };
}
