import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

export function PostList({ posts, level: Heading = "h2" }: { posts: Post[]; level?: "h2" | "h3" }) {
  return (
    <ul className="posts">
      {posts.map((post) => (
        <li key={post.slug} className="post-row">
          <Heading className="type-title">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </Heading>
          <p className="max-w-[34em] text-ink-2">{post.description}</p>
          <p className="text-ink-2 lg:text-right">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}
