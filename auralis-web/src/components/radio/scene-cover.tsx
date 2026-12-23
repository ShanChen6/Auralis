import type { MoodTag } from "@/lib/format";
import { sceneFor } from "@/lib/scenes";

/** Ảnh bìa có sẵn theo tâm trạng của bài */
export function SceneCover({ slug, mood, eager }: { slug: string; mood: MoodTag; eager?: boolean }) {
  const { name, color } = sceneFor(slug, mood);
  const src = `/scenes/${name}`;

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
      style={{ backgroundColor: color }}
    />
  );
}
