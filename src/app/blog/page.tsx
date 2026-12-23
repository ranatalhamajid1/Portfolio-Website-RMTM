import type { Metadata } from "next";
import { Page } from "@/components/page";
import { PostList } from "@/components/post-list";
import { posts } from "@/lib/posts";

const description = "Plain-English posts about web security, passwords and building safer apps.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog", description, url: "/blog" },
};

export default function Blog() {
  return (
    <Page>
      <div className="shell pb-(--space-section) pt-10 sm:pt-16">
        <h1 className="type-giant thin">Blog</h1>
        <p className="type-lead mt-6 max-w-[32em] text-ink-2">{description}</p>
        <div className="mt-14 sm:mt-20">
          <PostList posts={posts} />
        </div>
      </div>
    </Page>
  );
}
