import { ogImage, ogSize } from "@/lib/og";
import { getProject, projects } from "@/lib/projects";

export const alt = "Project by Talha Majid";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) return new Response("Not found", { status: 404 });
  return ogImage("", project.name, project.summary);
}
