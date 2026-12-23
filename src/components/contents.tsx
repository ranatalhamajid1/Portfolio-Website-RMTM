"use client";

import { useEffect, useState } from "react";

/** Table of contents that marks the section you are reading. */
export function Contents({ headings }: { headings: { id: string; text: string }[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-12% 0px -70% 0px" },
    );
    for (const { id } of headings) {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    }
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav aria-label="On this page" className="contents">
      <ul>
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a href={`#${id}`} data-active={active === id}>
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
