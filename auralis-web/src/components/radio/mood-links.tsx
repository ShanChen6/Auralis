import Link from "next/link";
import { MOOD_LIST, type MoodTag } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Hàng nhãn tâm trạng: bấm để xem các bài cùng tâm trạng */
export function MoodLinks({ current, className }: { current?: MoodTag; className?: string }) {
  return (
    <nav aria-label="Chọn bài theo tâm trạng" className={cn("flex flex-wrap gap-2", className)}>
      {MOOD_LIST.map(({ tag, label, slug }) => (
        <Link
          key={tag}
          href={`/kham-pha/${slug}`}
          aria-current={tag === current ? "page" : undefined}
          className={cn(
            "inline-flex h-11 items-center rounded-full border px-4 text-sm transition-colors",
            tag === current
              ? "border-transparent bg-accent font-medium text-accent-foreground"
              : "border-border bg-surface text-foreground hover:border-primary/50 hover:text-primary",
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
