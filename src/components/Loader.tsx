"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const id = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(id);
    }
    document.body.style.overflow = "hidden";
    let raf: number;
    const start = performance.now();
    const duration = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setProgress(Math.floor(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-sapphire"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: [0.16, 0.84, 0.44, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 0.84, 0.44, 1] }}
            className="mb-8 flex items-center gap-3 font-display text-2xl font-bold tracking-tight"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-sapphire-deep border border-brass/30 shadow-[0_0_16px_rgba(212,175,55,0.25)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Assets/tm-logo-theme.svg" alt="TM" className="h-full w-full rounded-[9px]" />
            </span>
            Rana<span className="text-brass">MTM.</span>
          </motion.div>
          <div className="h-px w-[160px] overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-brass"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="mt-4 font-display text-xs tracking-[0.2em] text-white/40">
            {String(progress).padStart(2, "0")}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
