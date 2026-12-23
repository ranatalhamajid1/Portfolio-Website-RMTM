import { ViewTransition } from "react";

/** Wraps the content of every page, so page changes share one transition. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
