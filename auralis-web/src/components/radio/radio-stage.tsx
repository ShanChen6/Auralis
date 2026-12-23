"use client";

import { BookOpen } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, type PanInfo } from "motion/react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { categoryMoodLabel, formatDurationLabel, musicLabel, voiceLabel } from "@/lib/format";
import type { PostCard } from "@/lib/types";
import { cn } from "@/lib/utils";
import { usePlayer } from "@/store/player";
import { CoverArt } from "./cover-art";
import { Equalizer } from "./equalizer";
import { PlayPostButton } from "./play-post-button";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Sân khấu trang chủ: cảnh minh họa của số đang chọn + thanh dò sóng để chuyển số */
export function RadioStage({ posts }: { posts: PostCard[] }) {
  const [active, setActive] = useState(0);
  const count = posts.length;

  if (count === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
        <p className="font-display text-2xl font-semibold text-foreground">Trạm chưa bắt được sóng</p>
        <p className="mt-2 text-muted">Bạn chờ khoảng một phút rồi tải lại trang nhé.</p>
      </div>
    );
  }

  const go = (delta: number) => setActive((a) => (a + delta + count) % count);
  const onPanEnd = (_: unknown, { offset }: PanInfo) => {
    if (Math.abs(offset.x) < 50 || Math.abs(offset.x) < Math.abs(offset.y)) return;
    go(offset.x < 0 ? 1 : -1);
  };
  const post = posts[active];

  return (
    <MotionConfig reducedMotion="user">
      <section aria-label="Số Radio nổi bật" className="overflow-hidden rounded-2xl border border-border bg-surface">
        <motion.div className="relative h-[500px] touch-pan-y overflow-hidden sm:h-[520px]" onPanEnd={onPanEnd}>
          <AnimatePresence initial={false}>
            <motion.div
              key={post.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <CoverArt slug={post.slug} mood={post.moodTag} coverUrl={post.coverUrl} title={post.title} eager />
            </motion.div>
          </AnimatePresence>
          <div className="scene-scrim pointer-events-none absolute inset-0" />
          <Episode post={post} queue={[...posts.slice(active), ...posts.slice(0, active)]} />
        </motion.div>
        <Tuner posts={posts} active={active} onSelect={setActive} />
      </section>
    </MotionConfig>
  );
}

function Episode({ post, queue }: { post: PostCard; queue: PostCard[] }) {
  const isAi = post.voiceName?.endsWith("Neural") ?? false;
  const details = post.audioUrl
    ? [
        post.narrator ? `Giọng đọc ${post.narrator.displayName}` : voiceLabel(post.voiceName, isAi),
        musicLabel(post.backgroundMusic),
        formatDurationLabel(post.duration),
      ]
    : ["Bài đọc"];
  return (
    <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-10" aria-live="polite">
      <motion.div
        key={post.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="max-w-xl"
      >
        <p className="text-sm text-white/85">{categoryMoodLabel(post.category?.name, post.moodTag)}</p>
        <h2 className="mt-1 font-display text-4xl leading-[1.1] font-semibold text-balance sm:text-6xl">{post.title}</h2>
        {post.summary && <p className="mt-3 line-clamp-3 font-serif text-lg leading-relaxed text-white/90">{post.summary}</p>}
        <p className="mt-3 text-sm text-white/80">{details.join(" · ")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {post.audioUrl && <PlayPostButton post={post} queue={queue} label="Nghe số này" size="lg" variant="onScene" />}
          <Button asChild size="lg" variant={post.audioUrl ? "onSceneOutline" : "onScene"}>
            <Link href={`/radio/${post.slug}`}>
              <BookOpen className="size-4" />
              Đọc bài
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

/** Thanh dò sóng: mỗi số Radio là một "đài", kim hổ phách chỉ số đang chọn */
function Tuner({ posts, active, onSelect }: { posts: PostCard[]; active: number; onSelect: (index: number) => void }) {
  const currentId = usePlayer((s) => s.queue[s.index]?.id);
  const isPlaying = usePlayer((s) => s.isPlaying);
  const stations = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + posts.length) % posts.length;
    onSelect(next);
    stations.current[next]?.focus();
  };

  return (
    <div className="relative" role="group" aria-label="Dò sóng chọn số Radio" onKeyDown={onKeyDown}>
      <div className="tuner-ticks pointer-events-none absolute inset-x-0 top-0 h-5" aria-hidden />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-0 z-10 h-6 md:h-9 w-[3px] -translate-x-1/2 rounded-b-full bg-primary"
        initial={false}
        animate={{ left: `${((active + 0.5) / posts.length) * 100}%` }}
        transition={{ type: "spring", stiffness: 170, damping: 22 }}
      />
      <div className="grid" style={{ gridTemplateColumns: `repeat(${posts.length}, minmax(0, 1fr))` }}>
        {posts.map((post, i) => (
          <button
            key={post.id}
            ref={(el) => {
              stations.current[i] = el;
            }}
            type="button"
            aria-label={post.title}
            aria-current={i === active}
            onClick={() => onSelect(i)}
            className={cn(
              "flex h-14 flex-col items-center justify-end px-2 pb-3 text-center text-sm transition-colors duration-300 -outline-offset-4 md:h-20 md:pb-4",
              i === active ? "font-medium text-foreground" : "text-muted hover:text-foreground",
            )}
          >
            <span className="hidden max-w-full items-center gap-2 md:flex">
              {post.id === currentId && <Equalizer playing={isPlaying} className="shrink-0" />}
              <span className="truncate">{post.title}</span>
            </span>
            <span className="tabular-nums md:hidden" aria-hidden>
              {i + 1}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
