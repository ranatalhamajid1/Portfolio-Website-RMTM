"use client";

import Link from "next/link";
import { useState } from "react";
import { ProjectSheet } from "@/components/project-sheet";
import type { Project } from "@/lib/projects";

/**
 * The full list. On large screens the pictures lie on top of each other on the
 * right and the row you point at or focus slides its own one up. On small
 * screens every row simply carries its picture.
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [shown, setShown] = useState(0);
  return (
    <ul className="shell work-index">
      {projects.map((project, i) => (
        <li key={project.slug} data-on={i === shown}>
          <Link
            href={`/work/${project.slug}`}
            onPointerEnter={() => setShown(i)}
            onFocus={() => setShown(i)}
          >
            <h2 className="project-name">{project.name}</h2>
            <p className="mt-3 text-ink-2">{project.kind}</p>
            <div
              className="stage"
              aria-hidden="true"
              style={{ "--stage": project.tone } as React.CSSProperties}
            >
              <ProjectSheet
                project={project}
                className="front"
                sizes="(min-width: 64rem) 46vw, 92vw"
                eager={i === 0}
              />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
