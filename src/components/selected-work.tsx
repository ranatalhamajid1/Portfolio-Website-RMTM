import Image from "next/image";
import Link from "next/link";
import { moreWork, projects, type Project } from "@/lib/projects";

// Each project gets its own place on the grid, so the list never turns into
// a row of identical cards.
const layouts = [
  { image: "lg:col-span-12", text: "lg:col-span-12", wide: true },
  { image: "lg:col-span-8", text: "lg:col-span-4 lg:self-end", wide: false },
  { image: "lg:col-span-8 lg:order-2", text: "lg:col-span-4 lg:self-end", wide: false },
  { image: "lg:col-span-12", text: "lg:col-span-12", wide: true },
];

function Block({ project, layout }: { project: Project; layout: (typeof layouts)[number] }) {
  return (
    <li className="grid-12 gap-y-6">
      <Link
        href={`/work/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={`group col-span-12 block overflow-hidden rounded-lg border border-line ${layout.image}`}
      >
        <Image
          src={project.image}
          alt=""
          sizes={
            layout.wide
              ? "(min-width: 1440px) 1312px, 92vw"
              : "(min-width: 1440px) 864px, (min-width: 1024px) 60vw, 92vw"
          }
          quality={85}
          className={`w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015] ${layout.wide ? "aspect-[16/10] lg:aspect-[2/1]" : "aspect-[16/10]"}`}
        />
      </Link>
      <div
        className={`col-span-12 ${layout.text} ${layout.wide ? "lg:grid lg:grid-cols-12 lg:gap-x-8" : ""}`}
      >
        <h3 className={`text-title ${layout.wide ? "lg:col-span-4" : ""}`}>
          <Link href={`/work/${project.slug}`} className="hover:underline hover:decoration-mustard hover:decoration-4 hover:underline-offset-8">
            {project.name}
          </Link>
        </h3>
        <div className={layout.wide ? "max-lg:mt-3 lg:col-span-8" : "mt-3"}>
          <p className="text-lead max-w-[36em]">{project.summary}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 font-semibold">
            <li>
              <Link href={`/work/${project.slug}`} className="link inline-flex min-h-11 items-center">
                Read how it works<span className="sr-only">: {project.name}</span>
              </Link>
            </li>
            <li>
              <a href={project.live} className="link inline-flex min-h-11 items-center">
                Open the site<span className="sr-only">: {project.name}</span>
              </a>
            </li>
            {project.code && (
              <li>
                <a href={project.code} className="link inline-flex min-h-11 items-center">
                  View the code<span className="sr-only">: {project.name}</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="shell pt-20 sm:pt-28">
      <h2 id="work-title" className="text-section">
        Selected work
      </h2>
      <ul className="mt-10 grid gap-20 sm:mt-14 sm:gap-28">
        {projects.map((project, index) => (
          <Block key={project.slug} project={project} layout={layouts[index]} />
        ))}
      </ul>

      <div className="grid-12 mt-20 gap-y-4 border-t border-line pt-8 sm:mt-28">
        <h3 className="text-title col-span-12 lg:col-span-4">More work</h3>
        <ul className="col-span-12 grid gap-4 lg:col-span-8">
          {moreWork.map((item) => (
            <li key={item.name}>
              <a href={item.href} className="link font-semibold">
                {item.name}
              </a>
              <p className="text-navy-soft">{item.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
