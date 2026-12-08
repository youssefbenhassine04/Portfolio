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

const confetti = [
  "bg-accent",
  "bg-teal",
  "bg-sun",
  "bg-lilac",
  "bg-accent",
  "bg-teal",
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-[0_16px_40px_-32px_rgba(90,55,20,0.5)] sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -left-16 size-64 rounded-full bg-sun/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 bottom-0 size-64 rounded-full bg-teal/15 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute top-6 right-8 flex gap-1.5"
            >
              {confetti.map((color, index) => (
                <span
                  key={index}
                  className={`size-1.5 rounded-full ${color} opacity-70`}
                />
              ))}
            </div>

            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
              <div>
                <p className="font-hand text-2xl text-accent">
                  one more thing
                </p>

                <h2 className="font-display mt-2 max-w-lg text-[1.9rem] leading-[1.1] font-semibold text-deep sm:text-4xl">
                  Let&apos;s build something that connects.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  {profile.availability}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  {profile.email ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_0_var(--color-accent-dim)] transition-transform duration-200 hover:translate-y-[2px] hover:shadow-[0_2px_0_var(--color-accent-dim)]"
                    >
                      Email me <span aria-hidden>→</span>
                    </a>
                  ) : null}
                  {profile.github ? (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 ${
                        profile.email
                          ? "border border-line bg-surface text-deep shadow-[0_3px_0_var(--color-line)]"
                          : "bg-accent text-white shadow-[0_4px_0_var(--color-accent-dim)]"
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
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-deep shadow-[0_3px_0_var(--color-line)] transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      LinkedIn <span aria-hidden>↗</span>
                    </a>
                  ) : null}
                </div>

                <ul className="mt-8 space-y-2 border-t border-line/80 pt-5">
                  {channels.map((channel) => (
                    <li
                      key={channel.label}
                      className="flex flex-wrap items-baseline gap-x-4 text-[13px]"
                    >
                      <span className="label w-16 shrink-0 text-muted/80">
                        {channel.label}
                      </span>
                      <a
                        href={channel.href}
                        target={
                          channel.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noreferrer"
                        className="text-deep/80 underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {channel.value}
                      </a>
                    </li>
                  ))}
                  <li className="flex flex-wrap items-baseline gap-x-4 text-[13px]">
                    <span className="label w-16 shrink-0 text-muted/80">
                      Base
                    </span>
                    <span className="text-deep/80">{profile.location}</span>
                  </li>
                </ul>
              </div>

              <div className="lg:pl-6">
                <p className="label text-teal">Open to</p>
                <ul className="mt-4">
                  {openTo.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-b border-line/70 py-2.5 text-sm text-deep/80 last:border-0"
                    >
                      <span
                        className={`size-1.5 shrink-0 rounded-full ${
                          confetti[index % confetti.length]
                        }`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted">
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
