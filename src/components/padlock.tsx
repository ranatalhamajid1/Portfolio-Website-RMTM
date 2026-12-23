"use client";

import { useEffect, useRef, useState } from "react";
import {
  DOT,
  LEFT_BRACE,
  RIGHT_BRACE,
  SHACKLE,
  STROKE,
  VIEW,
} from "@/lib/padlock-geometry";
import type { PadlockScene } from "@/components/padlock-scene";

// 3D is an extra for large screens. Everyone else keeps the SVG.
const WANTS_3D =
  "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Runs the callback once the page has loaded and the browser is idle. */
function whenIdle(callback: () => void) {
  let idle = 0;
  let timer = 0;
  const schedule = () => {
    if ("requestIdleCallback" in window) {
      idle = window.requestIdleCallback(callback, { timeout: 4000 });
    } else {
      timer = globalThis.setTimeout(callback, 600) as unknown as number;
    }
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    window.removeEventListener("load", schedule);
    if (idle) window.cancelIdleCallback(idle);
    if (timer) clearTimeout(timer);
  };
}

export function Padlock({ locked }: { locked: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<PadlockScene | null>(null);
  const lockedRef = useRef(locked);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    lockedRef.current = locked;
    sceneRef.current?.setLocked(locked);
  }, [locked]);

  useEffect(() => {
    const query = window.matchMedia(WANTS_3D);
    let cancelled = false;
    let cancelIdle = () => {};

    const stop = () => {
      cancelIdle();
      sceneRef.current?.dispose();
      sceneRef.current = null;
      setReady(false);
    };

    const start = () => {
      cancelIdle = whenIdle(async () => {
        try {
          const { createPadlockScene } = await import("@/components/padlock-scene");
          const canvas = canvasRef.current;
          if (cancelled || !canvas || !query.matches || sceneRef.current) return;
          sceneRef.current = createPadlockScene(canvas, lockedRef.current, stop);
          setReady(true);
        } catch {
          // No WebGL, or the download failed: the SVG simply stays.
          setReady(false);
        }
      });
    };

    const onChange = () => (query.matches ? start() : stop());
    if (query.matches) start();
    query.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      query.removeEventListener("change", onChange);
      cancelIdle();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  return (
    <div
      className="relative"
      style={{ aspectRatio: `${VIEW.width} / ${VIEW.height}` }}
      aria-hidden="true"
      data-padlock={ready ? "3d" : "svg"}
      data-locked={locked}
    >
      <svg
        viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
        className={`absolute inset-0 h-full w-full overflow-visible ${ready ? "opacity-0" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={SHACKLE} className="shackle" data-locked={locked} />
        <path d={LEFT_BRACE} />
        <path d={RIGHT_BRACE} />
        <circle cx={DOT.x} cy={DOT.y} r={DOT.r} fill="var(--color-cream)" stroke="none" />
      </svg>
      <canvas
        ref={canvasRef}
        className={`pointer-events-none absolute -left-1/4 -top-1/4 h-[150%] w-[150%] transition-opacity duration-200 ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
