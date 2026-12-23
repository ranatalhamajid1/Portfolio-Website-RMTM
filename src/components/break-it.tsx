"use client";

import { useId, useState, type FormEvent } from "react";
import { Padlock } from "@/components/padlock";
import { examples, inspect, longest, type Verdict } from "@/lib/attacks";

const MAX_ECHO = 80;

function Blocked(props: { name: string; explanation: string; tried: string }) {
  return (
    <>
      <p className="text-lg font-bold text-mustard">Blocked: {props.name}</p>
      <p className="mt-1">{props.explanation}</p>
      {/* React prints this as text, so a typed <script> stays harmless. */}
      <p className="mt-2 truncate text-[0.9375rem]">
        You typed: <code className="font-sans font-semibold">{props.tried}</code>
      </p>
    </>
  );
}

export function BreakIt() {
  const id = useId();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [tried, setTried] = useState("");

  const run = (user: string, pass: string) => {
    const typed = [user, pass].filter((value) => value.trim() !== "").join(" ");
    setTried(typed.length > MAX_ECHO ? `${typed.slice(0, MAX_ECHO)}…` : typed);
    setVerdict(inspect([user, pass]));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    run(username, password);
  };

  const blocked = verdict?.kind === "attack";
  const field =
    "mt-1.5 block h-12 w-full rounded-md bg-cream px-3.5 text-base text-navy outline-offset-2 focus-visible:outline-3 focus-visible:outline-mustard";

  return (
    <section aria-labelledby={`${id}-title`}>
      <div className="flex items-end gap-5 pl-5 sm:gap-7 sm:pl-7">
        <div className="-mb-1.5 w-28 shrink-0 sm:w-36 lg:w-48">
          <Padlock locked={blocked} />
        </div>
        <div className="pb-5">
          <h2 id={`${id}-title`} className="text-title">
            Try to break it
          </h2>
          <p className="mt-1.5 font-medium">Demo. Nothing is sent.</p>
        </div>
      </div>

      <div className="rounded-xl bg-navy p-5 text-cream sm:p-7">
        {/* The inputs have no name, so even without JavaScript nothing leaves the page. */}
        <form onSubmit={onSubmit} noValidate autoComplete="off">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-user`} className="font-medium">
                Username
              </label>
              <input
                id={`${id}-user`}
                type="text"
                className={field}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                data-1p-ignore
                data-lpignore="true"
              />
            </div>
            <div>
              <label htmlFor={`${id}-pass`} className="font-medium">
                Password
              </label>
              <input
                id={`${id}-pass`}
                type="text"
                className={field}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                data-1p-ignore
                data-lpignore="true"
              />
            </div>
          </div>
          <button
            type="submit"
            className="button mt-4 w-full border-mustard bg-mustard text-navy hover:border-cream hover:bg-cream focus-visible:outline-cream"
          >
            Log in
          </button>
        </form>

        <div role="group" aria-labelledby={`${id}-examples`} className="mt-5">
          <p id={`${id}-examples`}>Not sure what to type? Use one of these attacks:</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {examples.map((example) => (
              <button
                key={example.payload}
                type="button"
                className="min-h-11 rounded-md border border-cream/50 px-3.5 font-medium transition-colors duration-150 hover:border-cream hover:bg-cream hover:text-navy focus-visible:outline-cream"
                onClick={() => {
                  setUsername(example.payload);
                  setPassword("");
                  run(example.payload, "");
                }}
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>

        {/* Both layers share one grid cell. The hidden one is the longest answer,
            so the panel keeps its size when a result appears. */}
        <div className="mt-5 grid border-t border-cream/25 pt-5">
          <div aria-hidden="true" className="invisible col-start-1 row-start-1">
            <Blocked name={longest.name} explanation={longest.explanation} tried="-" />
          </div>
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="col-start-1 row-start-1 min-w-0"
          >
            {verdict === null && <p>The padlock is open. Log in with an attack to close it.</p>}
            {verdict?.kind === "empty" && (
              <p>Type something first, or use one of the attacks above.</p>
            )}
            {verdict?.kind === "normal" && (
              <p>That looks like a normal login, so there is nothing to block. Try an attack.</p>
            )}
            {verdict?.kind === "attack" && (
              <Blocked name={verdict.name} explanation={verdict.explanation} tried={tried} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
