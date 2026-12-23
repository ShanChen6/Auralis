import type { MoodTag } from "@/lib/format";
import { cn } from "@/lib/utils";
import { MoodScene } from "./mood-scene";

/** Ảnh bìa của số Radio: dùng coverUrl nếu có, nếu không thì vẽ cảnh minh họa theo tâm trạng. */
export function CoverArt({
  slug,
  mood,
  coverUrl,
  title,
  className,
}: {
  slug: string;
  mood: MoodTag;
  coverUrl?: string | null;
  title: string;
  className?: string;
}) {
  if (coverUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- ảnh từ CDN R2, kích thước tùy ý
      <img src={coverUrl} alt={title} className={cn("size-full object-cover", className)} />
    );
  }
  return (
    <div role="img" aria-label={title} className={cn("size-full overflow-hidden", className)}>
      <MoodScene slug={slug} mood={mood} />
    </div>
  );
}
