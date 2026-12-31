import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/site";

const links = [
  { label: "Why ACOT", href: "#why" },
  { label: "Explore features", href: "#research" },
  { label: "For Partners", href: "#roles" },
  { label: "For Agencies", href: "#roles" },
];

const delay = (s: number) => ({ animationDelay: `${s}s` });

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 px-5 pt-5 sm:px-10 lg:px-16">
      <input type="checkbox" id="menu" className="peer sr-only" />
      <nav className="relative flex h-11 items-center justify-between">
        <a href="#" aria-label="ACOT home" className="e-settle-down flex items-center gap-3" style={delay(0.06)}>
          <Image src="/acot-logo.png" alt="" width={28} height={24} priority />
          <span className="text-[22px] font-bold tracking-[-0.02em] text-ink">ACOT</span>
          <span className="hidden h-6 w-px bg-ink/15 sm:block" />
          <span className="hidden text-[9px] leading-[1.15] font-medium tracking-[0.14em] text-ink/55 sm:block">
            PROPERTY
            <br />
            INTELLIGENCE
          </span>
        </a>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 gap-8 md:flex">
          {links.map((l, i) => (
            <li key={l.label} className="e-settle-down" style={delay(0.16 + i * 0.05)}>
              <a href={l.href} className="text-sm text-ink/80 transition-opacity hover:opacity-70">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="e-settle-down hidden items-center gap-6 md:flex" style={delay(0.34)}>
          <a href={`${APP_URL}/login`} className="text-sm text-ink/80 transition-opacity hover:opacity-70">
            Sign in
          </a>
          <a
            href={`${APP_URL}/signup`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brown px-5 text-sm font-medium text-white shadow-[0_4px_14px_rgba(139,95,73,0.28)] transition hover:bg-brown-dark"
          >
            Join ACOT <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <label
          htmlFor="menu"
          aria-label="Open menu"
          className="grid h-[38px] w-[38px] cursor-pointer place-items-center rounded-[11px] border border-ink/10 bg-white/60 backdrop-blur md:hidden"
        >
          <span className="flex w-[17px] flex-col gap-[5px]">
            <span className="h-[1.5px] bg-ink" />
            <span className="h-[1.5px] bg-ink" />
          </span>
        </label>
      </nav>

      <div className="sheet md:hidden">
        <div className="overflow-hidden">
          <div className="mt-3 flex flex-col gap-1 rounded-2xl border border-ink/10 bg-white/85 p-3 backdrop-blur-xl">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="rounded-lg px-3 py-2 text-[15px] text-ink/85">
                {l.label}
              </a>
            ))}
            <a href={`${APP_URL}/login`} className="rounded-lg px-3 py-2 text-[15px] text-ink/85">
              Sign in
            </a>
            <a
              href={`${APP_URL}/signup`}
              className="mt-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-[11px] bg-brown text-[15px] font-medium text-white"
            >
              Join ACOT <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
