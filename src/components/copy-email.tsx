"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function CopyEmail() {
  const [note, setNote] = useState("");
  return (
    <>
      <button
        type="button"
        className="btn btn--quiet"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(site.email);
            setNote("Email address copied.");
          } catch {
            setNote("Could not copy. You can select the address above.");
          }
          setTimeout(() => setNote(""), 4000);
        }}
      >
        <span className="btn-face">Copy email address</span>
      </button>
      <span role="status" className="self-center text-ink-2">
        {note}
      </span>
    </>
  );
}
