import { describe, expect, it } from "vitest";
import { EMPTY_FILTER, type ReviewPost, filterPosts, nextId } from "./moderation";

const post = (id: string, patch: Partial<ReviewPost>) =>
  ({ id, title: id, summary: null, moodTag: "CALM", author: { displayName: "Shan" }, category: null, content: null, ...patch }) as ReviewPost;

const posts = [
  post("1", { title: "Trạm đêm mưa", category: { slug: "tan-van", name: "Tản văn" } }),
  post("2", { title: "Khói bếp", moodTag: "NOSTALGIC", content: { content: "Tác giả: Đỗ Lan", wordCount: 4 } }),
];
const ids = (patch: object) => filterPosts(posts, { ...EMPTY_FILTER, ...patch }).map((p) => p.id);

describe("moderation", () => {
  it("tìm không dấu trong tiêu đề và nội dung", () => {
    expect(ids({ query: "dem tram" })).toEqual(["1"]);
    expect(ids({ query: "do lan" })).toEqual(["2"]);
    expect(ids({ query: "  " })).toEqual(["1", "2"]);
  });

  it("lọc theo chuyên mục và tâm trạng", () => {
    expect(ids({ category: "tan-van" })).toEqual(["1"]);
    expect(ids({ mood: "NOSTALGIC" })).toEqual(["2"]);
    expect(ids({ category: "tan-van", mood: "NOSTALGIC" })).toEqual([]);
  });

  it("nextId: mục kế tiếp, mục trước khi ở cuối, null khi hết", () => {
    const items = [{ id: "a" }, { id: "b" }, { id: "c" }];
    expect(nextId(items, "a")).toBe("b");
    expect(nextId(items, "c")).toBe("b");
    expect(nextId([{ id: "a" }], "a")).toBeNull();
  });
});
