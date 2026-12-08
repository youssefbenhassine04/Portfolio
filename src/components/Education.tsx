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

const dotColors = ["bg-accent", "bg-teal", "bg-sun", "bg-lilac"];

export default function Education() {
  return (
    <section
      id="education"
      className="band scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Education"
            title="Where the foundations come from."
            description="Coursework in programming, networks, databases, and IoT — paired with projects that force the theory to work."
          />
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="paper relative h-full overflow-hidden rounded-2xl p-6 sm:p-7">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-sun/20 blur-2xl"
              />
              <div className="relative">
                <p className="label text-teal">Undergraduate · Tunisia</p>
                <h3 className="font-display mt-3 text-2xl font-semibold text-deep">
                  ISITCom
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  Institut Supérieur d&apos;Informatique et des Technologies de
                  Communication — Internet of Things track.
                </p>

                <dl className="mt-6 space-y-2.5 border-t border-line/80 pt-5">
                  {rows.slice(1).map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
                    >
                      <dt className="label w-24 shrink-0 text-muted/80">
                        {row.label}
                      </dt>
                      <dd className="max-w-[26rem] text-sm text-deep/85">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line/80 pt-4">
                  {[
                    "Programming",
                    "Networks",
                    "Databases",
                    "Electronics",
                    "IoT",
                  ].map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-line bg-surface-2/60 px-2 py-1 text-[11px] font-medium text-deep/70"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl border border-line/80 bg-surface/60 p-6 sm:p-7">
              <p className="font-hand text-2xl text-accent">how I work</p>
              <ul className="mt-3 divide-y divide-line/70">
                {principles.map((item, index) => (
                  <li
                    key={item.title}
                    className="flex gap-3 py-3.5 first:pt-2 last:pb-0"
                  >
                    <span
                      className={`mt-1.5 size-2 shrink-0 rounded-full ${dotColors[index % dotColors.length]}`}
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-deep">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        {item.body}
                      </p>
                    </div>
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
