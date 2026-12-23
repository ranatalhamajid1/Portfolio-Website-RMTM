import { ogImage, ogSize } from "@/lib/og";
import { getPost, posts } from "@/lib/posts";

export const alt = "Blog post by Talha Majid";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return new Response("Not found", { status: 404 });
  return ogImage("", post.title, post.description);
}
