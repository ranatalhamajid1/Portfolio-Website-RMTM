import type { Metadata } from "next";
import { Page } from "@/components/page";
import { WorkIndex } from "@/components/work-index";
import { moreWork, projects } from "@/lib/projects";

const description =
  "Projects I designed and built: a student planner, a demo bank, a security scanner, a workshop app, an app for deaf people and more.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: { title: "Work", description, url: "/work", images: "/opengraph-image" },
};

export default function Work() {
  return (
    <Page>
      <div className="shell pt-10 sm:pt-16">
        <h1 className="type-giant thin">Work</h1>
        <p className="type-lead mt-6 max-w-[32em] text-ink-2">
          Seven projects, each with the problem, one hard decision and what sits on every layer.
        </p>
      </div>
      <WorkIndex projects={projects} />
      <section aria-labelledby="more-title" className="shell grid-12 gap-y-6 py-(--space-section)">
        <h2 id="more-title" className="type-title col-span-12 lg:col-span-4">
          More work
        </h2>
        <ul className="col-span-12 grid gap-8 sm:grid-cols-2 lg:col-span-8">
          {moreWork.map((item) => (
            <li key={item.name}>
              <a href={item.href} className="link type-title font-semibold">
                {item.name}
              </a>
              <p className="mt-2 text-ink-2">{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
