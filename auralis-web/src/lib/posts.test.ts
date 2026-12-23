import { describe, expect, it } from "vitest";
import { arrangeHome, mergePosts, pickRelated } from "./posts";
import type { PostCard } from "./types";

const posts = (...ids: string[]) => ids.map((id) => ({ id }) as PostCard);
const ids = (list: PostCard[]) => list.map((p) => p.id).join("");

describe("posts", () => {
  it("mergePosts bỏ bài trùng, giữ thứ tự xuất hiện đầu tiên", () => {
    expect(ids(mergePosts(posts("a", "b"), posts("b", "c", "a", "d")))).toBe("abcd");
  });

  it("pickRelated ưu tiên cùng tâm trạng, bỏ bài đang đọc, bù bằng bài mới", () => {
    expect(ids(pickRelated("a", posts("a", "b"), posts("c", "b", "d", "e"), 3))).toBe("bcd");
    expect(pickRelated("a", posts("a"), posts("a"), 3)).toEqual([]);
  });

  it("arrangeHome dùng bài mới nhất khi chưa có bài nổi bật", () => {
    const latest = posts("a", "b", "c", "d", "e", "f", "g");
    expect(ids(arrangeHome(posts("x"), latest).stage)).toBe("x");
    expect(ids(arrangeHome(posts("x"), latest).list)).toBe("abcdefg");
    expect(ids(arrangeHome([], latest).stage)).toBe("abcde");
    expect(ids(arrangeHome([], latest).list)).toBe("fg");
  });
});
