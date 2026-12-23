import type { MoodTag } from "@/lib/format";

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

/** Ảnh bìa có sẵn: slug quyết định ảnh nào trong nhóm tâm trạng, nên mỗi bài luôn giữ nguyên một ảnh. */
export function SceneCover({ slug, mood, eager }: { slug: string; mood: MoodTag; eager?: boolean }) {
  const known = mood in COLORS ? mood : "CALM";
  const colors = COLORS[known];
  const index = hash(slug) % colors.length;
  const src = `/scenes/${known.toLowerCase()}-${index + 1}`;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- đã nén sẵn hai cỡ, không cần tối ưu lúc chạy
    <img
      src={`${src}.webp`}
      srcSet={`${src}-480.webp 480w, ${src}.webp 1248w`}
      sizes={eager ? "100vw" : "auto, 480px"}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      width={1248}
      height={832}
      alt=""
      draggable={false}
      className="block size-full object-cover"
      style={{ backgroundColor: colors[index] }}
    />
  );
}
