import { BreakIt } from "@/components/break-it";

export function Hero() {
  return (
    <div className="bg-mustard">
      <div className="shell grid-12 gap-y-14 pb-14 pt-8 sm:pb-20 lg:items-end lg:pb-24 lg:pt-6">
        <div className="col-span-12 lg:col-span-7 lg:pb-2">
          <h1 className="text-display max-w-[9.5em]">Web apps that work, and stay secure.</h1>
          <p className="text-lead mt-7 max-w-[34em] font-medium">
            I&apos;m Talha, a full-stack developer. I build with React, Next.js and Node.js, from the
            first screen to the database.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="button bg-navy text-cream hover:bg-transparent hover:text-navy focus-visible:outline-navy"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="button hover:bg-navy hover:text-cream focus-visible:outline-navy"
            >
              Start a project
            </a>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5">
          <BreakIt />
        </div>
      </div>
    </div>
  );
}
