"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduce) return;

    let mx = 0,
      my = 0,
      gx = 0,
      gy = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px)`;
      }
    };

    const tick = () => {
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onEnter = () => dotRef.current?.classList.add("scale-[2.6]", "bg-transparent", "border", "border-brass");
    const onLeave = () => dotRef.current?.classList.remove("scale-[2.6]", "bg-transparent", "border", "border-brass");

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    const interactive = document.querySelectorAll("a, button, [data-tilt]");
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    if (dotRef.current) dotRef.current.style.opacity = "1";
    if (glowRef.current) glowRef.current.style.opacity = "1";

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      interactive.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-events-none fixed top-0 left-0 z-[2] h-[420px] w-[420px] rounded-full opacity-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.35) 0%, transparent 70%)",
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[999] -ml-[5px] -mt-[5px] h-[10px] w-[10px] rounded-full bg-brass opacity-0 transition-transform duration-150"
      />
    </>
  );
}
