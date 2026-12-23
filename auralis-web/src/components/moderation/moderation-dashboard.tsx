"use client";

import { ArrowLeft, AudioLines, ChevronDown, Loader2, Search, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Alert, Input, Select } from "@/components/ui/input";
import { api } from "@/lib/client-api";
import { MOODS, type MoodTag, formatDate, formatTime } from "@/lib/format";
import {
  EMPTY_FILTER,
  type ModerationStats,
  type PostFilter,
  type ReviewNarration,
  type ReviewPost,
  filterPosts,
  nextId,
} from "@/lib/moderation";
import { cn } from "@/lib/utils";
import { NarrationReview } from "./narration-review";
import { PostReview } from "./post-review";

type Tab = "PENDING" | "PUBLISHED" | "REJECTED" | "NARRATIONS";
type Category = { slug: string; name: string };
type Loaded = { tab: Tab; posts: ReviewPost[]; narrations: ReviewNarration[] };

export function ModerationDashboard() {
  const [tab, setTab] = useState<Tab>("PENDING");
  const [stats, setStats] = useState<ModerationStats>({ pendingPosts: 0, submittedNarrations: 0 });
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filter, setFilter] = useState<PostFilter>(EMPTY_FILTER);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  /** Màn hình nhỏ chỉ hiện một cột: danh sách hoặc bài đang mở */
  const [detailOpen, setDetailOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const detail = useRef<HTMLDivElement>(null);
  const currentTab = useRef(tab);

  const load = useCallback(async () => {
    try {
      const [nextStats, items] = await Promise.all([
        api<ModerationStats>("/admin/stats"),
        tab === "NARRATIONS"
          ? api<ReviewNarration[]>("/admin/narrations?status=SUBMITTED")
          : api<ReviewPost[]>(`/admin/posts?status=${tab}`),
      ]);
      // Người dùng đã chuyển mục khác trong lúc chờ
      if (currentTab.current !== tab) return;
      setStats(nextStats);
      setLoaded({
        tab,
        posts: tab === "NARRATIONS" ? [] : (items as ReviewPost[]),
        narrations: tab === "NARRATIONS" ? (items as ReviewNarration[]) : [],
      });
    } catch (err) {
      if (currentTab.current === tab) setMessage({ tone: "error", text: (err as Error).message });
    }
  }, [tab]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load chỉ cập nhật state sau khi API trả về
    void load();
  }, [load]);

  useEffect(() => {
    api<Category[]>("/categories").then(setCategories, () => setCategories([]));
  }, []);

  useEffect(() => {
    if (message?.tone !== "success") return;
    const id = setTimeout(() => setMessage(null), 5000);
    return () => clearTimeout(id);
  }, [message]);

  // Đang tạo Radio AI → tự cập nhật danh sách cho tới khi xong
  const processing = loaded?.posts.some((p) => p.audioStatus === "PROCESSING");
  useEffect(() => {
    if (!processing) return;
    const id = setInterval(() => void load(), 4000);
    return () => clearInterval(id);
  }, [processing, load]);

  const ready = loaded?.tab === tab ? loaded : null;
  const posts = filterPosts(ready?.posts ?? [], filter);
  const narrations = ready?.narrations ?? [];
  const items: { id: string }[] = tab === "NARRATIONS" ? narrations : posts;
  const activeId = items.some((i) => i.id === selectedId) ? selectedId : (items[0]?.id ?? null);
  const post = posts.find((p) => p.id === activeId);
  const narration = narrations.find((n) => n.id === activeId);
  const filtering = Boolean(filter.query.trim() || filter.category || filter.mood);

  /** Đang sửa dở thì không rời bài, tránh mất phần vừa gõ */
  function blockedByEdit(): boolean {
    if (editing) setMessage({ tone: "error", text: "Bạn lưu hoặc hủy phần đang sửa trước nhé." });
    return editing;
  }

  function selectTab(next: Tab) {
    if (next === tab || blockedByEdit()) return;
    currentTab.current = next;
    setMessage(null);
    setSelectedId(null);
    setDetailOpen(false);
    setTab(next);
  }

  function open(id: string) {
    if (id !== activeId && blockedByEdit()) return;
    setSelectedId(id);
    setDetailOpen(true);
    setMessage(null);
    scrollToTop();
  }

  function changeFilter(patch: Partial<PostFilter>) {
    if (!blockedByEdit()) setFilter({ ...filter, ...patch });
  }

  function scrollToTop() {
    detail.current?.scrollTo({ top: 0 });
    if (window.matchMedia("(width < 64rem)").matches) window.scrollTo({ top: 0 });
  }

  /** `leaves`: mục này rời danh sách sau khi xử lý → mở mục kế tiếp */
  async function act(
    path: string,
    body: unknown,
    success: string,
    { method = "PATCH", leaves }: { method?: "PATCH" | "POST"; leaves?: string } = {},
  ): Promise<boolean> {
    try {
      await api(path, { method, json: body });
    } catch (err) {
      setMessage({ tone: "error", text: (err as Error).message });
      return false;
    }
    if (leaves) {
      const next = nextId(items, leaves);
      setSelectedId(next);
      if (!next) setDetailOpen(false);
      scrollToTop();
    }
    await load();
    setMessage({ tone: "success", text: success });
    return true;
  }

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: "PENDING", label: "Chờ duyệt", count: stats.pendingPosts },
    { id: "PUBLISHED", label: "Đã đăng", count: stats.publishedPosts },
    { id: "REJECTED", label: "Đã từ chối", count: stats.rejectedPosts },
    { id: "NARRATIONS", label: "Lồng tiếng", count: stats.submittedNarrations },
  ];

  return (
    <div>
      <div role="tablist" aria-label="Danh sách kiểm duyệt" className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => selectTab(t.id)}
            className={cn(
              "relative bg-surface px-4 py-3 text-left -outline-offset-2 transition-colors sm:px-5 sm:py-4",
              tab === t.id ? "text-foreground" : "text-muted hover:text-foreground",
            )}
          >
            <span className="block text-sm">{t.label}</span>
            <span className="mt-0.5 block font-display text-2xl font-semibold tabular-nums sm:text-3xl">{t.count ?? "–"}</span>
            {tab === t.id && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />}
          </button>
        ))}
      </div>

      {/* Nổi trên trang để các nút duyệt không bị đẩy xuống khi có thông báo */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-4 top-20 z-40 flex justify-center">
        {message && (
          <div className="max-w-xl rounded-2xl bg-surface shadow-lg">
            <Alert tone={message.tone}>{message.text}</Alert>
          </div>
        )}
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-border bg-surface lg:grid lg:h-[calc(100dvh-7rem)] lg:min-h-[560px] lg:grid-cols-[340px_minmax(0,1fr)]">
        <section
          aria-label="Danh sách bài"
          className={cn("min-h-0 flex-col lg:flex lg:border-r lg:border-border", detailOpen ? "hidden" : "flex")}
        >
          {tab !== "NARRATIONS" && (
            <div className="space-y-2 border-b border-border p-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
                <Input
                  type="search"
                  value={filter.query}
                  onChange={(e) => changeFilter({ query: e.target.value })}
                  placeholder="Tìm tiêu đề, tác giả, nội dung"
                  aria-label="Tìm bài"
                  className="rounded-lg pl-9 text-sm sm:h-10"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <FilterSelect label="Chuyên mục" value={filter.category} onChange={(category) => changeFilter({ category })}>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </FilterSelect>
                <FilterSelect label="Tâm trạng" value={filter.mood} onChange={(mood) => changeFilter({ mood: mood as MoodTag | "" })}>
                  {(Object.keys(MOODS) as MoodTag[]).map((m) => (
                    <option key={m} value={m}>
                      {MOODS[m].label}
                    </option>
                  ))}
                </FilterSelect>
              </div>
            </div>
          )}

          <ul className="min-h-0 flex-1 divide-y divide-border overflow-y-auto">
            {tab === "NARRATIONS"
              ? narrations.map((n) => (
                  <ListRow
                    key={n.id}
                    active={n.id === activeId}
                    onClick={() => open(n.id)}
                    title={n.post.title}
                    meta={`${n.narrator.displayName} · ${formatTime(n.duration)}`}
                  />
                ))
              : posts.map((p) => (
                  <ListRow
                    key={p.id}
                    active={p.id === activeId}
                    onClick={() => open(p.id)}
                    title={p.title}
                    meta={[MOODS[p.moodTag]?.label, `${p.content?.wordCount ?? 0} từ`, formatDate(p.createdAt)].join(" · ")}
                    audio={p.audioUrl ? formatTime(p.duration) : undefined}
                    featured={p.isFeatured}
                  />
                ))}
          </ul>
          {ready && filtering && tab !== "NARRATIONS" && (
            <p className="border-t border-border px-4 py-2.5 text-xs text-muted">
              Hiện {posts.length}/{ready.posts.length} bài.{" "}
              <button type="button" className="min-h-6 text-primary hover:underline" onClick={() => !blockedByEdit() && setFilter(EMPTY_FILTER)}>
                Bỏ lọc
              </button>
            </p>
          )}
        </section>

        <div ref={detail} className={cn("min-h-0 min-w-0 overflow-y-auto lg:block", !detailOpen && items.length > 0 && "hidden")}>
          {detailOpen && (
            <Button variant="ghost" size="sm" className="m-2 lg:hidden" onClick={() => !blockedByEdit() && setDetailOpen(false)}>
              <ArrowLeft className="size-4" />
              Danh sách
            </Button>
          )}
          {!ready ? (
            <div className="flex h-full min-h-60 items-center justify-center text-muted">
              {message?.tone === "error" ? (
                <Button variant="outline" size="sm" onClick={() => void load()}>
                  Tải lại
                </Button>
              ) : (
                <Loader2 className="size-5 animate-spin" aria-label="Đang tải" />
              )}
            </div>
          ) : post ? (
            <PostReview
              key={post.id}
              post={post}
              categories={categories}
              canEdit={stats.publishedPosts !== undefined}
              editing={editing}
              onEditing={setEditing}
              onApprove={(input) => act(`/admin/posts/${post.id}/approve`, input, `Đã đăng "${post.title}"`, { leaves: post.id })}
              onReject={(reason) => act(`/admin/posts/${post.id}/reject`, { reason }, `Đã từ chối "${post.title}"`, { leaves: post.id })}
              onUnpublish={() => act(`/admin/posts/${post.id}/unpublish`, {}, `Đã gỡ "${post.title}"`, { leaves: post.id })}
              onUpdate={(input) => act(`/admin/posts/${post.id}`, input, `Đã lưu "${input.title ?? post.title}"`)}
              onAttachAudio={(audio) =>
                act(
                  `/admin/posts/${post.id}/audio`,
                  audio,
                  audio.mode === "ai" ? `Đang tạo Radio AI cho "${post.title}"…` : `Đã đính kèm bản thu cho "${post.title}"`,
                  { method: "POST" },
                )
              }
            />
          ) : narration ? (
            <NarrationReview
              key={narration.id}
              narration={narration}
              onApprove={() =>
                act(
                  `/admin/narrations/${narration.id}/approve`,
                  {},
                  `Đã chọn giọng ${narration.narrator.displayName} cho "${narration.post.title}"`,
                  { leaves: narration.id },
                )
              }
              onReject={(reason) =>
                act(`/admin/narrations/${narration.id}/reject`, { reason }, "Đã từ chối bản lồng tiếng", { leaves: narration.id })
              }
            />
          ) : (
            <p className="flex h-full min-h-60 items-center justify-center px-6 text-center text-muted">
              {filtering && tab !== "NARRATIONS"
                ? "Không có bài nào khớp bộ lọc."
                : tab === "PENDING"
                  ? "Bạn đã duyệt hết bài."
                  : "Chưa có mục nào ở đây."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <Select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className="truncate rounded-lg px-3 pr-8 text-sm sm:h-10">
        <option value="">{label}</option>
        {children}
      </Select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted" />
    </div>
  );
}

function ListRow({
  active,
  onClick,
  title,
  meta,
  audio,
  featured,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  meta: string;
  audio?: string;
  featured?: boolean;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-current={active}
        className={cn(
          "relative block w-full px-4 py-3 text-left -outline-offset-2 transition-colors",
          active ? "lg:bg-highlight" : "hover:bg-foreground/5",
        )}
      >
        {active && <span aria-hidden className="absolute inset-y-0 left-0 hidden w-[3px] bg-primary lg:block" />}
        <span className="flex items-start gap-2">
          <span className="line-clamp-2 min-w-0 flex-1 leading-snug font-medium text-foreground">{title}</span>
          {featured && <Star className="mt-0.5 size-4 shrink-0 fill-current text-primary" aria-label="Nổi bật" />}
        </span>
        <span className="mt-1 flex items-center justify-between gap-3 text-xs text-muted">
          <span className="truncate">{meta}</span>
          {audio && (
            <span className="flex shrink-0 items-center gap-1 text-secondary">
              <AudioLines className="size-3.5" aria-label="Có âm thanh" />
              {audio}
            </span>
          )}
        </span>
      </button>
    </li>
  );
}
