import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import academics from "@/assets/work/unimate-academics.webp";
import expenses from "@/assets/work/unimate-expenses.webp";
import account from "@/assets/work/securebank-dashboard.webp";
import scan from "@/assets/work/security-hub-scan.webp";
import jobCard from "@/assets/work/garageflow-job-card.webp";
import overview from "@/assets/work/garageflow-overview.webp";
import replay from "@/assets/work/docly-replay.webp";
import tools from "@/assets/work/spectraops-tools.webp";
import { ProjectSheet } from "@/components/project-sheet";
import { getProject, type Project } from "@/lib/projects";

const find = (slug: string) => getProject(slug) as Project;

function Sheet({ src, className, sizes }: { src: StaticImageData; className: string; sizes: string }) {
  return (
    <div className={`sheet ${className}`}>
      <Image src={src} alt="" sizes={sizes} quality={75} />
    </div>
  );
}

/** The picture. The project name next to it is the real link; this one is a bigger target. */
function Stage({
  project,
  className = "",
  children,
}: {
  project: Project;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      tabIndex={-1}
      aria-hidden="true"
      className={`stage ${className}`}
      style={{ "--stage": project.tone } as React.CSSProperties}
    >
      {children}
    </Link>
  );
}

function Words({
  project,
  className = "",
  note,
}: {
  project: Project;
  className?: string;
  note?: string;
}) {
  return (
    <div className={className}>
      <h3 className="project-name">
        <Link href={`/work/${project.slug}`}>{project.name}</Link>
      </h3>
      <div className="project-words">
        <p className="type-lead max-w-[27em]">{project.summary}</p>
        {note && <p className="mt-4 font-semibold">{note}</p>}
        <p className="mt-4 text-ink-2">{project.stack.join(", ")}</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 font-semibold">
          <li>
            <Link href={`/work/${project.slug}`} className="link inline-flex min-h-11 items-center">
              Read the case study<span className="sr-only">: {project.name}</span>
            </Link>
          </li>
          {project.live && (
            <li>
              <a href={project.live} className="link inline-flex min-h-11 items-center">
                Open it live<span className="sr-only">: {project.name}</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export function SelectedWork() {
  const unimate = find("unimate");
  const bank = find("securebank");
  const hub = find("security-hub");
  const hear = find("heararound");
  const docly = find("docly");
  const garage = find("garageflow");
  const spectra = find("spectraops");

  return (
    <section id="work" aria-labelledby="work-title" className="pt-(--space-section)">
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="work-title" className="type-section">
          Selected work
        </h2>
        <Link href="/work" className="link inline-flex min-h-11 items-center font-semibold">
          See all projects
        </Link>
      </div>

      <ul className="work">
        <li className="work-unimate">
          <Stage project={unimate} className="stage-unimate">
            <Sheet src={expenses} className="back back-right" sizes="(min-width: 48rem) 45vw, 70vw" />
            <Sheet src={academics} className="back back-left" sizes="(min-width: 48rem) 45vw, 70vw" />
            <ProjectSheet project={unimate} className="front" sizes="(min-width: 48rem) 62vw, 88vw" />
          </Stage>
          <Words project={unimate} className="shell words-split" />
        </li>

        <li className="work-bank shell">
          <Stage project={bank} className="stage-bank">
            <ProjectSheet project={bank} className="front" sizes="(min-width: 64rem) 58vw, 88vw" />
            <Sheet src={account} className="lap" sizes="(min-width: 64rem) 34vw, 60vw" />
          </Stage>
          <Words project={bank} />
        </li>

        <li className="work-bank work-hub shell">
          <Stage project={hub} className="stage-bank">
            <ProjectSheet project={hub} className="front" sizes="(min-width: 64rem) 58vw, 88vw" />
            <Sheet src={scan} className="lap" sizes="(min-width: 64rem) 34vw, 60vw" />
          </Stage>
          <Words project={hub} />
        </li>

        <li className="work-hear">
          <div className="shell">
            <Words project={hear} note={hear.kind} />
            <Stage project={hear} className="stage-hear">
              <ProjectSheet project={hear} className="front" sizes="(min-width: 64rem) 66vw, 130vw" />
            </Stage>
          </div>
        </li>

        <li className="work-garage">
          <Words project={garage} />
          <Stage project={garage} className="stage-garage">
            <Sheet src={overview} className="back" sizes="(min-width: 64rem) 50vw, 80vw" />
            <Sheet src={jobCard} className="middle" sizes="(min-width: 64rem) 50vw, 80vw" />
            <ProjectSheet project={garage} className="front" sizes="(min-width: 64rem) 54vw, 88vw" />
          </Stage>
        </li>

        <li className="work-docly shell">
          <Words project={docly} className="words-split" />
          <Stage project={docly} className="stage-docly">
            <ProjectSheet project={docly} className="front" sizes="(min-width: 64rem) 52vw, 88vw" />
            <Sheet src={replay} className="lap" sizes="(min-width: 64rem) 48vw, 80vw" />
          </Stage>
        </li>

        <li className="work-spectra shell">
          <Stage project={spectra} className="stage-spectra">
            <ProjectSheet project={spectra} className="front" sizes="(min-width: 64rem) 46vw, 88vw" />
          </Stage>
          <div className="spectra-side">
            <Stage project={spectra} className="stage-tools">
              <Sheet src={tools} className="front" sizes="(min-width: 64rem) 34vw, 88vw" />
            </Stage>
            <Words project={spectra} />
          </div>
        </li>
      </ul>
    </section>
  );
}
