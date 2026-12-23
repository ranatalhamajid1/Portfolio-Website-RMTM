import type { Metadata } from "next";
import { CopyEmail } from "@/components/copy-email";
import { MessageWriter } from "@/components/message-writer";
import { Page } from "@/components/page";
import { availability, contactLinks, site } from "@/lib/site";

const description =
  "Start a project with Talha Majid. Email, WhatsApp, LinkedIn, GitHub, Fiverr and Upwork.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact", description, url: "/contact", images: "/opengraph-image" },
};

export default function Contact() {
  return (
    <Page>
      <header className="shell pt-10 sm:pt-16">
        <h1 className="type-giant thin">Let&apos;s talk</h1>
        <p className="type-lead mt-6 max-w-[32em] text-ink-2">
          Tell me what you need in a few lines. {availability}
        </p>
      </header>
      <div className="shell grid-12 gap-y-16 pb-(--space-section) pt-14 sm:pt-20">
        <section aria-labelledby="write-title" className="col-span-12 lg:col-span-6">
          <h2 id="write-title" className="type-title">
            Write a message
          </h2>
          <MessageWriter />
        </section>
        <section aria-labelledby="direct-title" className="col-span-12 lg:col-span-5 lg:col-start-8">
          <h2 id="direct-title" className="type-title">
            Or reach me directly
          </h2>
          <ul className="mt-5">
            {contactLinks.map((link) => (
              <li key={link.label} className="channel">
                <a href={link.href}>
                  <span className="font-semibold">{link.label}</span>
                  <span className="min-w-0 text-ink-2 [overflow-wrap:anywhere]">{link.detail}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyEmail />
          </div>
          <noscript>
            <p className="mt-6">Email: {site.email}</p>
          </noscript>
        </section>
      </div>
    </Page>
  );
}
