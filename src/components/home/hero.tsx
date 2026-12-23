import Image from "next/image";
import portrait from "@/assets/talha.webp";
import { AppStack } from "@/components/app-stack";
import { ButtonLink } from "@/components/button";
import { HeroMotion } from "@/components/home/hero-motion";
import { HeroPause } from "@/components/home/hero-pause";
import { availability } from "@/lib/site";

const surface = "Good on the surface,";

export function Hero() {
  return (
    <HeroMotion>
      <section aria-labelledby="hero-title" className="hero shell">
        <div className="hero-face">
          <span className="hero-photo">
            <Image src={portrait} alt="Talha Majid" sizes="(min-width: 64rem) 9rem, 4rem" preload />
          </span>
          <p>{availability}</p>
        </div>
        <h1 id="hero-title" className="hero-title">
          <span className="hero-surface">
            <span className="under" aria-hidden="true">
              <i />
              <i />
            </span>
            {surface}
            <span className="over" aria-hidden="true">
              <span>{surface}</span>
            </span>
          </span>{" "}
          <span className="hero-base">solid underneath.</span>
        </h1>
        <div className="hero-stack">
          <AppStack className="stack--enter" names preload />
        </div>
        <div className="hero-controls">
          <a href="#open" className="hero-cue">
            <span>Scroll to open the app</span>
          </a>
          <HeroPause />
        </div>
        <div className="hero-intro">
          <p className="type-lead">
            I&apos;m Talha Majid, a full-stack developer in Pakistan. I build web apps and Shopify
            stores, edit video, and use AI to automate the slow parts.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/#work">See the work</ButtonLink>
            <ButtonLink href="/contact" quiet>
              Start a project
            </ButtonLink>
          </div>
          <p className="mt-6 text-ink-2 max-lg:hidden">{availability}</p>
        </div>
      </section>
    </HeroMotion>
  );
}
