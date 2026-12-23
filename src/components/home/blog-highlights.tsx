import Link from "next/link";
import { PostList } from "@/components/post-list";
import { posts } from "@/lib/posts";

export function BlogHighlights() {
  return (
    <section aria-labelledby="blog-title" className="shell pt-(--space-section)">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="blog-title" className="type-section">
          Writing about security
        </h2>
        <Link href="/blog" className="link inline-flex min-h-11 items-center font-semibold">
          Read all posts
        </Link>
      </div>
      <div className="mt-10 sm:mt-14">
        <PostList posts={posts.slice(0, 3)} level="h3" />
      </div>
    </section>
  );
}
