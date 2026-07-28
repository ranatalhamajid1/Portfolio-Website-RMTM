"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { blogPosts } from "@/lib/data";

const CATEGORIES = ["All", "AI", "Security", "DevSecOps", "Career"];

export default function Blog() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? blogPosts : blogPosts.filter((p) => p.category === active);

  const [featured, ...rest] = filtered;

  return (
    <section id="blog" className="section-light my-8 rounded-[32px] px-6 py-16 sm:px-12 sm:py-20">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[540px]">
          <span className="mb-5 inline-flex items-center gap-2.5 text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-brass">
            <span className="inline-block h-px w-[26px] bg-brass" />
            03 — Writing
          </span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] leading-[1.08] text-contrast-text">
            Thoughts on security, AI &amp; the craft.
          </h2>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-4 py-1.5 text-[0.76rem] font-medium transition-all duration-200 ${
                active === cat
                  ? "border-brass bg-brass/10 text-brass"
                  : "border-contrast-border text-contrast-text-soft hover:border-brass hover:text-brass"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-[0.9rem] text-contrast-text-faint">No posts in this category yet.</p>
      )}

      {featured && (
        <Reveal className="mb-8">
          <a
            href={featured.href}
            className="group flex flex-col overflow-hidden rounded-[20px] border border-contrast-border/70 bg-white/60 transition-shadow duration-300 hover:shadow-[0_20px_60px_-20px_rgba(20,32,43,0.2)] sm:flex-row"
          >
            {/* Image */}
            <div className="relative h-52 w-full overflow-hidden sm:h-auto sm:w-[42%] sm:flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-brass/90 px-3 py-1 text-[0.7rem] font-semibold text-brass-text backdrop-blur-sm">
                {featured.category}
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center gap-4 p-8">
              <span className="text-[0.74rem] text-contrast-text-faint">{featured.date}</span>
              <h3 className="text-[1.35rem] leading-snug text-contrast-text group-hover:text-brass transition-colors duration-200">
                {featured.title}
              </h3>
              <p className="text-[0.92rem] font-light leading-relaxed text-contrast-text-soft">
                {featured.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-brass">
                Read article
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </div>
          </a>
        </Reveal>
      )}

      {rest.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <a
                href={post.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-contrast-border/70 bg-white/60 transition-shadow duration-300 hover:shadow-[0_16px_48px_-16px_rgba(20,32,43,0.18)]"
              >
                <div className="relative h-44 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-brass/90 px-2.5 py-0.5 text-[0.68rem] font-semibold text-brass-text backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <span className="text-[0.72rem] text-contrast-text-faint">{post.date}</span>
                  <h3 className="text-[1rem] leading-snug text-contrast-text group-hover:text-brass transition-colors duration-200">
                    {post.title}
                  </h3>
                  <p className="flex-1 text-[0.84rem] font-light leading-relaxed text-contrast-text-soft">
                    {post.excerpt}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-brass">
                    Read
                    <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
