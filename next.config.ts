import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  // Addresses from the old static site.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/blog.html", destination: "/blog", statusCode: 301 },
      { source: "/blog/:slug.html", destination: "/blog/:slug", statusCode: 301 },
    ];
  },
};

export default createMDX()(nextConfig);
