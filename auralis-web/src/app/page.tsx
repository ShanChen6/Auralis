import Link from "next/link";
import { MoodLinks } from "@/components/radio/mood-links";
import { PostTile } from "@/components/radio/post-tile";
import { RadioStage } from "@/components/radio/radio-stage";
import { TopOfWeek } from "@/components/radio/top-week";
import { Button } from "@/components/ui/button";
import { getFeaturedPosts, getPosts, getTopOfWeek } from "@/lib/api";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  const [featured, posts, top] = await Promise.all([getFeaturedPosts(), getPosts(), getTopOfWeek()]);
  const latest = posts?.items ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid gap-3 pt-8 pb-6 sm:pt-12 sm:pb-8 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-10">
        <h1 className="font-display text-[clamp(1.625rem,8.2vw,2rem)] leading-[1.1] font-semibold text-foreground sm:text-5xl">
          Đọc chậm, nghe sâu, <br className="sm:hidden" />
          lòng dịu lại.
        </h1>
        <p className="max-w-md text-muted">
          Những trang tản văn cho lúc bạn muốn chậm lại, đọc cùng tiếng mưa, tiếng lửa hay tiếng sóng.
        </p>
      </div>

      {featured?.length ? (
        <RadioStage posts={featured} />
      ) : (
        <p className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-muted">
          {featured ? "Hiện chưa có bài nổi bật." : "Trạm đang khởi động. Bạn chờ khoảng một phút rồi tải lại trang nhé."}
        </p>
      )}

      <MoodLinks className="mt-6" />

      {latest.length > 0 && (
        <div className={cn("grid gap-14 pt-16 sm:pt-20", top.length > 0 && "lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12")}>
          <section id="moi-len-song" className="min-w-0 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">Mới lên sóng</h2>
            <div className={cn("mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2", top.length === 0 && "lg:grid-cols-3")}>
              {latest.map((post) => (
                <PostTile key={post.id} post={post} queue={latest} />
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <Button asChild variant="outline" size="lg">
                <Link href="/kham-pha">Xem tất cả bài viết</Link>
              </Button>
            </div>
          </section>
          {top.length > 0 && (
            <section aria-labelledby="top-week-title" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <h2 id="top-week-title" className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
                Nghe nhiều trong tuần
              </h2>
              <div className="mt-6">
                <TopOfWeek posts={top} />
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
