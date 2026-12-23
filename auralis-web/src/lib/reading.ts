export const READING_SIZES = ["s", "m", "l", "xl"] as const;
export type ReadingSize = (typeof READING_SIZES)[number];

export const READING_SIZE_KEY = "auralis-reading-size";

export function toReadingSize(value: string | null | undefined): ReadingSize {
  return READING_SIZES.find((s) => s === value) ?? "m";
}

/** Cỡ kế tiếp theo hướng `delta`; null khi đã ở cỡ nhỏ nhất hoặc lớn nhất */
export function stepReadingSize(size: ReadingSize, delta: 1 | -1): ReadingSize | null {
  return READING_SIZES[READING_SIZES.indexOf(size) + delta] ?? null;
}

/** Phần bài đã đọc (0–1): 0 khi đầu bài chưa qua mép trên, 1 khi cuối bài đã vào màn hình */
export function readingProgress(top: number, height: number, viewport: number): number {
  const distance = height - viewport;
  if (distance <= 0) return top + height <= viewport ? 1 : 0;
  return Math.min(1, Math.max(0, -top / distance));
}
