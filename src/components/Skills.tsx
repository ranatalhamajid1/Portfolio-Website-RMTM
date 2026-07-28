import Reveal from "./Reveal";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-[clamp(56px,8vw,96px)]">
        <Reveal className="mb-16 max-w-[640px]">
          <div className="eyebrow">04 — Skills</div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08]">The toolkit behind the work.</h2>
          <p className="mt-[18px] max-w-[520px] text-[1.02rem] text-white/75">
            Full stack engineering, grounded in secure-by-default practices and AI-assisted workflows.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((cat, ci) => (
            <Reveal key={cat.category} delay={ci * 0.06} className="glass p-8">
              <h3 className="mb-6 flex items-center gap-2.5 text-[1.1rem]">
                <span className="font-display text-[0.7rem] text-white/45">
                  {String(ci + 1).padStart(2, "0")}
                </span>
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((item, ii) => (
                  <span
                    key={item}
                    style={{
                      animation: "floaty 4.5s ease-in-out infinite",
                      animationDelay: `${(ii % 4) * 0.35}s`,
                    }}
                    className="group relative rounded-full border border-white/[0.14] bg-white/[0.02] px-4 py-2 text-[0.82rem] text-white/85 transition-all duration-300 hover:border-brass hover:text-brass hover:shadow-[0_0_20px_rgba(212,175,55,0.25)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
    </section>
  );
}
