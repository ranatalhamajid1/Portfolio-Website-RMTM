import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const isDev = process.env.NODE_ENV === "development";

// Every page is static, so inline scripts cannot carry a nonce and
// 'unsafe-inline' is needed. Nothing may load from another site.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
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
