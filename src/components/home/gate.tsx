"use client";

import { useId, useRef, useState } from "react";
import { examples, inspect, longest, type Verdict } from "@/lib/attacks";

const MAX_ECHO = 80;

const passed = "Nothing odd about that, so it goes through to the data. Now try an attack.";

function Answer({ title, text }: { title: string; text: string }) {
  return (
    <>
      <p className="type-title font-semibold">{title}</p>
      <p className="mt-2 max-w-[36em] text-(--on-flood-2)">{text}</p>
    </>
  );
}

/**
 * Type something and watch how far it gets. It only compares text in the
 * browser: nothing is run, sent or stored, and React prints the input as text.
 */
export function Gate() {
  const [value, setValue] = useState("");
  const [sent, setSent] = useState<{ text: string; verdict: Verdict; run: number } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  const send = (text: string) =>
    setSent((before) => ({ text, verdict: inspect([text]), run: (before?.run ?? 0) + 1 }));

  const verdict = sent?.verdict;
  const state =
    verdict?.kind === "attack" ? "blocked" : verdict?.kind === "normal" ? "passed" : "idle";

  return (
    <section aria-labelledby="gate-title" className="gate">
      <div className="shell grid-12 gap-y-12 py-24 sm:py-32">
        <div className="col-span-12 lg:col-span-6">
          <h2 id="gate-title" className="type-section">
            Try to break it
          </h2>
          <p className="type-lead mt-6 max-w-[28em] text-(--on-flood-2)">
            Send this small app anything you like. It shows how far your text gets, and why.
          </p>

          <form
            className="mt-10 max-w-xl"
            autoComplete="off"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              send(value);
              if (!value.trim()) input.current?.focus();
            }}
          >
            <label htmlFor={id} className="font-semibold">
              Your text
            </label>
            <div className="mt-2 flex">
              <input
                ref={input}
                id={id}
                type="text"
                value={value}
                maxLength={400}
                spellCheck={false}
                autoCapitalize="none"
                className="gate-input"
                aria-describedby={`${id}-note`}
                onChange={(event) => setValue(event.target.value)}
              />
              <button type="submit" className="gate-send">
                Send
              </button>
            </div>
            <p id={`${id}-note`} className="mt-3 text-(--on-flood-2)">
              Demo. Nothing leaves your browser.
            </p>
            <p className="mt-7 font-semibold" id={`${id}-examples`}>
              Or send one of these attacks
            </p>
            <ul className="mt-3 flex flex-wrap gap-2.5" aria-labelledby={`${id}-examples`}>
              {examples.map((example) => (
                <li key={example.label}>
                  <button
                    type="button"
                    className="gate-example"
                    onClick={() => {
                      setValue(example.payload);
                      send(example.payload);
                    }}
                  >
                    {example.label}
                  </button>
                </li>
              ))}
            </ul>
          </form>
        </div>

        <div className="col-span-12 self-end lg:col-span-6">
          <div className="lanes" data-state={state} aria-hidden="true">
            {["Interface", "Security", "Data"].map((name) => (
              <div key={name} className="lane">
                {name}
              </div>
            ))}
            {sent && state !== "idle" && (
              <div key={sent.run} className="parcel">
                <span>{sent.text.slice(0, MAX_ECHO)}</span>
              </div>
            )}
          </div>
          {/* The hidden copy of the longest answer keeps the height steady. */}
          <div className="mt-8 grid">
            <div aria-hidden="true" className="invisible col-start-1 row-start-1">
              <Answer title={longest.name} text={longest.explanation} />
            </div>
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="col-start-1 row-start-1"
            >
              {verdict?.kind === "attack" ? (
                <Answer title={`Blocked: ${verdict.name}`} text={verdict.explanation} />
              ) : verdict?.kind === "normal" ? (
                <Answer title="Let through" text={passed} />
              ) : verdict?.kind === "empty" ? (
                <Answer title="Nothing to send" text="Type something first, or use an example." />
              ) : (
                <Answer title="Waiting" text="Your text starts at the interface. Security decides if it reaches the data." />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
