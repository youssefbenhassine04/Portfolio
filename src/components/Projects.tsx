import { exploring, projects } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const statusStyles: Record<string, string> = {
  Active: "border-accent/40 bg-accent/10 text-accent",
  "In progress": "border-amber-300/30 bg-amber-300/10 text-amber-200",
  Completed: "border-line bg-surface-2 text-muted",
};

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Selected work"
            title="Projects, with an honest label on each."
            description="Completed, in progress, or active — you can see which is which. No metrics are claimed until they're measured."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={(index % 2) * 90}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-accent/40 sm:p-7">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-16 size-48 rounded-full bg-accent/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted/60">
                      {project.id}
                    </span>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                      {project.kind}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase ${
                      statusStyles[project.status] ?? statusStyles.Completed
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl leading-snug font-semibold text-white">
                  {project.name}
                </h3>
                <p className="mt-1 text-xs text-muted">{project.statusNote}</p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300/90">
                  {project.summary}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-[13px] leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-px w-3 shrink-0 bg-accent/50" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-line/70 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line/80 bg-ink/60 px-2 py-1 font-mono text-[10px] text-muted"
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
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-accent uppercase transition-opacity hover:opacity-70"
                    >
                      {project.hrefLabel ?? "View"}
                      <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={90}>
            <div className="flex h-full flex-col rounded-xl border border-dashed border-line/90 p-6 sm:p-7">
              <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                Currently exploring
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Ideas I&apos;m reading about and prototyping — not finished
                projects, so they stay out of the list above.
              </p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {exploring.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[13px] text-zinc-300/80"
                  >
                    <span className="size-1 shrink-0 rounded-full bg-accent/60" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line/60 pt-4 font-mono text-[10px] tracking-[0.12em] text-muted/60 uppercase">
                Long-term interests
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
