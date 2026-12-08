import { skillGroups } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const accents = [
  { bar: "bg-accent", text: "text-accent" },
  { bar: "bg-teal", text: "text-teal" },
  { bar: "bg-sun", text: "text-[#9a6b00]" },
  { bar: "bg-lilac", text: "text-lilac" },
];

export default function Skills() {
  return (
    <section id="skills" className="band scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Toolkit"
            title="Technologies I've actually used — and where."
            description="Every item below comes from coursework or a project. A tool I've only installed stays marked that way."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const accent = accents[index % accents.length];
            return (
              <Reveal key={group.title} delay={(index % 3) * 70}>
                <div className="paper paper-lift h-full overflow-hidden rounded-2xl">
                  <div className={`h-1.5 w-full ${accent.bar}`} />
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-lg font-semibold text-deep">
                      {group.title}
                    </h3>
                    <p className={`label mt-1 ${accent.text}`}>
                      {group.caption}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {group.items.map((item) => (
                        <li key={item.name} className="text-sm leading-snug">
                          <span className="text-deep/85">{item.name}</span>
                          {item.note ? (
                            <span className="text-muted"> — {item.note}</span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
