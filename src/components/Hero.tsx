import { profile } from "@/data/resume";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center px-4 pb-14 pt-28 sm:px-6 md:pt-24 md:pb-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[length:48px_48px] [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />

      <div className="relative mx-auto w-full max-w-5xl">
        <p
          className="mb-2 font-mono text-[11px] text-accent opacity-0 [animation-delay:0.1s] animate-fade-up"
          style={{ animationFillMode: "forwards" }}
        >
          {profile.location} — Available for opportunities
        </p>
        <h1
          className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white opacity-0 sm:text-5xl md:text-6xl animate-fade-up [animation-delay:0.15s]"
          style={{ animationFillMode: "forwards" }}
        >
          <span className="text-balance">{profile.name}</span>
          <span className="mt-1 block text-lg font-semibold text-zinc-400 sm:text-2xl md:text-3xl">
            {profile.title}
          </span>
        </h1>
        <p
          className="mt-4 max-w-2xl text-sm leading-snug text-zinc-400 opacity-0 sm:text-base animate-fade-up [animation-delay:0.25s]"
          style={{ animationFillMode: "forwards" }}
        >
          {profile.tagline}
        </p>
        <div
          className="mt-6 flex flex-wrap items-center gap-2.5 opacity-0 animate-fade-up [animation-delay:0.35s]"
          style={{ animationFillMode: "forwards" }}
        >
          <a
            href="#experience"
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-ink-950 shadow-[0_0_24px_-4px_rgba(34,211,238,0.45)] transition hover:bg-accent-glow hover:shadow-[0_0_32px_-4px_rgba(103,232,249,0.5)] sm:text-sm"
          >
            職歴を見る
            <span aria-hidden>→</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-white sm:text-sm"
          >
            メールを送る
          </a>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block animate-float"
        aria-hidden
      >
        <div className="h-12 w-6 rounded-full border-2 border-zinc-600 p-1">
          <div className="mx-auto mt-1 h-2 w-1 animate-pulse rounded-full bg-accent" />
        </div>
      </div>
    </section>
  );
}
