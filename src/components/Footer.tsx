import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 py-8 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <p className="font-hand text-2xl leading-none text-deep">
          thanks for scrolling — {profile.shortName}
          <span className="ml-1 text-accent">.</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
          <span>
            © 2026 {profile.name} — {profile.location}
          </span>
          <a href="#top" className="transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
