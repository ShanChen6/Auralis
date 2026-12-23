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
