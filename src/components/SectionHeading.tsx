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
    <div className="mb-11 sm:mb-14">
      <div className="flex items-center gap-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent/10 font-display text-xs font-semibold text-accent">
          {index}
        </span>
        <span className="label text-muted">{eyebrow}</span>
        <span className="h-px flex-1 bg-linear-to-r from-line to-transparent" />
        <span aria-hidden className="text-lg leading-none text-sun">
          ✳
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display max-w-2xl text-[1.9rem] leading-[1.08] font-semibold text-deep sm:text-4xl md:text-[2.6rem]">
          {title}
        </h2>
        {description ? (
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
        {children}
      </div>
    </div>
  );
}
