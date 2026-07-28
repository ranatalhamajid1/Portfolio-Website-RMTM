"use client";

import { useState } from "react";
import { Award, X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { certifications, type Certification } from "@/lib/data";

function CertCard({ c, i, onOpen }: { c: Certification; i: number; onOpen: (c: Certification) => void }) {
  return (
    <Reveal delay={i * 0.05}>
      <div
        className={`glass group relative flex flex-col overflow-hidden p-0 text-left transition-all duration-300 hover:border-brass/40 ${c.image ? "cursor-pointer" : ""}`}
        onClick={() => c.image && onOpen(c)}
      >
        {c.image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-sapphire-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/25">
              <ZoomIn
                size={26}
                className="text-white opacity-0 drop-shadow-lg transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>
          </div>
        ) : (
          <div className="flex h-[120px] w-full items-center justify-center bg-brass/[0.06]">
            <Award size={32} className="text-brass/50" />
          </div>
        )}

        <div className="p-5">
          <h4 className="mb-1.5 text-[0.95rem] leading-snug">{c.name}</h4>
          <span className="text-[0.76rem] text-white/45">{c.issuer}</span>
        </div>
      </div>
    </Reveal>
  );
}

export default function Certifications() {
  const [preview, setPreview] = useState<Certification | null>(null);

  return (
    <>
      <section id="certifications" className="py-[clamp(56px,8vw,96px)]">
        <Reveal className="mb-16 max-w-[640px]">
          <div className="eyebrow">05 — Certifications</div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08]">Continuous, deliberate learning.</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <CertCard key={c.name} c={c} i={i} onOpen={setPreview} />
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 0.84, 0.44, 1] }}
              className="relative max-h-[90vh] max-w-[860px] w-full overflow-hidden rounded-[20px] bg-sapphire-deep shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setPreview(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-brass hover:text-brass-text"
              >
                <X size={16} />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview.image}
                alt={preview.name}
                className="w-full object-contain"
              />
              <div className="p-5">
                <h4 className="text-[1rem]">{preview.name}</h4>
                <span className="text-[0.78rem] text-white/45">{preview.issuer}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
