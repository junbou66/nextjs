import { certifications, education } from "@/data/resume";
import { SectionShell } from "./SectionShell";

export function EducationBlock() {
  return (
    <SectionShell id="education" eyebrow="04 — Education" title="学歴・資格">
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <div>
          <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Education
          </h3>
          <ul className="mt-3 space-y-3 sm:mt-4 sm:space-y-4">
            {education.map((e, i) => (
              <li
                key={i}
                className="border-b border-white/5 pb-3 last:border-0 last:pb-0 sm:pb-4"
              >
                <time className="font-mono text-xs text-accent">{e.period}</time>
                <p className="mt-2 font-medium text-white">{e.school}</p>
                <p className="mt-1 text-sm text-zinc-500">{e.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Certifications
          </h3>
          {certifications.length > 0 ? (
            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
              {certifications.map((c, i) => (
                <li
                  key={i}
                  className="flex items-baseline justify-between gap-3 rounded-lg border border-white/10 bg-ink-800/40 px-3 py-2"
                >
                  <span className="text-sm text-zinc-300">{c.name}</span>
                  <span className="shrink-0 font-mono text-xs text-zinc-500">{c.year}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs leading-snug text-zinc-500 sm:mt-4 sm:text-sm">
              年表に資格の記載がなかったため空欄です。`resume.ts` の certifications に追記できます。
            </p>
          )}
        </div>
      </div>
    </SectionShell>
  );
}
