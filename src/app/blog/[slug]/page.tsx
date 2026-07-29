import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/lib/data";
import fs from "fs";
import path from "path";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate static params at build time for all known blog posts
export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// Dynamic SEO metadata per post
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Rana MTM`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.image],
    },
  };
}

// Extract the blog body HTML from the static .html file in public/blog/
function getBlogBodyHtml(slug: string): string | null {
  try {
    const filePath = path.join(process.cwd(), "public", "blog", `${slug}.html`);
    const raw = fs.readFileSync(filePath, "utf-8");
    // Extract content inside <div class="blog-body">...</div>
    const match = raw.match(/<div class="blog-body">([\s\S]*?)<\/div>\s*<\/div>\s*<footer/);
    if (match) return match[1].trim();
    // Fallback: try simpler match
    const fallback = raw.match(/<div class="blog-body">([\s\S]*?)<\/div>/);
    return fallback ? fallback[1].trim() : null;
  } catch {
    return null;
  }
}

// Category badge colour mapping
const categoryColors: Record<string, string> = {
  AI: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  Security: "bg-red-500/15 text-red-300 border-red-500/30",
  DevSecOps: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  Career: "bg-brass/15 text-brass border-brass/30",
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  // Validate slug against known posts
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const bodyHtml = getBlogBodyHtml(slug);

  const badgeClass =
    categoryColors[post.category] ??
    "bg-brass/15 text-brass border-brass/30";

  return (
    <div className="min-h-screen">
      {/* ── Hero Banner ─────────────────────────────────────────────────────── */}
      <div className="relative h-[340px] sm:h-[420px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.04]"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/60 to-transparent" />

        {/* Back button floating over hero */}
        <div className="absolute bottom-0 left-0 right-0 px-5 sm:px-8 pb-7 flex items-end justify-between max-w-[860px] mx-auto w-full">
          <a
            href="/#blog"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-4 py-2 text-[0.78rem] font-medium text-white/85 backdrop-blur-xl transition-all hover:border-brass hover:bg-brass/[0.08] hover:text-brass"
          >
            <ArrowLeft size={13} />
            Back to Blog
          </a>

          {/* Category badge */}
          <span
            className={`rounded-full border px-3 py-1 text-[0.72rem] font-semibold backdrop-blur-xl ${badgeClass}`}
          >
            {post.category}
          </span>
        </div>
      </div>

      {/* ── Article Container ────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-[860px] px-5 sm:px-8 pb-24 pt-10">
        {/* Meta row */}
        <div className="mb-5 flex items-center gap-3 text-[0.78rem] text-[var(--text-faint)]">
          <time>{post.date}</time>
        </div>

        {/* Title */}
        <h1 className="mb-10 font-display text-[clamp(1.75rem,4.5vw,2.8rem)] font-bold leading-[1.08] tracking-tight text-[var(--foreground)]">
          {post.title}
        </h1>

        {/* Divider */}
        <div className="mb-10 h-px w-full bg-[var(--border)]" />

        {/* Article Body */}
        {bodyHtml ? (
          <article
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />
        ) : (
          <p className="text-[var(--text-soft)] italic">
            Content could not be loaded. Please check back later.
          </p>
        )}

        {/* ── Footer CTA ──────────────────────────────────────────────────── */}
        <div className="mt-16 rounded-[20px] border border-[var(--border)] bg-[var(--glass)] p-8 text-center backdrop-blur-xl">
          <p className="mb-2 font-display text-lg font-semibold text-[var(--foreground)]">
            Enjoyed the read?
          </p>
          <p className="mb-6 text-[0.9rem] text-[var(--text-soft)]">
            I write about security, AI, and full-stack engineering. Check out
            all posts or get in touch.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="/#blog"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-[0.82rem] font-semibold text-[var(--foreground)] transition-all hover:border-brass hover:text-brass"
            >
              <ArrowLeft size={13} />
              All Posts
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center rounded-full bg-gradient-to-br from-brass-soft to-brass px-5 py-2.5 text-[0.82rem] font-semibold text-brass-text shadow-[0_6px_24px_-6px_rgba(212,175,55,0.5)] transition-shadow hover:shadow-[0_8px_32px_-8px_rgba(212,175,55,0.65)]"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
