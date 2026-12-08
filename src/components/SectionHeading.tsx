import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  children,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 sm:mb-16">
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] uppercase">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-accent/40" />
        <span className="text-muted">{eyebrow}</span>
      </div>

      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="max-w-2xl text-3xl leading-[1.1] font-semibold text-white sm:text-4xl md:text-[2.75rem]">
          {title}
        </h2>
        {description ? (
          <p className="max-w-md text-sm leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </div>
  );
}
