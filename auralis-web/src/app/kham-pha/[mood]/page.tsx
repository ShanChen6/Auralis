import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MoodLinks } from "@/components/radio/mood-links";
import { PostFeed } from "@/components/radio/post-feed";
import { getPosts } from "@/lib/api";
import { MOOD_LIST } from "@/lib/format";

const findMood = (slug: string) => MOOD_LIST.find((m) => m.slug === slug);

export function generateStaticParams() {
  return MOOD_LIST.map(({ slug }) => ({ mood: slug }));
}

export async function generateMetadata({ params }: PageProps<"/kham-pha/[mood]">): Promise<Metadata> {
  const mood = findMood((await params).mood);
  return mood ? { title: mood.label, description: mood.intro } : { title: "Không tìm thấy" };
}

export default async function MoodPage({ params }: PageProps<"/kham-pha/[mood]">) {
  const mood = findMood((await params).mood);
  if (!mood) notFound();
  const posts = await getPosts({ mood: mood.tag });

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
      <h1 className="font-display text-4xl font-semibold text-foreground sm:text-5xl">{mood.label}</h1>
      <p className="mt-3 max-w-2xl text-muted">{mood.intro}</p>
      <MoodLinks current={mood.tag} className="mt-6 mb-10" />
      <PostFeed key={mood.tag} initial={posts} mood={mood.tag} />
    </div>
  );
}
