import type { MoodTag } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SceneCover } from "./scene-cover";

/** Ảnh bìa của số Radio: dùng coverUrl nếu có, nếu không thì dùng ảnh có sẵn theo tâm trạng. */
export function CoverArt({
  slug,
  mood,
  coverUrl,
  title,
  className,
  eager,
}: {
  slug: string;
  mood: MoodTag;
  coverUrl?: string | null;
  title: string;
  className?: string;
  /** Ảnh lớn đầu trang: tải ngay, không chờ cuộn tới */
  eager?: boolean;
}) {
  if (coverUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- ảnh từ CDN R2, kích thước tùy ý
      <img src={coverUrl} alt={title} className={cn("size-full object-cover", className)} />
    );
  }
  return (
    <div role="img" aria-label={title} className={cn("size-full overflow-hidden", className)}>
      <SceneCover key={slug} slug={slug} mood={mood} eager={eager} />
    </div>
  );
}
