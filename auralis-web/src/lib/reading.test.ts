import { describe, expect, it } from "vitest";
import { readingProgress, stepReadingSize, toReadingSize } from "./reading";

describe("reading", () => {
  it("toReadingSize bỏ qua giá trị lạ", () => {
    expect(toReadingSize("xl")).toBe("xl");
    expect(toReadingSize("999px")).toBe("m");
    expect(toReadingSize(null)).toBe("m");
  });

  it("stepReadingSize dừng ở hai đầu", () => {
    expect(stepReadingSize("m", 1)).toBe("l");
    expect(stepReadingSize("s", -1)).toBeNull();
    expect(stepReadingSize("xl", 1)).toBeNull();
  });

  it("readingProgress đi từ 0 đến 1", () => {
    expect(readingProgress(300, 2000, 800)).toBe(0);
    expect(readingProgress(-600, 2000, 800)).toBe(0.5);
    expect(readingProgress(-1500, 2000, 800)).toBe(1);
  });

  it("readingProgress với bài ngắn hơn màn hình", () => {
    expect(readingProgress(500, 400, 800)).toBe(0);
    expect(readingProgress(300, 400, 800)).toBe(1);
  });
});
