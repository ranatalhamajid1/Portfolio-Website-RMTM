import Reveal from "./Reveal";
import { leadership } from "@/lib/data";

export default function Leadership() {
  const [featured, ...rest] = leadership;

  return (
    <section id="leadership" className="py-[clamp(56px,8vw,96px)]">
      <Reveal className="mb-12 max-w-[640px]">
        <div className="eyebrow">Beyond the Code</div>
        <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.1]">
          Leadership &amp; Campus Involvement
        </h2>
        <p className="mt-3 text-[0.92rem] text-white/55">
          Alongside development and cybersecurity, I actively contribute to university communities through leadership,
          media production, teamwork and student initiatives.
        </p>
      </Reveal>

      {/* Featured — UMC with photo */}
      {featured && (
        <Reveal className="mb-6">
          <div className="glass overflow-hidden rounded-[20px]">
            <div className="flex flex-col sm:flex-row">
              {featured.image && (
                <div className="relative h-52 w-full flex-shrink-0 overflow-hidden sm:h-auto sm:w-[280px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.image}
                    alt={featured.org}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-sapphire-deep/60 sm:block hidden" />
                </div>
              )}
              <div className="flex flex-col justify-center gap-4 p-7">
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.15em] text-brass">
                  {featured.role}
                </span>
                <h3 className="text-[1.2rem] leading-snug">{featured.org}</h3>
                <p className="max-w-[520px] text-[0.9rem] font-light leading-relaxed text-white/65">
                  {featured.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {featured.tags.map((t) => (
                    <span key={t} className="tag text-[0.72rem]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      {/* Rest — grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {rest.map((item, i) => (
          <Reveal key={item.org} delay={i * 0.06} className="glass p-6 text-left">
            <span className="mb-3 block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-brass">
              {item.role}
            </span>
            <h4 className="mb-2 text-[1rem] leading-snug">{item.org}</h4>
            <p className="mb-4 text-[0.84rem] font-light leading-relaxed text-white/60">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((t) => (
                <span key={t} className="tag text-[0.66rem]">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
