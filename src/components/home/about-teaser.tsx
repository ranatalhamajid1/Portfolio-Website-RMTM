import Image from "next/image";
import portrait from "@/assets/talha.webp";
import { ButtonLink } from "@/components/button";

export function AboutTeaser() {
  return (
    <section aria-labelledby="about-title" className="shell pt-(--space-section)">
      <div className="grid-12 items-center gap-y-8">
        <div className="col-span-12 lg:col-span-3">
          <div className="portrait w-40 lg:w-full">
            <Image
              src={portrait}
              alt="Talha Majid, looking at the camera."
              sizes="(min-width: 64rem) 22vw, 10rem"
            />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-8 lg:col-start-5">
          <h2 id="about-title" className="type-section">
            I got into security when my own app was broken in five seconds.
          </h2>
          <p className="type-lead mt-7 max-w-[30em] text-ink-2">
            I had just finished a login system for a university project. A friend suggested one odd
            line of text for the login field. It opened the admin page, no password needed. I have
            built differently ever since.
          </p>
          <ButtonLink href="/about" quiet className="mt-9">
            More about me
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
