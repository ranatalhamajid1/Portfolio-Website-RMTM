import { ButtonLink } from "@/components/button";
import { CopyEmail } from "@/components/copy-email";
import { site } from "@/lib/site";

export function ContactCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="shell py-(--space-section)"
    >
      <h2 id="contact-title" className="type-section max-w-[13em]">
        Have something to build, or something to fix?
      </h2>
      <p className="mt-8 sm:mt-12">
        <a href={`mailto:${site.email}`} className="email">
          {site.email}
        </a>
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/contact">Start a project</ButtonLink>
        <CopyEmail />
      </div>
    </section>
  );
}
