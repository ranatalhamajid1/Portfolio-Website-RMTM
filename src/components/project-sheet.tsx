import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/lib/projects";

/**
 * A project's main screenshot. It has the same name on every page, so the
 * browser moves it from the list to the case study instead of swapping it.
 */
export function ProjectSheet({
  project,
  sizes,
  className = "",
  alt = "",
  eager,
}: {
  project: Project;
  sizes: string;
  className?: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <ViewTransition name={`project-${project.slug}`} share="project-sheet" default="none">
      <div className={`sheet ${className}`}>
        <Image
          src={project.image}
          alt={alt}
          sizes={sizes}
          quality={85}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
        />
      </div>
    </ViewTransition>
  );
}
