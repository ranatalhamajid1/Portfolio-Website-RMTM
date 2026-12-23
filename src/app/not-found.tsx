import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { Page } from "@/components/page";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on talhamajid.me.",
};

export default function NotFound() {
  return (
    <Page>
      <div className="shell lost">
        <h1>
          <span className="lost-surface">Nothing on the surface,</span>{" "}
          <span className="lost-base">nothing underneath.</span>
        </h1>
        <div>
          <p className="type-lead max-w-[28em]">
            Error 404: this page doesn&apos;t exist. The link may be old, or the address may have a
            typo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/">Go to the home page</ButtonLink>
            <ButtonLink href="/work" quiet>
              See the work
            </ButtonLink>
          </div>
        </div>
      </div>
    </Page>
  );
}
