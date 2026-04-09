import { experiences } from "@/data/resume";
import { SectionShell } from "./SectionShell";

export function ExperienceBlock() {
  return (
    <SectionShell id="experience" eyebrow="02 — Experience" title="職歴">
      <ol className="relative space-y-0 border-l border-zinc-800 pl-6 sm:pl-8">
        {experiences.map((job, i) => (
          <li key={i} className="relative pb-8 last:pb-0 sm:pb-9">
            <span
              className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-ink-950 bg-accent shadow-[0_0_12px_rgba(34,211,238,0.6)]"
              aria-hidden
            />
            <time className="font-mono text-xs text-accent">{job.period}</time>
            <h3 className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">{job.company}</h3>
            <p className="mt-0.5 text-xs font-medium text-zinc-400 sm:text-sm">{job.role}</p>
            <p className="mt-2 max-w-2xl text-xs leading-snug text-zinc-500 sm:text-sm sm:leading-relaxed">
              {job.description}
            </p>
            {job.highlights.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {job.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-400"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
