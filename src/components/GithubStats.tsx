"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

// Static stats — GitHub API rate-limits unauthenticated requests.
// Update these occasionally or add a GITHUB_TOKEN env var to lift the limit.
const STATIC_STATS = {
  repos: 20,
  stars: 12,
  followers: 18,
  following: 24,
  topLanguages: ["JavaScript", "TypeScript", "Python", "PHP", "CSS", "HTML"],
};

function AnimatedNumber({ target, duration = 1400 }: { target: number; duration?: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(ease * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{value}</span>;
}

export default function GithubStats() {
  return (
    <section id="stats" className="py-[clamp(56px,8vw,96px)]">
      <Reveal className="mb-16 max-w-[640px]">
        <div className="eyebrow">06 — Open Source</div>
        <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08]">Live from GitHub.</h2>
        <p className="mt-[18px] max-w-[520px] text-[1.02rem] text-white/75">
          Real projects, real commits — see the full profile on{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-brass/40 text-brass transition-colors hover:border-brass"
          >
            GitHub ↗
          </a>
          .
        </p>
      </Reveal>

      <Reveal className="glass grid grid-cols-2 gap-5 p-8 sm:p-12 lg:grid-cols-4">
        {[
          { label: "Public Repos", value: STATIC_STATS.repos },
          { label: "Total Stars", value: STATIC_STATS.stars },
          { label: "Followers", value: STATIC_STATS.followers },
          { label: "Following", value: STATIC_STATS.following },
        ].map((s) => (
          <div
            key={s.label}
            className="border-r border-white/[0.08] px-2.5 py-5 text-center last:border-r-0 sm:px-0"
          >
            <h3 className="font-display text-[2.6rem] text-brass">
              <AnimatedNumber target={s.value} />
              <span className="text-brass/60">+</span>
            </h3>
            <span className="text-[0.8rem] tracking-wide text-white/45">{s.label}</span>
          </div>
        ))}
      </Reveal>

      <Reveal delay={0.1} className="mt-6 flex flex-wrap gap-3">
        {STATIC_STATS.topLanguages.map((l) => (
          <span key={l} className="tag">
            {l}
          </span>
        ))}
      </Reveal>

      <Reveal delay={0.15} className="mt-8 text-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-6 py-3 text-[0.82rem] font-semibold text-white/75 transition-all duration-300 hover:border-brass hover:text-brass"
        >
          View Full GitHub Profile ↗
        </a>
      </Reveal>
    </section>
  );
}
