import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import Reveal from "./Reveal";

const stickers = [
  { dot: "bg-sun", text: "based in Tunisia" },
  { dot: "bg-teal", text: "ISITCom · IoT" },
  { dot: "bg-lilac", text: "AI · embedded · security" },
  { dot: "bg-accent", text: "open to 2026/2027 internships" },
];

const [firstName, ...surnameParts] = profile.name.split(" ");
const surname = surnameParts.join(" ");

function letters(word: string, offset: number) {
  return [...word].map((char, index) => (
    <span
      key={`${char}-${index}`}
      className="hero-letter"
      style={{ "--i": offset + index } as CSSProperties}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden pt-24 pb-14 sm:pt-28"
    >
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]"
      />
      <div
        aria-hidden
        className="float-slow pointer-events-none absolute -top-24 left-[6%] size-64 rounded-full bg-sun/25 blur-3xl sm:size-80"
      />
      <div
        aria-hidden
        className="float-slow pointer-events-none absolute top-16 right-[4%] size-56 rounded-full bg-teal/20 blur-3xl sm:size-72"
        style={{ animationDelay: "-3s" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-[38rem] -translate-x-1/2 rounded-full bg-lilac/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="inline-flex -rotate-1 items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-teal uppercase">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-teal" />
            </span>
            Open to internships
          </span>
        </Reveal>

        <Reveal delay={60}>
          <p className="font-hand mt-8 text-3xl text-accent">hello, I&apos;m</p>

          <h1 className="font-display mt-1 text-[clamp(3rem,11vw,6.75rem)] leading-[0.92] font-semibold tracking-[-0.035em] text-deep">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden className="block">
              {letters(firstName, 0)}
            </span>
            <span
              aria-hidden
              className="relative inline-block text-accent"
            >
              {letters(surname, firstName.length)}
              <svg
                viewBox="0 0 340 26"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-3 w-full text-sun sm:-bottom-2 sm:h-4"
                fill="none"
              >
                <path
                  className="flourish-path"
                  pathLength={1}
                  d="M6 16c54-9 106 5 160-2s104-6 158 1"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  className="flourish-path"
                  pathLength={1}
                  d="M310 12c14 4 20 10 11 15"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  className="flourish-spark"
                  d="M332 -2l2.6 6.2 6.4 2.6-6.4 2.6L332 15.6l-2.6-6.2L323 6.8l6.4-2.6z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </h1>
        </Reveal>

        <Reveal delay={260}>
          <p className="font-display mx-auto mt-9 max-w-xl text-xl leading-snug text-deep/85 sm:text-2xl">
            IoT &amp; software engineering student at{" "}
            <span className="marker font-semibold">ISITCom</span>, Tunisia.
          </p>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.8] text-muted">
            I like the space where code meets hardware: sensor data, small
            machine-learning models, and the networks that carry it all. Most of
            what I know comes from coursework and from projects I break and
            rebuild.
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_0_var(--color-accent-dim)] transition-transform duration-200 hover:translate-y-[2px] hover:shadow-[0_2px_0_var(--color-accent-dim)]"
            >
              See my projects
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium text-deep shadow-[0_4px_0_var(--color-line)] transition-transform duration-200 hover:translate-y-[2px] hover:shadow-[0_2px_0_var(--color-line)]"
            >
              Say hello
            </a>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-3">
            {stickers.map((sticker, index) => (
              <li
                key={sticker.text}
                className={`paper flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-deep/80 ${
                  index % 2 === 0 ? "-rotate-1" : "rotate-1"
                }`}
              >
                <span className={`size-2 rounded-full ${sticker.dot}`} />
                {sticker.text}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
