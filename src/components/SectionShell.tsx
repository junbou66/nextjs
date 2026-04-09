import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export function SectionShell({ id, eyebrow, title, children }: SectionShellProps) {
  return (
    <section id={id} className="scroll-mt-16 px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 sm:mb-7">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <div className="mt-2 h-px max-w-xs bg-gradient-to-r from-accent to-transparent" />
        </div>
        {children}
      </div>
    </section>
  );
}
