import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          © 2026 {profile.name} — {profile.location}
        </p>
        <div className="flex items-center gap-5 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          <span className="text-muted/60">Built with Next.js</span>
          <a href="#top" className="transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
