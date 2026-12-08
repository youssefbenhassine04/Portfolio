import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="A student of connected systems — software and the physical world."
            description="No inflated titles here: I'm early in my career, learning by building and testing rather than collecting buzzwords."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="space-y-5 text-[15px] leading-[1.85] text-zinc-300/90">
              <p>{profile.summaryLong}</p>
              <p>
                Most of what I know comes from coursework at ISITCom and from
                side projects I break and rebuild: a predictive-maintenance
                model on industrial sensor data, a socket-based authentication
                simulation, and a document assistant built with Next.js.
              </p>
              <p className="text-muted">
                What I want next is the engineering behind the job description,
                not just the title — embedded systems, TinyML, and securing the
                devices that collect the data.
              </p>

              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-muted/70 uppercase">
                    Languages
                  </p>
                  <p className="mt-2 text-sm text-white/90">
                    {profile.languages.join(" · ")}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-muted/70 uppercase">
                    Currently
                  </p>
                  <p className="mt-2 text-sm text-white/90">
                    TinyML &amp; embedded ML
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-xl border border-line bg-surface/60 p-6 sm:p-7">
              <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                Where I&apos;m heading
              </p>
              <ul className="mt-5">
                {profile.focus.map((item, index) => (
                  <li
                    key={item}
                    className="group flex items-center gap-4 border-b border-line/60 py-3 last:border-0"
                  >
                    <span className="font-mono text-[10px] text-muted/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-zinc-200 transition-colors group-hover:text-accent">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line/60 pt-4 text-xs leading-relaxed text-muted">
                Long term: a master&apos;s in AI and robotics, and work that
                puts intelligence close to the device.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
