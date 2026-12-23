import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { pages, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...pages.map(({ href }) => ({ url: `${site.url}${href}` })),
    ...projects.map(({ slug }) => ({ url: `${site.url}/work/${slug}` })),
    ...posts.map(({ slug }) => ({ url: `${site.url}/blog/${slug}` })),
  ];
}
