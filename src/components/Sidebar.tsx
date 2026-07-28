"use client";

import { useEffect, useState } from "react";
import { Home, User, Briefcase, BookOpen, Sparkles, Award, Mail, Copy, Check } from "lucide-react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { profile, nav } from "@/lib/data";

const icons = { Home, About: User, Work: Briefcase, Blog: BookOpen, Skills: Sparkles, Proof: Award, Contact: Mail };

export default function Sidebar() {
  const [active, setActive] = useState("#about");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sections = [{ label: "Home", href: "#hero" }, ...nav]
      .map((n) => document.querySelector(n.href))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive("#" + entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable — ignore, the email is still visible/selectable
    }
  };

  return (
    <div className="sticky top-6 hidden max-h-[calc(100vh-48px)] flex-col gap-3 lg:flex overflow-y-auto scrollbar-none pb-6">
      <div className="glass flex flex-col gap-3.5 p-4">
        <div className="flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-1.5 font-display text-xs font-bold tracking-tight">
            <span className="flex h-6.5 w-6.5 items-center justify-center rounded-[6px] bg-sapphire-deep border border-brass/30 shadow-[0_0_8px_rgba(212,175,55,0.15)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Assets/tm-logo-theme.svg" alt="TM" className="h-full w-full rounded-[5px]" />
            </span>
            Rana<span className="text-brass">MTM.</span>
          </a>
          <div className="flex gap-1">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.14] text-[0.6rem] transition-colors hover:border-brass hover:text-brass"
            >
              in
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.14] text-[0.6rem] transition-colors hover:border-brass hover:text-brass"
            >
              gh
            </a>
          </div>
        </div>

        <p className="text-[0.74rem] leading-relaxed text-white/60">{profile.title}</p>

        <div className="grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-2.5">
          <div>
            <span className="block font-display text-[1.05rem] text-brass">11+</span>
            <span className="text-[0.6rem] text-white/45">Real Projects</span>
          </div>
          <div>
            <span className="block font-display text-[1.05rem] text-brass">3+</span>
            <span className="text-[0.6rem] text-white/45">Years Building</span>
          </div>
        </div>
      </div>

      <div className="glass flex flex-col gap-0.5 p-1.5">
        {[{ label: "Home", href: "#hero" }, ...nav].map((item) => {
          const Icon = icons[item.label as keyof typeof icons];
          const isActive = active === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`relative flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[0.76rem] transition-colors ${
                isActive ? "text-brass-text font-semibold" : "text-white/70 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-md bg-brass"
                  transition={{ duration: 0.4, ease: [0.16, 0.84, 0.44, 1] }}
                />
              )}
              <Icon size={13} className="relative z-[1]" />
              <span className="relative z-[1] font-medium">{item.label}</span>
            </a>
          );
        })}
      </div>

      <div className="glass flex flex-col gap-2 p-3">
        <button
          onClick={copyEmail}
          className="flex items-center justify-between gap-2 rounded-md border border-white/[0.14] bg-white/[0.02] px-2.5 py-1.5 text-left text-[0.68rem] text-white/70 transition-colors hover:border-brass"
        >
          <span className="truncate">{profile.email}</span>
          {copied ? <Check size={11} className="shrink-0 text-brass" /> : <Copy size={11} className="shrink-0" />}
        </button>
        <MagneticButton
          href="#contact"
          className="inline-flex items-center justify-center rounded-md bg-gradient-to-br from-brass-soft to-brass px-2.5 py-2 text-[0.74rem] font-semibold text-brass-text shadow-[0_6px_16px_-6px_rgba(212,175,55,0.4)]"
        >
          Let&apos;s Talk
        </MagneticButton>
      </div>
    </div>
  );
}
