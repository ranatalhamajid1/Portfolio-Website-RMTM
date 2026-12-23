import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { Contents } from "@/components/contents";
import { Page } from "@/components/page";
import { ProjectSheet } from "@/components/project-sheet";
import { getHeadings } from "@/lib/content";
import { getProject, projects, type Project } from "@/lib/projects";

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

const layers = [
  { key: "interface", name: "Interface", weight: 300 },
  { key: "logic", name: "Logic", weight: 460 },
  { key: "security", name: "Security", weight: 640 },
  { key: "data", name: "Data", weight: 860 },
] as const;

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug) as Project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { default: Body } = await import(`@/content/work/${slug}.mdx`);
  const headings = [
    ...(await getHeadings("work", slug)),
    { id: "layers", text: "Layer by layer" },
  ];

  return (
    <Page>
      <article>
        <header className="shell pt-10 sm:pt-16">
          <h1 className="type-giant" style={{ fontWeight: 760 }}>
            {project.name}
          </h1>
          <div className="grid-12 mt-8 gap-y-8 sm:mt-10">
            <div className="col-span-12 lg:col-span-6">
              <p className="type-lead max-w-[28em]">{project.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.live && <ButtonLink href={project.live}>Open it live</ButtonLink>}
                {project.code && (
                  <ButtonLink href={project.code} quiet>
                    View the code
                  </ButtonLink>
                )}
              </div>
              {project.liveNote && (
                <p className="mt-6 max-w-[34em] text-ink-2">{project.liveNote}</p>
              )}
            </div>
            <dl className="facts col-span-12 lg:col-span-5 lg:col-start-8">
              <div>
                <dt>Type</dt>
                <dd>{project.kind}</dd>
              </div>
              <div>
                <dt>My part</dt>
                <dd>{project.part}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div
          className="case-cover"
          style={{ "--stage": project.tone } as React.CSSProperties}
        >
          <ProjectSheet project={project} sizes="(min-width: 100rem) 88rem, 92vw" alt={project.imageAlt} eager />
        </div>

        <div className="shell reading">
          <Contents headings={headings} />
          <div className="prose">
            <Body />
          </div>
        </div>

        <section aria-labelledby="layers" className="shell pt-20 sm:pt-28">
          <h2 id="layers" className="type-section">
            Layer by layer
          </h2>
          <dl className="layer-table">
            {layers.map((layer) => (
              <div key={layer.key}>
                <dt style={{ fontWeight: layer.weight }}>{layer.name}</dt>
                <dd>{project.layers[layer.key]}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>

      <nav aria-label="Next project" className="next-project">
        <Link href={`/work/${next.slug}`}>
          <span className="shell block pb-10 pt-(--space-section) sm:pb-14">
            <span className="type-title thin block">Next project</span>
            <span className="project-name type-giant mt-3 block">{next.name}</span>
          </span>
          <span className="next-stage" style={{ "--stage": next.tone } as React.CSSProperties}>
            <ProjectSheet project={next} sizes="(min-width: 64rem) 80vw, 92vw" />
          </span>
        </Link>
      </nav>
    </Page>
  );
}
