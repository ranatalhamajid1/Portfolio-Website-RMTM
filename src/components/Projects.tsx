"use client";

import { useRef, useState } from "react";
import { ExternalLink, ArrowRight, Video } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";

const CATEGORIES = ["Web Development", "Video Editing"] as const;
type Category = (typeof CATEGORIES)[number];

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${px * 5}deg) rotateX(${-py * 5}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateY(0) rotateX(0)";
  };

  return (
    <Reveal delay={(index % 2) * 0.08} className="group">
      <div
        ref={ref}
        data-tilt
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-5 transition-transform duration-200 ease-out hover:border-brass/40"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-gradient-to-br from-steel/40 to-sapphire-deep">
          <span className="absolute left-3.5 top-3.5 z-[2] flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 font-display text-[0.66rem] tracking-[0.1em] text-white/70 backdrop-blur-sm">
            {project.video ? <Video size={10} className="text-brass" /> : null}
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.video ? (
            <video
              src={project.video}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt={`${project.name} screenshot`}
              className="h-full w-full scale-100 object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-display text-sm text-white/30">No preview asset</span>
            </div>
          )}
        </div>

        <div className="px-2 pb-1 pt-6">
          <div className="mb-2.5 flex items-start justify-between gap-4">
            <h3 className="text-[1.2rem]">{project.name}</h3>
            <div className="flex flex-shrink-0 gap-2.5">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} repository`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] transition-all duration-300 hover:-translate-y-0.5 hover:border-brass hover:bg-brass/[0.08]"
                >
                  <svg className="h-4.5 w-4.5 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} live demo`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] transition-all duration-300 hover:-translate-y-0.5 hover:border-brass hover:bg-brass/[0.08]"
                >
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
          <span className="mb-2 block text-[0.76rem] text-brass/80">{project.role}</span>
          <p className="mb-4 text-[0.92rem] font-light text-white/70">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[0.8rem] font-semibold text-brass"
            >
              {project.video ? "View Drive Portfolio" : "View Live Project"}
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Category>("Web Development");

  // Filtering based on Category
  const isVideo = active === "Video Editing";
  const filteredFeatured = projects.filter(
    (p) => p.tier === "featured" && (isVideo ? p.category === "video" : p.category !== "video")
  );
  const filteredMore = projects.filter(
    (p) => p.tier === "more" && (isVideo ? p.category === "video" : p.category !== "video")
  );

  return (
    <section id="work" className="section-showcase my-8 rounded-[32px] px-6 py-16 sm:px-10 sm:py-20">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-[540px]">
          <div className="eyebrow">02 — Selected Work</div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08]">
            Shipped code and edited frames.
          </h2>
          <p className="mt-[18px] text-[1.02rem] text-white/70">
            Logistics platforms, automated security tooling, and high-retention video production.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 rounded-full border border-white/[0.08] bg-black/20 p-1.5">
          {CATEGORIES.map((cat) => {
            const isSel = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative rounded-full px-5 py-2 text-[0.82rem] font-medium transition-colors ${
                  isSel ? "text-brass-text font-semibold" : "text-white/60 hover:text-white"
                }`}
              >
                {isSel && (
                  <motion.span
                    layoutId="proj-cat-active"
                    className="absolute inset-0 rounded-full bg-brass"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-[1]">{cat}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredFeatured.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard project={p} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* "More builds" section (only visible when web dev has more builds) */}
      {filteredMore.length > 0 && (
        <Reveal delay={0.15} className="mt-16 border-t border-white/[0.08] pt-12">
          <h3 className="mb-6 text-[1.1rem] text-white/85">A few smaller builds</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredMore.map((p) => (
              <div
                key={p.slug}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors hover:border-brass/40"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-[0.94rem]">{p.name}</h4>
                  <div className="flex gap-2">
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} repo`}
                        className="text-white/50 hover:text-brass"
                      >
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} live`}
                        className="text-white/50 hover:text-brass"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mb-3 text-[0.8rem] font-light text-white/55">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 3).map((t) => (
                    <span key={t} className="tag text-[0.66rem]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}
