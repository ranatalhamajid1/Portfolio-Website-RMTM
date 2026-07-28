"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { profile, journey, experience } from "@/lib/data";

function JourneyCard({ item, i }: { item: (typeof journey)[number]; i: number }) {
  const [open, setOpen] = useState(false);
  const alignEnd = i % 2 === 1;

  return (
    <Reveal
      delay={i * 0.05}
      y={20}
      className={`relative z-[1] mb-14 flex last:mb-0 ${alignEnd ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`glass-light w-full max-w-[440px] p-7 ${alignEnd ? "text-right" : "text-left"}`}
      >
        <span className="mb-3 block font-display text-[2rem] leading-none text-brass">
          &apos;{item.year.slice(2)}
        </span>
        <h3 className="mb-2 text-[1.15rem] text-contrast-text">{item.title}</h3>
        <p className="text-[0.92rem] font-light leading-relaxed text-contrast-text-soft">
          {item.summary}
        </p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 0.84, 0.44, 1] }}
              className="overflow-hidden pt-3 text-[0.92rem] font-light leading-relaxed text-contrast-text-soft"
            >
              {item.detail}
            </motion.p>
          )}
        </AnimatePresence>

        <div className={`mt-4 flex items-center gap-3 ${alignEnd ? "justify-end" : "justify-start"}`}>
          <span className="tag-light">{item.tag}</span>
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-full border border-contrast-border px-3.5 py-1.5 text-[0.74rem] font-medium text-contrast-text-soft transition-colors hover:border-brass hover:text-brass"
          >
            {open ? "Show less" : "Read more"}
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" className="section-light my-8 rounded-[32px] px-6 py-16 sm:px-12 sm:py-20">
      <Reveal className="mb-16 max-w-[640px]">
        <span className="mb-5 inline-flex items-center gap-2.5 text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-brass">
          <span className="inline-block h-px w-[26px] bg-brass" />
          01 — About &amp; Journey
        </span>
        <p className="mb-2 text-[0.78rem] font-semibold tracking-widest text-contrast-text-faint uppercase">
          Rana Muhammad Talha Majid
        </p>
        <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] text-contrast-text">
          Three years in. Still building things that matter.
        </h2>
        <p className="mt-[18px] max-w-[520px] text-[1.02rem] text-contrast-text-soft">
          {profile.about}
        </p>
      </Reveal>

      <div className="relative mt-4">
        <svg
          viewBox="0 0 100 800"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-40 sm:block text-contrast-text"
        >
          <path
            d="M50,0 C15,80 85,120 50,200 C15,280 85,320 50,400 C15,480 85,520 50,600 C15,680 85,720 50,800"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="0.4"
            strokeDasharray="1 2.2"
          />
        </svg>

        {journey.map((item, i) => (
          <JourneyCard key={item.year} item={item} i={i} />
        ))}
      </div>

      <Reveal delay={0.1} className="mt-20 border-t border-contrast-border/70 pt-14">
        <h3 className="mb-8 text-[1.3rem] text-contrast-text">The short version, for scanning</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          {experience.map((item) => (
            <div key={item.role} className="glass-light p-6">
              <span className="mb-1.5 block font-display text-[0.76rem] tracking-[0.05em] text-brass">
                {item.period}
              </span>
              <h4 className="mb-1 text-[1.02rem] text-contrast-text">{item.role}</h4>
              <span className="mb-3 block text-[0.86rem] text-contrast-text-soft">{item.org}</span>
              <p className="mb-3 text-[0.88rem] font-light leading-relaxed text-contrast-text-soft">
                {item.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <span key={t} className="tag-light">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
