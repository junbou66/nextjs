import { skills } from "@/data/resume";
import { SectionShell } from "./SectionShell";

const groups = [
  { key: "languages" as const, label: "Languages" },
  { key: "frontend" as const, label: "Frontend" },
  { key: "backend" as const, label: "Backend" },
  { key: "devops" as const, label: "DevOps & Cloud" },
];

export function SkillsBlock() {
  return (
    <SectionShell id="skills" eyebrow="03 — Skills" title="スキル">
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {groups.map(({ key, label }) => (
          <div
            key={key}
            className="group rounded-xl border border-white/10 bg-gradient-to-br from-ink-800/80 to-ink-900/40 p-4 transition hover:border-accent/30"
          >
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 group-hover:text-accent">
              {label}
            </h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {skills[key].map((item) => (
                <li
                  key={item}
                  className="rounded-md bg-accent-muted px-2 py-1 text-xs font-medium text-zinc-200 sm:text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
