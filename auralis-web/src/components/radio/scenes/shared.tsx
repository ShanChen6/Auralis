import type { ReactNode } from "react";

/**
 * Cảnh minh họa vẽ bằng SVG phẳng (không cần tải ảnh), khung 1200×800 và bị cắt theo khung chứa.
 * Chủ thể nằm quanh x = 600–880, y = 200–620 để còn thấy được cả khi cắt vuông,
 * cắt dọc (điện thoại) lẫn cắt ngang (sân khấu trang chủ).
 */
export interface Scene {
  sky: string;
  draw: (rand: Rand) => ReactNode;
}

export type Rand = () => number;

/** Số ngẫu nhiên cố định theo slug, chỉ dùng phép nguyên nên server và trình duyệt cho cùng kết quả */
export function createRand(seed: number): Rand {
  let s = seed % 2147483647 || 1;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

export const between = (rand: Rand, min: number, max: number) => Math.round(min + rand() * (max - min));

export function Stars({ rand, count, maxY }: { rand: Rand; count: number; maxY: number }) {
  return Array.from({ length: count }, (_, i) => (
    <circle key={i} cx={between(rand, 0, 1200)} cy={between(rand, 20, maxY)} r={between(rand, 10, 28) / 10} fill="#fff" opacity="0.7" />
  ));
}
