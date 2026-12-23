"use client";

import { useEffect, useRef } from "react";

type Word = { text: string; act?: "twice" | "signal" | "loose" | "firm"; tail?: string };

const plain = (text: string): Word[] => text.split(" ").map((word) => ({ text: word }));

// Some words do what they say: "twice" doubles, "signal" drops out.
const words: Word[] = [
  ...plain("Most apps look fine in a demo. Then someone taps Send"),
  { text: "twice", act: "twice", tail: "," },
  { text: "loses", act: "signal" },
  { text: "signal", act: "signal", tail: "," },
  ...plain("or types something"),
  { text: "nobody", act: "loose" },
  { text: "planned", act: "loose" },
  { text: "for", act: "loose", tail: "." },
  ...plain("I build for that moment as"),
  { text: "carefully", act: "firm" },
  ...plain("as I build the first screen."),
];

const sentence = words.map(({ text, tail = "" }) => text + tail).join(" ");

export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);

  // Plays when the text comes into view, and again after it has been away.
  useEffect(() => {
    const text = ref.current;
    if (!text) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) text.dataset.on = "false";
        else if (entry.intersectionRatio >= 0.35) text.dataset.on = "true";
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(text);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="open" aria-labelledby="statement-title" className="shell pt-(--space-section)">
      <h2 id="statement-title" className="sr-only">
        How I work
      </h2>
      <p className="sr-only">{sentence}</p>
      <p ref={ref} className="statement" aria-hidden="true">
        {words.map(({ text, act, tail }, i) => (
          <span key={i}>
            <span className="word" style={{ "--n": i } as React.CSSProperties}>
              {act ? (
                <span className={`act act--${act}`} data-text={text}>
                  {text}
                </span>
              ) : (
                text
              )}
              {tail}
            </span>{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
