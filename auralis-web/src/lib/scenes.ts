import type { MoodTag } from "./format";

/** Màu trung bình của từng ảnh trong public/scenes, hiện khi ảnh đang tải hoặc không tải được */
const COLORS: Record<MoodTag, string[]> = {
  CALM: ["#29434d", "#494b48", "#243e49"],
  HEALING: ["#798565", "#6c7d52", "#b2ab93"],
  NOSTALGIC: ["#7e5042", "#9f7e4a", "#573328"],
  MELANCHOLY: ["#37476e", "#89989b", "#8c98a3"],
  ROMANTIC: ["#795151", "#3d2935", "#71525d"],
  HOPEFUL: ["#666172", "#94968d", "#a1b594"],
  LONELY: ["#10283d", "#34425b", "#1a3d4e"],
  MOTIVATED: ["#a06052", "#9f5a3a", "#c1806b"],
};

function hash(text: string): number {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

/** Slug quyết định ảnh nào trong nhóm tâm trạng, nên mỗi bài luôn giữ nguyên một ảnh ở mọi nơi. */
export function sceneFor(slug: string, mood: MoodTag): { name: string; color: string } {
  const known = mood in COLORS ? mood : "CALM";
  const colors = COLORS[known];
  const index = hash(slug) % colors.length;
  return { name: `${known.toLowerCase()}-${index + 1}`, color: colors[index] };
}
