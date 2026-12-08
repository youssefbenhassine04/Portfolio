import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const dotColors = ["bg-accent", "bg-teal", "bg-sun", "bg-lilac"];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="A student of connected systems — software and the physical world."
            description="No inflated titles here: I'm early in my career, learning by building and testing rather than collecting buzzwords."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <Reveal>
            <div className="space-y-4 text-[15px] leading-[1.85] text-deep/80">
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

              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6">
                <div>
                  <p className="label text-muted/80">Languages</p>
                  <p className="mt-2 text-sm font-medium text-deep">
                    {profile.languages.join(" · ")}
                  </p>
                </div>
                <div>
                  <p className="label text-muted/80">Currently</p>
                  <p className="mt-2 text-sm font-medium text-deep">
                    TinyML &amp; embedded ML
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="paper paper-lift relative rounded-2xl p-6 sm:p-7">
              <span
                aria-hidden
                className="absolute -top-2.5 left-6 h-5 w-16 -rotate-3 rounded-[2px] bg-sun/40"
              />
              <p className="font-hand text-2xl text-teal">
                where I&apos;m heading
              </p>
              <ul className="mt-3">
                {profile.focus.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-line/70 py-2.5 last:border-0"
                  >
                    <span
                      className={`size-2 shrink-0 rounded-full ${dotColors[index % dotColors.length]}`}
                    />
                    <span className="text-sm text-deep/85">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-line/70 pt-4 text-xs leading-relaxed text-muted">
                Long term: a master&apos;s in AI and robotics, and work that puts
                intelligence close to the device.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
