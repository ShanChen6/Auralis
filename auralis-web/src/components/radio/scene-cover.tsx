"use client";

import { Suspense, lazy, useState } from "react";
import type { MoodTag } from "@/lib/format";
import { SCENES_PER_MOOD, slugSeed } from "./scenes/pick";

// Tranh SVG chỉ được tải khi ảnh bị lỗi
const MoodScene = lazy(() => import("./mood-scene").then((m) => ({ default: m.MoodScene })));

/** Màu trung bình của từng ảnh trong public/scenes, hiện trong lúc ảnh đang tải */
const COLORS: Record<MoodTag, [string, string, string]> = {
  CALM: ["#29434d", "#494b48", "#243e49"],
  HEALING: ["#798565", "#6c7d52", "#b2ab93"],
  NOSTALGIC: ["#7e5042", "#9f7e4a", "#573328"],
  MELANCHOLY: ["#37476e", "#89989b", "#8c98a3"],
  ROMANTIC: ["#795151", "#3d2935", "#71525d"],
  HOPEFUL: ["#666172", "#94968d", "#a1b594"],
  LONELY: ["#10283d", "#34425b", "#1a3d4e"],
  MOTIVATED: ["#a06052", "#9f5a3a", "#c1806b"],
};

/** Ảnh bìa có sẵn theo tâm trạng (public/scenes); ảnh không tải được thì vẽ cảnh SVG tương ứng. */
export function SceneCover({ slug, mood, eager }: { slug: string; mood: MoodTag; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  const known = mood in COLORS ? mood : "CALM";
  const index = slugSeed(slug) % SCENES_PER_MOOD;
  const src = `/scenes/${known.toLowerCase()}-${index + 1}`;

  if (failed) {
    return (
      <Suspense>
        <MoodScene slug={slug} mood={known} />
      </Suspense>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- đã nén sẵn hai cỡ, không cần tối ưu lúc chạy
    <img
      // Ảnh có thể đã lỗi trước khi React gắn onError vào trang dựng sẵn từ server
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0 && img.currentSrc) setFailed(true);
      }}
      onError={() => setFailed(true)}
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
      style={{ backgroundColor: COLORS[known][index] }}
    />
  );
}
