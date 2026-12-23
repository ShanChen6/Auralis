import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { MoodTag } from "./format";
import type { PostCard, PostDetail, PostList, RankedPost } from "./types";

const API_URL = (process.env.API_URL ?? "http://localhost:4000/api").replace(/\/$/, "");

type Result<T> = { ok: true; data: T | null } | { ok: false };

async function getJson<T>(path: string): Promise<Result<T>> {
  try {
    const res = await fetch(`${API_URL}${path}`, { headers: { accept: "application/json" } });
    if (res.status === 404) return { ok: true, data: null };
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { ok: true, data: (await res.json()) as T };
  } catch (error) {
    // API tắt (VD: lúc build) thì hiển thị trạng thái trống thay vì làm hỏng trang
    console.warn(`[auralis] Không gọi được API ${path}:`, (error as Error).message);
    return { ok: false };
  }
}

/** Giữ kết quả theo `life`; API lỗi (VD: Render đang ngủ) thì chỉ giữ trang trống 30 giây rồi thử lại */
function keep<T>(result: Result<T>, life: "hours" | "minutes"): T | null {
  if (result.ok) {
    if (life === "hours") cacheLife("hours");
    else cacheLife("minutes");
    return result.data;
  }
  cacheLife({ stale: 30, revalidate: 30, expire: 3600 });
  return null;
}

/** Bài được biên tập viên chọn nổi bật; null khi không gọi được API */
export async function getFeaturedPosts(): Promise<PostCard[] | null> {
  "use cache";
  cacheTag("posts", "featured");
  return keep(await getJson<PostCard[]>("/posts/featured?limit=5"), "hours");
}

/** Trang đầu của danh sách bài, có thể lọc theo tâm trạng; null khi không gọi được API */
export async function getPosts({ mood, limit = 12 }: { mood?: MoodTag; limit?: number } = {}): Promise<PostList | null> {
  "use cache";
  cacheTag("posts");
  return keep(await getJson<PostList>(`/posts?limit=${limit}${mood ? `&mood=${mood}` : ""}`), "hours");
}

export async function getPost(slug: string): Promise<PostDetail | null> {
  "use cache";
  cacheTag("posts", `post:${slug}`);
  return keep(await getJson<PostDetail>(`/posts/${encodeURIComponent(slug)}`), "hours");
}

/** Bảng xếp hạng thay đổi theo lượt nghe → làm mới mỗi vài phút */
export async function getTopOfWeek(limit = 5): Promise<RankedPost[]> {
  "use cache";
  cacheTag("top-week");
  return keep(await getJson<RankedPost[]>(`/posts/top-week?limit=${limit}`), "minutes") ?? [];
}
