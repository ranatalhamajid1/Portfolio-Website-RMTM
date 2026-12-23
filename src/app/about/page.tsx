import type { Metadata } from "next";
import Image from "next/image";
import portrait from "@/assets/talha.webp";
import { ButtonLink } from "@/components/button";
import { Page } from "@/components/page";
import { certificates } from "@/lib/proof";
import { resume } from "@/lib/site";

const description =
  "Talha Majid is a full-stack developer in Pakistan and the founder of NexaGrowth. The story, the experience and the courses.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Talha Majid", description, url: "/about", images: "/opengraph-image" },
};

const jobs = [
  { place: "NexaGrowth", role: "Founder", dates: "2026 to present" },
  {
    place: "StreamEdge Digital",
    role: "Full Stack Developer Intern, first as AI Video Editor",
    dates: "May 2025 to Jan 2026",
  },
  { place: "Professional Crew", role: "Video Editor (internship)", dates: "Jun 2025 to Jan 2026" },
  { place: "Capxa", role: "Shopify Intern", dates: "Jun to Aug 2024" },
];

export default function About() {
  return (
    <Page>
      <header className="shell pt-10 sm:pt-16">
        <h1 className="type-page max-w-[12em]">
          <span className="thin">I build the part you see,</span>{" "}
          <span className="solid">and the part you rely on.</span>
        </h1>
      </header>

      <div className="shell grid-12 items-start gap-y-12 pt-14 sm:pt-20">
        <div className="portrait col-span-12 sm:col-span-7 lg:sticky lg:top-28 lg:col-span-5">
          <Image
            src={portrait}
            alt="Talha Majid, looking at the camera."
            sizes="(min-width: 64rem) 38vw, (min-width: 40rem) 55vw, 92vw"
            preload
          />
        </div>
        <div className="about-text type-lead col-span-12 lg:col-span-6 lg:col-start-7">
          <p>
            I&apos;m Talha, a full-stack developer in Pakistan and the founder of NexaGrowth. I
            started with landing pages and WordPress sites, and I thought I had it all figured out.
          </p>
          <p>
            Then I built a login system for a university project. A friend told me to try typing{" "}
            <code>&apos; OR 1=1 --</code> into the login field. It worked. Full admin access, no
            password. Weeks of work, broken in five seconds.
          </p>
          <p>
            That night I started learning how apps get broken, and I never went back to building
            without it. Now checking input is the first thing I write, and a login is not finished
            until it has rate limits, safe sessions and properly hashed passwords.
          </p>
          <p>
            I still care just as much about the screen. If a page is confusing or slow, it
            doesn&apos;t matter how safe it is. People leave. That is also why I learned to edit
            video, run Meta ads and work with AI: a good app still has to be found and explained.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href={resume} quiet>
              Open my resume
            </ButtonLink>
          </div>
        </div>
      </div>

      <section aria-labelledby="experience-title" className="shell pt-(--space-section)">
        <h2 id="experience-title" className="type-section">
          Experience
        </h2>
        <ul className="mt-10 sm:mt-14">
          {jobs.map((job) => (
            <li key={job.place} className="job">
              <h3 className="type-title">{job.place}</h3>
              <p>{job.role}</p>
              <p className="text-ink-2 md:text-right">{job.dates}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="courses-title"
        className="shell grid-12 gap-y-8 py-(--space-section)"
      >
        <h2 id="courses-title" className="type-section col-span-12 lg:col-span-5">
          Courses and education
        </h2>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ul className="grid gap-6 sm:grid-cols-2">
            {certificates.map((certificate) => (
              <li key={certificate.name}>
                <a href={certificate.file} className="link font-semibold">
                  {certificate.name}
                </a>
                <p className="mt-1 text-ink-2">{certificate.by}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 border-t border-line pt-6">
            BS Computer Science, UET Taxila, 2023 to 2027.
          </p>
        </div>
      </section>
    </Page>
  );
}
