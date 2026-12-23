import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { formatDate, getPost, posts } from "@/lib/posts";
import { person, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const index = posts.findIndex((item) => item.slug === slug);
  const post = posts[index];
  const next = posts[(index + 1) % posts.length];
  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <article className="shell pb-24 pt-12 sm:pt-20">
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          url: `${site.url}/blog/${post.slug}`,
          author: { "@type": "Person", "@id": person["@id"], name: person.name, url: person.url },
        }}
      />
      <header className="max-w-[62rem]">
        <h1 className="text-section sm:text-[clamp(2.75rem,1.2rem+4vw,5rem)]">{post.title}</h1>
        <p className="mt-6 text-navy-soft">
          Talha Majid, <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
      </header>

      <div className="grid-12 mt-12 sm:mt-16">
        <div className="prose col-span-12 lg:col-span-10 lg:col-start-3">
          <Body />
        </div>
      </div>

      <nav
        aria-label="More posts"
        className="mt-20 grid gap-6 border-t border-line pt-8 sm:mt-28 md:grid-cols-[1fr_auto] md:items-baseline"
      >
        <p className="text-title font-bold tracking-tight">
          Next:{" "}
          <Link href={`/blog/${next.slug}`} className="link">
            {next.title}
          </Link>
        </p>
        <Link href="/blog" className="link font-semibold">
          All posts
        </Link>
      </nav>
    </article>
  );
}
