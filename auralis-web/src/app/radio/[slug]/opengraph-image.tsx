import { getPost } from "@/lib/api";
import { categoryMoodLabel } from "@/lib/format";
import { OG_SIZE, renderOgImage } from "@/lib/og";
import { sceneFor } from "@/lib/scenes";

export const alt = "Tranh bìa và tiêu đề bài viết trên Auralis";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) return new Response(null, { status: 404 });
  return renderOgImage({
    scene: sceneFor(post.slug, post.moodTag).name,
    eyebrow: categoryMoodLabel(post.category?.name, post.moodTag),
    title: post.title,
    byline: `Viết bởi ${post.author.displayName}`,
  });
}
