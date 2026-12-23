"use client";

import { useId, useState } from "react";
import { site } from "@/lib/site";

const needs = ["A web app", "A Shopify store", "Security fixes", "A job offer", "Something else"];

/** Prepares an email in the visitor's own email app. This page sends nothing itself. */
export function MessageWriter() {
  const [need, setNeed] = useState(needs[0]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const id = useId();

  const subject = name.trim() ? `${need}, from ${name.trim()}` : need;
  const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  return (
    <form className="mt-7 grid gap-8" onSubmit={(event) => event.preventDefault()}>
      <fieldset>
        <legend className="font-semibold">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {needs.map((item) => (
            <label key={item} className="choice">
              <input
                type="radio"
                name={`${id}-need`}
                checked={need === item}
                onChange={() => setNeed(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${id}-name`} className="font-semibold">
          Your name
        </label>
        <input
          id={`${id}-name`}
          type="text"
          autoComplete="name"
          className="field"
          value={name}
          maxLength={80}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div>
        <label htmlFor={`${id}-text`} className="font-semibold">
          Your message
        </label>
        <textarea
          id={`${id}-text`}
          rows={6}
          className="field"
          value={text}
          maxLength={1500}
          onChange={(event) => setText(event.target.value)}
        />
      </div>
      <div>
        <a href={href} className="btn">
          <span className="btn-face">Open in your email app</span>
        </a>
        <p className="mt-4 max-w-[32em] text-ink-2">
          Your email app opens with this message filled in. You press send there. This page sends
          and stores nothing.
        </p>
      </div>
    </form>
  );
}
