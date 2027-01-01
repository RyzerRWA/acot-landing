import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_URL, SIGNUP_URL } from "@/lib/site";

const links = [
  { label: "Our data", href: "/#why" },
  { label: "See example answers", href: "/#research" },
  { label: "For brokers and agencies", href: "/#roles" },
];

const delay = (s: number) => ({ animationDelay: `${s}s` });

/** `light`: for pages that open on a dark film. */
export default function Navbar({ light }: { light?: boolean }) {
  // Next keeps the previous page mounted but hidden, so a fixed id would toggle that page's menu.
  const menuId = useId();
  return (
    <header className="absolute inset-x-0 top-0 z-20 px-5 pt-5 sm:px-10 lg:px-16">
      <input type="checkbox" id={menuId} aria-label="Menu" className="menu-toggle peer sr-only" />
      <nav className="relative flex h-11 items-center justify-between">
        <Link href="/" aria-label="ACOT home" className="e-settle-down flex items-center gap-3" style={delay(0.06)}>
          <Image src="/acot-logo.png" alt="" width={28} height={24} priority />
          <span className={`text-[22px] font-bold tracking-[-0.02em] ${light ? "text-white" : "text-ink"}`}>ACOT</span>
          <span className={`hidden h-6 w-px sm:block lg:max-xl:hidden ${light ? "bg-white/30" : "bg-ink/15"}`} />
          <span className={`hidden text-[9px] leading-[1.15] font-medium tracking-[0.14em] sm:block lg:max-xl:hidden ${light ? "text-white/75" : "text-ink/55"}`}>
            PROPERTY
            <br />
            INTELLIGENCE
          </span>
        </Link>

        <ul className="hidden gap-8 lg:flex xl:absolute xl:left-1/2 xl:-translate-x-1/2">
          {links.map((l, i) => (
            <li key={l.label} className="e-settle-down" style={delay(0.16 + i * 0.05)}>
              <Link href={l.href} className={`text-sm transition-opacity hover:opacity-70 ${light ? "text-white" : "text-ink/80"}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="e-settle-down hidden items-center gap-6 lg:flex" style={delay(0.34)}>
          <a href={`${APP_URL}/login`} className={`text-sm transition-opacity hover:opacity-70 ${light ? "text-white" : "text-ink/80"}`}>
            Sign in
          </a>
          <a
            href={SIGNUP_URL}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brown px-5 text-sm font-medium text-white shadow-[0_4px_14px_rgba(139,95,73,0.28)] transition hover:bg-brown-dark"
          >
            Create free account <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <label
          htmlFor={menuId}
          aria-label="Open menu"
          className="grid h-[38px] w-[38px] cursor-pointer place-items-center rounded-[11px] border border-ink/10 bg-white/60 backdrop-blur lg:hidden"
        >
          <span className="flex w-[17px] flex-col gap-[5px]">
            <span className="h-[1.5px] bg-ink" />
            <span className="h-[1.5px] bg-ink" />
          </span>
        </label>
      </nav>

      <div className="sheet lg:hidden">
        <div className="overflow-hidden">
          <div className="mt-3 flex flex-col gap-1 rounded-2xl border border-ink/10 bg-white/85 p-3 backdrop-blur-xl">
            {links.map((l) => (
              <Link key={l.label} href={l.href} className="rounded-lg px-3 py-2 text-[15px] text-ink/85">
                {l.label}
              </Link>
            ))}
            <a href={`${APP_URL}/login`} className="rounded-lg px-3 py-2 text-[15px] text-ink/85">
              Sign in
            </a>
            <a
              href={SIGNUP_URL}
              className="mt-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-[11px] bg-brown text-[15px] font-medium text-white"
            >
              Create free account <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
