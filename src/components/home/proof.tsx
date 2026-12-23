import Image from "next/image";
import mediaClub from "@/assets/media-club.webp";
import { ButtonLink } from "@/components/button";
import { certificates, roles } from "@/lib/proof";
import { contactLinks, resume } from "@/lib/site";

const github = contactLinks.find((link) => link.label === "GitHub");

export function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="shell pt-(--space-section)">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 id="proof-title" className="type-section max-w-[11em]">
          Don&apos;t take my word for it.
        </h2>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={resume}>Open my resume</ButtonLink>
          {github && (
            <ButtonLink href={github.href} quiet>
              Read my code
            </ButtonLink>
          )}
        </div>
      </div>

      <div className="grid-12 mt-14 gap-y-14 sm:mt-20">
        <div className="col-span-12 lg:col-span-6">
          <h3 className="type-title">Certificates</h3>
          <ul className="mt-5">
            {certificates.map((certificate) => (
              <li key={certificate.name} className="proof-row">
                <a href={certificate.file}>
                  <Image
                    src={decodeURIComponent(certificate.file)}
                    alt=""
                    width={112}
                    height={80}
                    sizes="112px"
                  />
                  <span>
                    <span className="block font-semibold">{certificate.name}</span>
                    <span className="text-ink-2">{certificate.by}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <h3 className="type-title">Teams I helped run</h3>
          <div className="sheet mt-6">
            <Image
              src={mediaClub}
              alt="Talha, on the left, receiving a framed certificate at a UET Media Club evening."
              sizes="(min-width: 64rem) 36vw, 92vw"
            />
          </div>
          <ul className="mt-4">
            {roles.map((item) => (
              <li key={item.name} className="border-b border-line py-3.5">
                <span className="block font-semibold">{item.name}</span>
                <span className="text-ink-2">{item.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
