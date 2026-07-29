"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { usePathname } from "next/navigation";
import MagneticButton from "./MagneticButton";
import { nav, profile } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const pathname = usePathname();
  const isOnBlogPage = pathname.startsWith("/blog/");

  useEffect(() => {
    const saved = localStorage.getItem("theme") as "dark" | "light" | null;
    const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = saved || (sysDark ? "dark" : "light");
    setTheme(initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = nav
      .map((n) => document.querySelector(n.href))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive("#" + entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    const hero = document.querySelector("#hero");
    const heroObserver = hero
      ? new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0 })
      : null;
    if (hero && heroObserver) heroObserver.observe(hero);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      heroObserver?.disconnect();
    };
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.08] bg-sapphire/75 py-3.5 backdrop-blur-2xl"
            : "border-b border-transparent py-5"
        } ${pastHero ? "lg:-translate-y-full lg:opacity-0" : "lg:translate-y-0 lg:opacity-100"}`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
          <a href={isOnBlogPage ? "/#hero" : "#hero"} className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[9px] bg-sapphire-deep border border-brass/30 shadow-[0_0_12px_rgba(212,175,55,0.2)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Assets/tm-logo-theme.svg" alt="TM" className="h-full w-full rounded-[8px]" />
            </span>
            Rana<span className="text-brass">MTM.</span>
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {nav.map((item) => (
              <li key={item.href} className="relative">
                <a
                  href={isOnBlogPage ? `/${item.href}` : item.href}
                  className={`text-[0.86rem] transition-colors duration-300 ${
                    active === item.href ? "text-white" : "text-white/75 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
                {active === item.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 h-px w-full bg-brass"
                    transition={{ duration: 0.4, ease: [0.16, 0.84, 0.44, 1] }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.02] text-white/70 hover:border-brass hover:bg-white/[0.05] hover:text-white transition-all cursor-pointer"
              aria-label="Toggle dark/light mode"
            >
              {theme === "dark" ? (
                <Sun className="h-[16px] w-[16px] text-brass" />
              ) : (
                <Moon className="h-[16px] w-[16px] text-brass" />
              )}
            </button>
            <a
              href="/Assets/cvs/FullStack.pdf"
              className="hidden rounded-full border border-white/[0.14] px-[22px] py-[11px] text-[0.78rem] font-semibold transition-colors hover:border-brass hover:bg-brass/[0.06] sm:inline-flex"
            >
              Resume
            </a>
            <MagneticButton
              href="#contact"
              className="hidden rounded-full bg-gradient-to-br from-brass-soft to-brass px-[22px] py-[11px] text-[0.78rem] font-semibold text-brass-text shadow-[0_8px_30px_-8px_rgba(212,175,55,0.55)] sm:inline-flex"
            >
              Start a project
            </MagneticButton>
            <button
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
              className="z-[101] flex w-6 flex-col gap-[5px] md:hidden"
            >
              <span
                className={`h-[1.5px] w-full bg-white transition-transform duration-300 ${
                  open ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span className={`h-[1.5px] w-full bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-[1.5px] w-full bg-white transition-transform duration-300 ${
                  open ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 0.84, 0.44, 1] }}
            className="fixed inset-0 z-[99] flex w-[78%] flex-col items-start justify-center gap-8 border-l border-white/[0.08] bg-sapphire-deep px-10 md:hidden"
            style={{ marginLeft: "22%" }}
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={isOnBlogPage ? `/${item.href}` : item.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl font-medium text-white"
              >
                {item.label}
              </a>
            ))}
            <a href={`mailto:${profile.email}`} className="mt-6 text-sm text-brass">
              {profile.email}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
