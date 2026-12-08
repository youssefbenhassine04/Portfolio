import { profile } from "@/content/profile";
import Reveal from "./Reveal";

const facts = [
  { label: "based in", value: profile.location },
  { label: "studying", value: "Internet of Things" },
  { label: "at", value: "ISITCom" },
  { label: "focus", value: "AI · embedded · security" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden
        className="backdrop-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden
        className="accent-glow pointer-events-none absolute -top-48 left-1/2 h-[460px] w-[900px] -translate-x-1/2"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pr-4 pl-3 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              Open to 2026/2027 internships
            </div>

            <h1 className="mt-7 text-5xl leading-[0.95] font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
              <span className="block font-mono text-xs font-normal tracking-[0.3em] text-muted uppercase">
                Hello — I&apos;m
              </span>
              <span className="mt-4 block">
                {profile.name}
                <span className="text-accent">.</span>
              </span>
              <span className="text-gradient mt-2 block text-2xl leading-snug font-medium sm:text-3xl md:text-4xl">
                IoT &amp; software engineering student.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-zinc-300/90">
              I like the space where code meets hardware: sensor data,
              machine-learning models, and the networks that carry it all.
              Currently studying IoT at ISITCom in Tunisia.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-ink transition hover:bg-white"
              >
                View projects
                <span className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface/50 px-5 py-3 text-sm text-white/85 transition hover:border-accent/50 hover:text-accent"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              <span>{profile.location}</span>
              <span className="hidden h-3 w-px bg-line sm:block" />
              <span>ISITCom</span>
              <span className="hidden h-3 w-px bg-line sm:block" />
              <span>EN / FR</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent/5 blur-2xl"
              />
              <div className="overflow-hidden rounded-xl border border-line bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur">
                <div className="flex items-center justify-between border-b border-line/80 px-5 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-zinc-600" />
                    <span className="size-2 rounded-full bg-zinc-600" />
                    <span className="size-2 rounded-full bg-accent/70" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                    system.profile
                  </span>
                </div>

                <dl className="px-5 font-mono text-xs">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline gap-4 border-b border-line/50 py-3 last:border-0"
                    >
                      <dt className="w-24 shrink-0 text-[10px] tracking-[0.14em] text-muted/70 uppercase">
                        {fact.label}
                      </dt>
                      <dd className="text-zinc-200">{fact.value}</dd>
                    </div>
                  ))}
                  <div className="flex items-baseline gap-4 py-3">
                    <dt className="w-24 shrink-0 text-[10px] tracking-[0.14em] text-muted/70 uppercase">
                      status
                    </dt>
                    <dd className="flex items-center gap-2 text-accent">
                      <span className="size-1.5 rounded-full bg-accent" />
                      learning, building, shipping
                    </dd>
                  </div>
                </dl>

                <div className="border-t border-line/80 bg-surface-2/60 px-5 py-4">
                  <div className="flex flex-wrap gap-1.5">
                    {profile.focus.slice(0, 4).map((item) => (
                      <span
                        key={item}
                        className="rounded border border-line/80 px-2 py-1 font-mono text-[10px] tracking-wide text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
