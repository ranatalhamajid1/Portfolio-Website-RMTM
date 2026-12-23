import { contactLinks, site } from "@/lib/site";

/** Half of the logo, used here to frame the email address. */
function Brace({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="6 44 38 68"
      className={`h-[clamp(5.5rem,17vw,15rem)] w-auto shrink-0 text-mustard ${flip ? "-scale-x-100" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={11}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M38 50h-5q-11 0-11 11v7q0 10-10 10q10 0 10 10v7q0 11 11 11h5" />
    </svg>
  );
}

export function Contact() {
  const others = contactLinks.filter((link) => link.label !== "Email");
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="shell pb-24 pt-28 sm:pb-32 sm:pt-44"
    >
      <h2 id="contact-title" className="text-section text-center">
        Start a project
      </h2>
      <p className="text-lead mx-auto mt-4 max-w-[32em] text-center">
        Tell me what you need in a few lines. I&apos;m available for freelance, full-time and remote
        work.
      </p>

      <div className="mt-12 flex items-center justify-center gap-[clamp(0.5rem,2.5vw,3rem)] sm:mt-16">
        <Brace />
        <a
          href={`mailto:${site.email}`}
          className="min-w-0 text-[clamp(1rem,4vw,3.75rem)] leading-tight font-bold tracking-tight break-words decoration-mustard decoration-4 underline-offset-8 hover:underline"
        >
          {site.email}
        </a>
        <Brace flip />
      </div>

      <ul className="mt-12 flex flex-wrap justify-center gap-3 sm:mt-16">
        {others.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="button hover:bg-navy hover:text-cream focus-visible:outline-navy"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
