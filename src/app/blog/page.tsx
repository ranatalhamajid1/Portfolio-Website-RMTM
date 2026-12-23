import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, posts } from "@/lib/posts";

const description = "Plain-English posts about web security, passwords and building safer apps.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog", description, url: "/blog" },
};

export default function Blog() {
  return (
    <div className="shell pb-24 pt-12 sm:pt-20">
      <h1 className="text-display">Blog</h1>
      <p className="text-lead mt-6 max-w-[34em]">{description}</p>
      <ul className="mt-14 sm:mt-20">
        {posts.map((post) => (
          <li key={post.slug} className="grid-12 gap-y-2 border-t border-line py-7 sm:py-9">
            <p className="col-span-12 text-navy-soft lg:col-span-3 lg:pt-1.5">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
            <div className="col-span-12 lg:col-span-9">
              <h2 className="text-title">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:underline hover:decoration-mustard hover:decoration-4 hover:underline-offset-8"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-[38em] text-navy-soft">{post.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
