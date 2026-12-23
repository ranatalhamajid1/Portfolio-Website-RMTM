import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const source = (kind: "work" | "blog", slug: string) =>
  readFile(join(process.cwd(), "src/content", kind, `${slug}.mdx`), "utf8");

/** The section headings of a text, for its table of contents. */
export async function getHeadings(kind: "work" | "blog", slug: string) {
  const text = await source(kind, slug);
  return [...text.matchAll(/^## (.+)$/gm)].map(([, heading]) => ({
    id: slugify(heading),
    text: heading,
  }));
}

/** Minutes to read, at 220 words a minute. */
export async function getReadingTime(slug: string) {
  const words = (await source("blog", slug)).split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
