import type { MoodTag } from "@/lib/format";
import { CALM_SCENES } from "./scenes/calm";
import { HEALING_SCENES } from "./scenes/healing";
import { NOSTALGIC_SCENES } from "./scenes/nostalgic";
import { MELANCHOLY_SCENES } from "./scenes/melancholy";
import { ROMANTIC_SCENES } from "./scenes/romantic";
import { HOPEFUL_SCENES } from "./scenes/hopeful";
import { LONELY_SCENES } from "./scenes/lonely";
import { MOTIVATED_SCENES } from "./scenes/motivated";
import { slugSeed } from "./scenes/pick";
import { type Scene, createRand } from "./scenes/shared";

const SCENES: Record<MoodTag, Scene[]> = {
  CALM: CALM_SCENES,
  HEALING: HEALING_SCENES,
  NOSTALGIC: NOSTALGIC_SCENES,
  MELANCHOLY: MELANCHOLY_SCENES,
  ROMANTIC: ROMANTIC_SCENES,
  HOPEFUL: HOPEFUL_SCENES,
  LONELY: LONELY_SCENES,
  MOTIVATED: MOTIVATED_SCENES,
};

/** Cảnh vẽ bằng SVG, dùng thay khi ảnh trong public/scenes không tải được. */
export function MoodScene({ slug, mood }: { slug: string; mood: MoodTag }) {
  const seed = slugSeed(slug);
  const scenes = SCENES[mood] ?? SCENES.CALM;
  const scene = scenes[seed % scenes.length];
  // Lệch nhẹ tông màu để hai bài trùng cảnh cũng không trông y hệt nhau
  const tint = [0, -10, 7, -16][(seed >>> 5) % 4];
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="block size-full"
      style={{ background: scene.sky, filter: tint ? `hue-rotate(${tint}deg)` : undefined }}
      aria-hidden
    >
      {scene.draw(createRand(seed))}
    </svg>
  );
}
