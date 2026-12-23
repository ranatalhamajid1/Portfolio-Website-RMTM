import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.name,
      description: project.description,
      url: `/work/${project.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const { default: Body } = await import(`@/content/work/${slug}.mdx`);

  return (
    <article className="shell pb-24 pt-12 sm:pt-20">
      <header className="grid-12 gap-y-8">
        <div className="col-span-12 lg:col-span-8">
          <h1 className="text-display">{project.name}</h1>
          <p className="text-lead mt-6 max-w-[34em]">{project.summary}</p>
        </div>
        <dl className="col-span-12 grid content-end gap-5 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <div>
            <dt className="font-bold">Type of project</dt>
            <dd>{project.kind}</dd>
          </div>
          <div>
            <dt className="font-bold">Built with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </dl>
        <ul className="col-span-12 flex flex-wrap gap-3">
          <li>
            <a
              href={project.live}
              className="button bg-navy text-cream hover:bg-transparent hover:text-navy focus-visible:outline-navy"
            >
              Open the site
            </a>
          </li>
          {project.code && (
            <li>
              <a href={project.code} className="button hover:bg-navy hover:text-cream focus-visible:outline-navy">
                View the code
              </a>
            </li>
          )}
        </ul>
      </header>

      <Image
        src={project.image}
        alt={project.imageAlt}
        sizes="(min-width: 1440px) 1312px, 92vw"
        quality={85}
        loading="eager"
        fetchPriority="high"
        className="mt-12 w-full rounded-lg border border-line sm:mt-16"
      />

      <div className="grid-12 mt-16 sm:mt-24">
        <div className="prose col-span-12 lg:col-span-10 lg:col-start-3">
          <Body />
        </div>
      </div>

      <nav
        aria-label="More projects"
        className="mt-20 flex flex-wrap items-baseline justify-between gap-6 border-t border-line pt-8 sm:mt-28"
      >
        <p className="text-title font-bold tracking-tight">
          Next:{" "}
          <Link href={`/work/${next.slug}`} className="link">
            {next.name}
          </Link>
        </p>
        <Link href="/#contact" className="link font-semibold">
          Start a project
        </Link>
      </nav>
    </article>
  );
}
