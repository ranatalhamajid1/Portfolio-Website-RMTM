"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const DARK = "(prefers-color-scheme: dark)";
const CHANGED = "theme-changed";

function current(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia(DARK).matches ? "dark" : "light";
}

function subscribe(notify: () => void) {
  const system = window.matchMedia(DARK);
  system.addEventListener("change", notify);
  window.addEventListener(CHANGED, notify);
  return () => {
    system.removeEventListener("change", notify);
    window.removeEventListener(CHANGED, notify);
  };
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage is blocked: the choice still holds for this page.
  }
  window.dispatchEvent(new Event(CHANGED));
}

function toggle() {
  const next: Theme = current() === "dark" ? "light" : "dark";
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) return apply(next);
  root.classList.add("theme-wipe");
  document
    .startViewTransition(() => apply(next))
    .finished.finally(() => root.classList.remove("theme-wipe"));
}

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribe, current, () => "light");
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark theme"
      className="toggle"
      onClick={toggle}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <mask id="theme-mask">
          <rect width="24" height="24" fill="#fff" />
          <circle className="cover" cx="16.5" cy="7.5" r="6.5" fill="#000" />
        </mask>
        <circle cx="12" cy="12" r="6" fill="currentColor" mask="url(#theme-mask)" />
        <g className="rays" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M12 1.5v1.75" transform={`rotate(${i * 45} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
