import { about, focusPoints } from "@/data/resume";
import { SectionShell } from "./SectionShell";

export function AboutBlock() {
  return (
    <SectionShell id="about" eyebrow="01 — About" title="私について">
      <div className="grid gap-5 md:grid-cols-[1fr_260px] md:items-start md:gap-6">
        <p className="text-sm leading-snug text-zinc-400 sm:text-base sm:leading-relaxed">{about}</p>
        <aside className="rounded-xl border border-white/10 bg-ink-800/50 p-4 backdrop-blur-sm">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Focus</p>
          <ul className="mt-2 space-y-2 text-xs text-zinc-300 sm:text-sm">
            {focusPoints.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </SectionShell>
  );
}
