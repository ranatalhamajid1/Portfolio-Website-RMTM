import type { Metadata } from "next";
import Link from "next/link";
import { Contents } from "@/components/contents";
import { JsonLd } from "@/components/json-ld";
import { Page } from "@/components/page";
import { PostList } from "@/components/post-list";
import { getHeadings, getReadingTime } from "@/lib/content";
import { formatDate, getPost, posts, type Post } from "@/lib/posts";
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
  const post = getPost(slug) as Post;
  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);
  const [headings, minutes] = await Promise.all([getHeadings("blog", slug), getReadingTime(slug)]);
  const related = post.related.map((item) => getPost(item) as Post);

  return (
    <Page>
      <div className="progress" aria-hidden="true" />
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
      <article>
        <header className="shell pt-10 sm:pt-16">
          <h1 className="type-page max-w-[13em]">{post.title}</h1>
          <p className="type-lead mt-7 max-w-[32em] text-ink-2">{post.description}</p>
          <p className="mt-7">
            Talha Majid, <time dateTime={post.date}>{formatDate(post.date)}</time>. {minutes}{" "}
            {minutes === 1 ? "minute" : "minutes"} to read.
          </p>
        </header>
        <div className="shell reading">
          <Contents headings={headings} />
          <div className="prose prose--post">
            <Body />
          </div>
        </div>
      </article>
      <section aria-labelledby="related-title" className="shell py-(--space-section)">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 id="related-title" className="type-section">
            Read next
          </h2>
          <Link href="/blog" className="link inline-flex min-h-11 items-center font-semibold">
            All posts
          </Link>
        </div>
        <div className="mt-10">
          <PostList posts={related} level="h3" />
        </div>
      </section>
    </Page>
  );
}
