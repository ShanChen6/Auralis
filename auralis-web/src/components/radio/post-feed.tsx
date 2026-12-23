"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/input";
import { api } from "@/lib/client-api";
import type { MoodTag } from "@/lib/format";
import { mergePosts } from "@/lib/posts";
import type { PostList } from "@/lib/types";
import { PostTile } from "./post-tile";

/** Lưới bài viết có nút "Xem thêm"; trang đầu do máy chủ dựng sẵn */
export function PostFeed({ initial, mood }: { initial: PostList | null; mood?: MoodTag }) {
  const [items, setItems] = useState(initial?.items ?? []);
  const [cursor, setCursor] = useState(initial?.nextCursor ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-border bg-surface px-6 py-14 text-center text-muted">
        {initial ? "Chưa có bài nào ở đây. Bạn thử một tâm trạng khác nhé." : "Trạm đang khởi động. Bạn chờ khoảng một phút rồi tải lại trang nhé."}
      </p>
    );
  }

  const loadMore = async () => {
    if (!cursor) return;
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams({ cursor, limit: "12", ...(mood ? { mood } : {}) });
      const next = await api<PostList>(`/posts?${query}`);
      setItems((current) => mergePosts(current, next.items));
      setCursor(next.nextCursor);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((post) => (
          <PostTile key={post.id} post={post} queue={items} />
        ))}
      </div>
      {error && (
        <div className="mt-8">
          <Alert>{error}</Alert>
        </div>
      )}
      {cursor && (
        <div className="mt-12 flex justify-center">
          <Button variant="outline" size="lg" onClick={() => void loadMore()} disabled={loading}>
            {loading && <Loader2 className="size-4 animate-spin" />}
            Xem thêm bài
          </Button>
        </div>
      )}
    </>
  );
}
