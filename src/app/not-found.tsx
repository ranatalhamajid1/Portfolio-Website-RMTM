import type { Metadata } from "next";
import Link from "next/link";
import { Mark } from "@/components/mark";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on talhamajid.me.",
};

export default function NotFound() {
  return (
    <div className="shell grid-12 items-center gap-y-12 py-16 sm:py-28">
      <div className="col-span-12 lg:col-span-8">
        <h1 className="text-display">This page doesn&apos;t exist.</h1>
        <p className="text-lead mt-6 max-w-[30em]">
          Error 404. The link may be old, or the address may have a typo.
        </p>
        <ul className="mt-9 flex flex-wrap gap-3">
          <li>
            <Link
              href="/"
              className="button bg-navy text-cream hover:bg-transparent hover:text-navy focus-visible:outline-navy"
            >
              Go to the home page
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className="button hover:bg-navy hover:text-cream focus-visible:outline-navy"
            >
              Read the blog
            </Link>
          </li>
        </ul>
      </div>
      <Mark className="col-span-6 h-auto w-full max-w-72 text-mustard sm:col-span-4 lg:col-span-3 lg:col-start-10" />
    </div>
  );
}
