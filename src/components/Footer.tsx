import { ArrowUp } from "lucide-react";
import { profile, nav } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] pt-[60px]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10 pb-[60px]">
          <div>
            <h3 className="mb-3.5 max-w-[340px] text-[1.8rem] leading-tight">
              Let&apos;s make the next thing the best thing.
            </h3>
            <p className="max-w-[320px] text-[0.86rem] text-white/45">
              {profile.name} — {profile.title} building from {profile.location}, for the world.
            </p>
          </div>
          <div className="flex flex-wrap gap-[60px]">
            <div>
              <span className="mb-[18px] block text-[0.74rem] uppercase tracking-[0.1em] text-white/45">
                Sitemap
              </span>
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="mb-3 block text-[0.9rem] text-white/75 transition-colors hover:text-brass">
                  {n.label}
                </a>
              ))}
            </div>
            <div>
              <span className="mb-[18px] block text-[0.74rem] uppercase tracking-[0.1em] text-white/45">
                Social
              </span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="mb-3 block text-[0.9rem] text-white/75 transition-colors hover:text-brass">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="mb-3 block text-[0.9rem] text-white/75 transition-colors hover:text-brass">
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`} className="mb-3 block text-[0.9rem] text-white/75 transition-colors hover:text-brass">
                Email
              </a>
            </div>
            <div>
              <span className="mb-[18px] block text-[0.74rem] uppercase tracking-[0.1em] text-white/45">
                Resumes
              </span>
              <a href="/Assets/cvs/final_resume.pdf" target="_blank" rel="noopener noreferrer" className="mb-3 block text-[0.9rem] text-white/75 transition-colors hover:text-brass">
                General CV
              </a>
              <a href="/Assets/cvs/FullStack.pdf" target="_blank" rel="noopener noreferrer" className="mb-3 block text-[0.9rem] text-white/75 transition-colors hover:text-brass">
                Full Stack
              </a>
              <a href="/Assets/cvs/CV_Shopify_Dev.pdf" target="_blank" rel="noopener noreferrer" className="mb-3 block text-[0.9rem] text-white/75 transition-colors hover:text-brass">
                Shopify Dev
              </a>
              <a href="/Assets/cvs/Video_Editor_Resume.pdf" target="_blank" rel="noopener noreferrer" className="mb-3 block text-[0.9rem] text-white/75 transition-colors hover:text-brass">
                Video Editor
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3.5 border-t border-white/[0.08] py-6">
          <span className="text-[0.78rem] text-white/45">© 2026 {profile.name}. All rights reserved.</span>
          <a
            href="#hero"
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.14] transition-all duration-300 hover:-translate-y-1 hover:border-brass"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
