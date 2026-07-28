"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { profile } from "@/lib/data";

const headline = [
  ["Developing code,"],
  ["crafting ", { em: "creative media" }, "."],
];

export default function Hero() {
  const blob1 = useRef<HTMLDivElement>(null);
  const blob2 = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const onMove = (e: MouseEvent) => {
      const cx = e.clientX / window.innerWidth - 0.5;
      const cy = e.clientY / window.innerHeight - 0.5;
      if (blob1.current) blob1.current.style.transform = `translate(${cx * 50}px, ${cy * 50}px)`;
      if (blob2.current) blob2.current.style.transform = `translate(${cx * -70}px, ${cy * -70}px)`;
      if (portrait.current) {
        const r = portrait.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const within =
          e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
        if (within) {
          portrait.current.style.transform = `perspective(800px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
        }
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <header id="hero" className="relative flex min-h-screen items-center pt-[140px]">
      <div
        ref={blob1}
        className="pointer-events-none absolute left-[-10%] top-0 h-[340px] w-[340px] rounded-full opacity-55 blur-[70px] transition-transform duration-300"
        style={{ background: "radial-gradient(circle, #415A77, transparent 70%)" }}
      />
      <div
        ref={blob2}
        className="pointer-events-none absolute bottom-0 right-[-5%] h-[280px] w-[280px] rounded-full opacity-55 blur-[70px] transition-transform duration-300"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,0.35), transparent 70%)" }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[10%] z-[1] select-none overflow-hidden text-center font-display font-bold leading-none text-brass/[0.08]"
        style={{ fontSize: "clamp(6rem, 22vw, 20rem)" }}
      >
        TALHA
      </div>

      <div className="relative z-[2] mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 0.84, 0.44, 1], delay: 0.2 }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            {profile.status.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-3 py-1.5 text-[0.72rem] tracking-wide text-white/75"
              >
                <span className="h-[7px] w-[7px] rounded-full bg-[#5ee38a] shadow-[0_0_10px_#5ee38a]" />
                {s}
              </span>
            ))}
          </motion.div>

          <h1 className="text-[clamp(2.4rem,6vw,5rem)] leading-[1.02] tracking-[-0.03em]">
            {headline.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span
                  className="inline-block"
                  initial={{ y: "120%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: [0.16, 0.84, 0.44, 1], delay: 0.35 + i * 0.12 }}
                >
                  {line.map((chunk, j) =>
                    typeof chunk === "string" ? (
                      chunk
                    ) : (
                      <em key={j} className="not-italic text-brass">
                        {chunk.em}
                      </em>
                    )
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 0.84, 0.44, 1], delay: 0.6 }}
            className="mt-7 max-w-[480px] text-[1.06rem] font-light text-white/75"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 0.84, 0.44, 1], delay: 0.72 }}
            className="mt-11 flex flex-wrap gap-4"
          >
            <MagneticButton
              href="/Assets/cvs/FullStack.pdf"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-brass-soft to-brass px-[30px] py-[15px] text-[0.84rem] font-semibold text-brass-text shadow-[0_8px_30px_-8px_rgba(212,175,55,0.55)]"
            >
              Download Resume
            </MagneticButton>
            <MagneticButton
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.02] px-[30px] py-[15px] text-[0.84rem] font-semibold"
            >
              View Projects
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 0.84, 0.44, 1], delay: 0.84 }}
            className="mt-16 flex flex-wrap gap-6"
          >
            {[
              { label: "GitHub", href: profile.github },
              { label: "LinkedIn", href: profile.linkedin },
              { label: "Email", href: `mailto:${profile.email}` },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="border-b border-transparent pb-[3px] text-[0.78rem] uppercase tracking-[0.06em] text-white/45 transition-colors hover:border-brass hover:text-brass"
              >
                {s.label}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 0.84, 0.44, 1], delay: 0.25 }}
          className="relative order-first mx-auto flex h-[420px] w-full max-w-[340px] items-center justify-center lg:order-last lg:h-[560px]"
        >
          <div
            ref={portrait}
            data-tilt
            className="relative h-[380px] w-[300px] transition-transform duration-200 ease-out lg:h-[420px] lg:w-[340px]"
          >
            <div
              className="relative h-full w-full overflow-hidden rounded-[32px] border border-white/[0.14] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
              style={{ background: "linear-gradient(160deg, rgba(65,90,119,0.5), rgba(13,27,42,0.9))" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo}
                alt={profile.name}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sapphire-deep/70 via-transparent to-transparent" />
            </div>

            <div className="absolute -right-6 -top-6 h-[104px] w-[104px]">
              <div className="arc-ring h-full w-full" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center font-display text-[0.64rem] leading-tight text-brass">
                EST.
                <br />
                2023
              </div>
            </div>

            <div className="absolute -left-6 bottom-9 flex items-center gap-3 rounded-2xl border border-white/[0.14] bg-sapphire/85 px-[18px] py-[14px] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur-xl">
              <span className="font-display text-[1.3rem] text-brass">11+</span>
              <span className="text-[0.72rem] leading-tight text-white/75">
                Real projects
                <br />
                shipped
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-9 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-2.5"
      >
        <div className="relative h-11 w-px overflow-hidden bg-white/[0.14]">
          <div className="absolute left-0 top-[-100%] h-full w-full animate-[scrollLine_2.2s_cubic-bezier(0.16,0.84,0.44,1)_infinite] bg-brass" />
        </div>
        <span className="text-[0.68rem] uppercase tracking-[0.12em] text-white/45">Scroll</span>
      </motion.div>
    </header>
  );
}
