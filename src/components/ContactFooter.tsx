import { profile } from "@/data/resume";

const linkClass =
  "text-xs text-zinc-400 transition hover:text-accent underline-offset-4 hover:underline sm:text-sm";

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-white/10 bg-ink-900/50 px-4 py-10 sm:px-6 sm:py-12"
    >
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">05 — Contact</p>
        <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
          つながりましょう
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-snug text-zinc-400">
          案件・採用・技術交流など、お気軽にご連絡ください。通常 2 営業日以内に返信します。
        </p>
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
          <a
            href={`mailto:${profile.email}`}
            className="inline-block max-w-full break-words py-0.5 font-display text-xl font-semibold leading-7 text-white underline-offset-[0.2em] transition hover:text-accent sm:text-2xl sm:leading-9"
          >
            {profile.email}
          </a>
          <div className="flex flex-wrap gap-4">
            <a href={profile.links.github} className={linkClass} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              className={linkClass}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href={profile.links.x} className={linkClass} target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-[11px] text-zinc-600">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </p>
      </div>
    </footer>
  );
}
