export const SCENES_PER_MOOD = 3;

/** Slug quyết định cảnh nào trong nhóm tâm trạng, nên mỗi bài luôn giữ nguyên một ảnh. */
export function slugSeed(slug: string): number {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}
