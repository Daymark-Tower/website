import { ogCard, OG_SIZE } from "../../../lib/og";
import { getPostBySlug, getAllSlugs } from "../../../lib/posts";

export const alt         = "Daymark Tower blog post";
export const size        = OG_SIZE;
export const contentType = "image/png";

/** Pre-render one OG card per post at build time */
export function generateStaticParams() {
  return getAllSlugs();
}

export default async function PostOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return ogCard({
    eyebrow: post?.category ?? "Blog",
    title: post?.title ?? "Daymark Tower Blog",
    subtitle: post ? `${post.readTime} min read` : undefined,
    path: `/blog/${slug}`,
  });
}
