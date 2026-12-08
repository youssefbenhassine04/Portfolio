import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const rows = [
  { label: "Institution", value: "ISITCom" },
  {
    label: "Full name",
    value:
      "Institut Supérieur d'Informatique et des Technologies de Communication",
  },
  { label: "Program", value: profile.degree || "Internet of Things (IoT)" },
  { label: "Field", value: "Information Technology" },
  { label: "Year", value: profile.year },
  { label: "Graduating", value: profile.graduation },
].filter((row) => Boolean(row.value));

const principles = [
  {
    title: "Learn by building",
    body: "I'd rather implement something and watch it fail than read a finished solution I can't explain.",
  },
  {
    title: "Understand the why",
    body: "A technical decision should come with a reason, not just a set of steps to copy.",
  },
  {
    title: "Explain it back",
    body: "If I can't walk a professor or a teammate through the code, it isn't finished.",
  },
  {
    title: "Both sides of IoT",
    body: "The interesting part is how software touches sensors, devices, and networks.",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-t border-line/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Education"
            title="Where the foundations come from."
            description="Coursework in programming, networks, databases, and IoT — paired with projects that force the theory to work."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-xl border border-line bg-surface/60 p-7">
              <div
                aria-hidden
                className="absolute -top-20 -right-20 size-52 rounded-full bg-accent/5 blur-3xl"
              />
              <div className="relative">
                <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                  Undergraduate · Tunisia
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  ISITCom
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  Institut Supérieur d&apos;Informatique et des Technologies de
                  Communication — Internet of Things track.
                </p>

                <dl className="mt-7 space-y-3 border-t border-line/70 pt-6">
                  {rows.slice(1).map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
                    >
                      <dt className="w-24 shrink-0 font-mono text-[10px] tracking-[0.14em] text-muted/70 uppercase">
                        {row.label}
                      </dt>
                      <dd className="max-w-[26rem] text-sm text-zinc-200">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 flex flex-wrap gap-1.5 border-t border-line/70 pt-5">
                  {["Programming", "Networks", "Databases", "Electronics", "IoT"].map(
                    (course) => (
                      <span
                        key={course}
                        className="rounded border border-line/80 px-2 py-1 font-mono text-[10px] text-muted"
                      >
                        {course}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-xl border border-line bg-ink/40 p-7">
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
                How I work
              </p>
              <ul className="mt-5 divide-y divide-line/60">
                {principles.map((item) => (
                  <li key={item.title} className="py-4 first:pt-0 last:pb-0">
                    <h4 className="text-sm font-medium text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
