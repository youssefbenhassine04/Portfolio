import { exploring, projects } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const statusStyles: Record<string, string> = {
  Active: "border-teal/30 bg-teal/10 text-teal",
  "In progress": "border-sun/50 bg-sun/15 text-[#8a6100]",
  Completed: "border-line bg-surface-2 text-muted",
};

const stripeColors = ["bg-accent", "bg-teal", "bg-lilac", "bg-sun", "bg-accent"];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Selected work"
            title="Projects, with an honest label on each."
            description="Completed, in progress, or active — you can see which is which. No metrics are claimed until they're measured."
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={(index % 2) * 90}>
              <article className="paper paper-lift group flex h-full flex-col overflow-hidden rounded-2xl">
                <div
                  aria-hidden
                  className={`h-1.5 w-full ${stripeColors[index % stripeColors.length]}`}
                />

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <p className="label text-muted">{project.kind}</p>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] uppercase ${
                        statusStyles[project.status] ?? statusStyles.Completed
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-[1.35rem] leading-snug font-semibold text-deep">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{project.statusNote}</p>

                  <p className="mt-3 text-sm leading-relaxed text-deep/75">
                    {project.summary}
                  </p>

                  <ul className="mt-4 flex-1 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2.5 text-[13px] leading-relaxed text-muted"
                      >
                        <span
                          aria-hidden
                          className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-line"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-line/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface-2/60 px-2 py-1 font-mono text-[10px] text-deep/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] text-accent uppercase transition-opacity hover:opacity-70"
                      >
                        {project.hrefLabel ?? "View"}
                        <span aria-hidden>↗</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={90}>
            <div className="relative flex h-full flex-col rounded-2xl border-2 border-dashed border-line bg-sun/10 p-5 sm:p-6">
              <span
                aria-hidden
                className="absolute -top-3 right-6 rotate-3 rounded-[2px] bg-sun/60 px-2 py-0.5 font-hand text-sm leading-tight text-[#5a4300]"
              >
                ideas, not claims
              </span>
              <p className="font-hand text-2xl text-[#8a6100]">
                currently exploring
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Things I&apos;m reading about and prototyping — not finished
                projects, so they stay out of the list.
              </p>
              <ul className="mt-4 flex-1 space-y-2">
                {exploring.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[13px] text-deep/75"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-sun" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="label mt-5 border-t border-line/80 pt-4 text-muted/80">
                Long-term interests
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
