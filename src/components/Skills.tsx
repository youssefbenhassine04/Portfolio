import { skillGroups } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-line/60 bg-surface/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Toolkit"
            title="Technologies I've actually used — and where."
            description="Every item below comes from coursework or a project. A tool I've only installed stays marked that way."
          />
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 3) * 70}>
              <div className="h-full bg-ink/80 p-6 transition-colors duration-300 hover:bg-surface">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-medium text-white">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[10px] text-muted/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-accent/70 uppercase">
                  {group.caption}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="text-sm">
                      <span className="text-zinc-200">{item.name}</span>
                      {item.note ? (
                        <span className="text-muted"> — {item.note}</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
