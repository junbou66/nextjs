import Link from "next/link";
import { profile } from "@/data/resume";

const nav = [
  { href: "#about", label: "概要" },
  { href: "#experience", label: "職歴" },
  { href: "#skills", label: "スキル" },
  { href: "#education", label: "学歴" },
  { href: "#contact", label: "連絡" },
];

function NavLinks({ className }: { className?: string }) {
  return (
    <>
      {nav.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={
            className ??
            "text-xs font-medium uppercase tracking-widest text-zinc-500 transition hover:text-accent"
          }
        >
          {item.label}
        </a>
      ))}
    </>
  );
}

export function SiteHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-ink-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-4 py-2 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="#top"
            className="shrink-0 font-display text-sm font-semibold tracking-tight text-white transition hover:text-accent"
          >
            {profile.nameEn}
          </Link>
          <nav className="hidden items-center gap-5 md:flex" aria-label="メイン">
            <NavLinks />
          </nav>
          <a
            href="#contact"
            className="shrink-0 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent transition hover:border-accent hover:bg-accent/20"
          >
            連絡する
          </a>
        </div>
        <nav
          className="mt-2 flex gap-3 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
          aria-label="モバイル"
        >
          <NavLinks className="shrink-0 text-xs font-medium uppercase tracking-widest text-zinc-500 transition active:text-accent" />
        </nav>
      </div>
    </header>
  );
}
