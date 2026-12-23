import { PostTile } from "@/components/radio/post-tile";
import { RadioStage } from "@/components/radio/radio-stage";
import { TopOfWeek } from "@/components/radio/top-week";
import { getFeaturedPosts, getLatestPosts, getTopOfWeek } from "@/lib/api";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  const [featured, latest, top] = await Promise.all([getFeaturedPosts(), getLatestPosts(), getTopOfWeek()]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid gap-3 pt-8 pb-6 sm:pt-12 sm:pb-8 lg:grid-cols-[1fr_340px] lg:items-end lg:gap-10">
        <h1 className="font-display text-[clamp(1.625rem,8.2vw,2rem)] leading-[1.1] font-semibold text-foreground sm:text-5xl">
          Đọc chậm, nghe sâu, <br className="sm:hidden" />
          lòng dịu lại.
        </h1>
        <p className="max-w-md text-muted">
          Những trang tản văn được kể lại bằng giọng đọc ấm áp, hòa cùng tiếng mưa và tiếng đàn.
        </p>
      </div>

      <RadioStage posts={featured} />

      {latest.length > 0 && (
        <div className={cn("grid gap-14 pt-16 sm:pt-20", top.length > 0 && "lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12")}>
          <section id="moi-len-song" className="min-w-0 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">Mới lên sóng</h2>
            <div className={cn("mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2", top.length === 0 && "lg:grid-cols-3")}>
              {latest.map((post) => (
                <PostTile key={post.id} post={post} queue={latest} />
              ))}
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
