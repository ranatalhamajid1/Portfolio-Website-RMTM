"use client";

import { useEffect, useRef, useState } from "react";

/** Stops the moving sheets in the headline. They also rest while off screen. */
export function HeroPause() {
  const ref = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const hero = ref.current?.closest<HTMLElement>(".hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      hero.dataset.away = String(!entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      className="hero-pause"
      data-paused={paused}
      aria-label={paused ? "Play the headline motion" : "Pause the headline motion"}
      onClick={() => setPaused(!paused)}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M8 5.5v13l10.5-6.5z" : "M7 5.5h3.2v13H7zM13.8 5.5H17v13h-3.2z"} />
      </svg>
    </button>
  );
}
