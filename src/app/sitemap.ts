import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...projects.map(({ slug }) => ({ url: `${site.url}/work/${slug}` })),
    { url: `${site.url}/blog` },
    ...posts.map(({ slug }) => ({ url: `${site.url}/blog/${slug}` })),
  ];
}
