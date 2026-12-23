"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AppStack } from "@/components/app-stack";

const layers = [
  {
    i: 3,
    name: "Interface",
    weight: 300,
    text: "The part people touch. Clear screens that work on a phone, with a keyboard and on a slow connection.",
    tools: "React, Next.js, TypeScript, Tailwind CSS",
    proof: { href: "/work/unimate", label: "UniMate" },
  },
  {
    i: 2,
    name: "Logic",
    weight: 460,
    text: "The rules behind the buttons. Which classes overlap, what is due today, and when an alert is worth sending.",
    tools: "Node.js, Express, REST APIs",
    proof: { href: "/work/heararound", label: "HearAround" },
  },
  {
    i: 1,
    name: "Security",
    weight: 640,
    text: "The checks nobody sees. Who is asking, what they are allowed to see, and what happens when they send something odd.",
    tools: "Two-factor login, hashed passwords, rate limits, strict cookies",
    proof: { href: "/work/securebank", label: "SecureBank" },
  },
  {
    i: 0,
    name: "Data",
    weight: 860,
    text: "The part that must never be wrong. Money moves once, stock never drops below zero, and nothing is saved halfway.",
    tools: "PostgreSQL, Prisma, MongoDB, SQLite",
    proof: { href: "/work/garageflow", label: "GarageFlow" },
  },
];

export function Anatomy() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(3);

  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("li[data-i]") ?? [];
    // The layer crossing the middle of the screen is the one that slides out.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-55% 0px -44% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="anatomy-title" className="shell pt-(--space-section)">
      <h2 id="anatomy-title" className="type-section max-w-[12em]">
        One app has four layers. I work on all of them.
      </h2>
      <div className="anatomy">
        <div className="anatomy-view">
          <AppStack active={active} />
        </div>
        <ol ref={list} className="anatomy-list">
          {layers.map((layer) => (
            <li key={layer.name} data-i={layer.i} data-on={active === layer.i}>
              <h3 className="type-page" style={{ fontWeight: layer.weight }}>
                {layer.name}
              </h3>
              <p className="type-lead mt-5 max-w-[26em]">{layer.text}</p>
              <p className="mt-5 max-w-[30em] text-ink-2">{layer.tools}</p>
              <p className="mt-2">
                See it in{" "}
                <Link href={layer.proof.href} className="link font-semibold">
                  {layer.proof.label}
                </Link>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
