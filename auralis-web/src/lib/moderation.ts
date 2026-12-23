import type { MoodTag } from "./format";
import type { PostStatus } from "./studio";

export interface ReviewPost {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  moodTag: MoodTag;
  status: PostStatus;
  audioSource: string;
  audioStatus: string;
  audioUrl: string | null;
  duration: number | null;
  voiceName: string | null;
  backgroundMusic: string | null;
  isFeatured: boolean;
  rejectReason: string | null;
  createdAt: string;
  publishedAt: string | null;
  author: { username: string; displayName: string };
  narrator: { displayName: string } | null;
  category: { slug: string; name: string } | null;
  content: { content: string; wordCount: number } | null;
}

export interface ReviewNarration {
  id: string;
  audioUrl: string | null;
  duration: number | null;
  note: string | null;
  updatedAt: string;
  narrator: { username: string; displayName: string };
  post: { slug: string; title: string; content: { content: string } | null };
}

export interface ModerationStats {
  pendingPosts: number;
  submittedNarrations: number;
  /** Chỉ có ở API hỗ trợ sửa và gỡ bài */
  publishedPosts?: number;
  rejectedPosts?: number;
}

export interface PostEdit {
  title?: string;
  summary?: string;
  categorySlug?: string | null;
  content?: string;
  moodTag?: MoodTag;
  isFeatured?: boolean;
}

export interface PostFilter {
  query: string;
  category: string;
  mood: MoodTag | "";
}

export const EMPTY_FILTER: PostFilter = { query: "", category: "", mood: "" };

/** "Trạm Đêm" → "tram dem": tìm được cả khi gõ không dấu */
export function foldText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();
}

export function filterPosts(posts: ReviewPost[], { query, category, mood }: PostFilter): ReviewPost[] {
  const words = foldText(query).split(/\s+/).filter(Boolean);
  return posts.filter((p) => {
    if (category && p.category?.slug !== category) return false;
    if (mood && p.moodTag !== mood) return false;
    if (words.length === 0) return true;
    // Tên tác giả gốc nằm ở cuối nội dung nên tìm cả trong bài
    const haystack = foldText([p.title, p.author.displayName, p.summary, p.content?.content].join(" "));
    return words.every((w) => haystack.includes(w));
  });
}

/** Mục cần mở sau khi mục `id` rời danh sách: mục kế tiếp, hoặc mục trước nếu đang ở cuối */
export function nextId(items: { id: string }[], id: string): string | null {
  const index = items.findIndex((item) => item.id === id);
  return (items[index + 1] ?? items[index - 1])?.id ?? null;
}
