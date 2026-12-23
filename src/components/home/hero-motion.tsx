"use client";

import { useEffect, useRef } from "react";

/**
 * Turns the sheets a little towards the mouse. It writes one transform and
 * sleeps when nothing changes. The opening on scroll is plain CSS.
 */
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const scene = root?.querySelector<HTMLElement>(".stack-scene");
    if (!root || !scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { turn: 0, tilt: 0 };
    const now = { ...target };
    let frame = 0;
    let last = 0;

    const draw = (time: number) => {
      // Same easing speed at 60, 120 or 144 Hz.
      const ease = 1 - Math.exp(-Math.min(time - last, 50) / 110);
      last = time;
      let moving = false;
      for (const key of ["turn", "tilt"] as const) {
        const rest = target[key] - now[key];
        if (Math.abs(rest) > 0.002) {
          now[key] += rest * ease;
          moving = true;
        } else now[key] = target[key];
      }
      scene.style.setProperty("--turn", `${(-40 + now.turn).toFixed(3)}deg`);
      scene.style.setProperty("--tilt", `${(56 + now.tilt).toFixed(3)}deg`);
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    const aim = (turn: number, tilt: number) => {
      target.turn = turn;
      target.tilt = tilt;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      aim(
        (event.clientX / window.innerWidth - 0.5) * 12,
        (0.5 - event.clientY / window.innerHeight) * 9,
      );
    };
    const onLeave = () => aim(0, 0);

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="overflow-x-clip">
      {children}
    </div>
  );
}
