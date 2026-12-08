import { profile } from "@/content/profile";
import Reveal from "./Reveal";

const channels = [
  profile.email
    ? { label: "Email", value: profile.email, href: `mailto:${profile.email}` }
    : null,
  profile.github
    ? {
        label: "GitHub",
        value: profile.github.replace(/^https?:\/\/(www\.)?/, ""),
        href: profile.github,
      }
    : null,
  profile.linkedin
    ? {
        label: "LinkedIn",
        value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
        href: profile.linkedin,
      }
    : null,
].filter((channel): channel is { label: string; value: string; href: string } =>
  Boolean(channel),
);

const openTo = [
  "Internship / PFE — 2026/2027",
  "IoT & embedded development",
  "Sensor integration & data acquisition",
  "Edge AI / TinyML",
  "Connected-device security",
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface/70 p-7 sm:p-10 lg:p-12">
            <div
              aria-hidden
              className="accent-glow pointer-events-none absolute -top-40 -right-24 h-[420px] w-[620px]"
            />

            <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div>
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] uppercase">
                  <span className="text-accent">05</span>
                  <span className="h-px w-8 bg-accent/40" />
                  <span className="text-muted">Contact</span>
                </div>

                <h2 className="mt-6 max-w-lg text-3xl leading-[1.1] font-semibold text-white sm:text-4xl">
                  Let&apos;s build something that connects.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300/90">
                  {profile.availability}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {profile.email ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-ink transition hover:bg-white"
                    >
                      Email me <span aria-hidden>→</span>
                    </a>
                  ) : null}
                  {profile.github ? (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm transition ${
                        profile.email
                          ? "border border-line bg-ink/40 text-white/85 hover:border-accent/50 hover:text-accent"
                          : "bg-accent font-medium text-ink hover:bg-white"
                      }`}
                    >
                      GitHub <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                  {profile.linkedin ? (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-line bg-ink/40 px-5 py-3 text-sm text-white/85 transition hover:border-accent/50 hover:text-accent"
                    >
                      LinkedIn <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                </div>

                <ul className="mt-9 space-y-2 border-t border-line/70 pt-6">
                  {channels.map((channel) => (
                    <li
                      key={channel.label}
                      className="flex flex-wrap items-baseline gap-x-4 font-mono text-[11px]"
                    >
                      <span className="w-16 shrink-0 tracking-[0.14em] text-muted/60 uppercase">
                        {channel.label}
                      </span>
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-zinc-300 transition-colors hover:text-accent"
                      >
                        {channel.value}
                      </a>
                    </li>
                  ))}
                  <li className="flex flex-wrap items-baseline gap-x-4 font-mono text-[11px]">
                    <span className="w-16 shrink-0 tracking-[0.14em] text-muted/60 uppercase">
                      Base
                    </span>
                    <span className="text-zinc-300">{profile.location}</span>
                  </li>
                </ul>
              </div>

              <div className="lg:pl-10">
                <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                  Open to
                </p>
                <ul className="mt-5">
                  {openTo.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border-b border-line/60 py-3 text-sm text-zinc-200 last:border-0"
                    >
                      <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs leading-relaxed text-muted">
                  Based in Tunisia, comfortable working in English and French,
                  and open to remote or on-site opportunities abroad.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
