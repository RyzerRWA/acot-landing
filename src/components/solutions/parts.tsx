import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InView from "./InView";

// Pieces the role pages share. Everything that makes a page its own lives with that page.

export const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
export const delay = (s: number) => ({ animationDelay: `${s}s` });

/** The landing page's glass panel (ResearchConsole). */
export const glass =
  "overflow-hidden rounded-[28px] border border-white/80 bg-white/65 shadow-[0_40px_90px_-40px_rgba(111,75,57,0.45)] backdrop-blur-xl";

const solidButton =
  "group inline-flex items-center justify-center gap-3 sm:whitespace-nowrap rounded-full bg-brown py-3.5 pl-7 pr-6 text-[15px] font-medium text-cream transition-colors hover:bg-brown-dark";
export const quietButton =
  "inline-flex items-center justify-center sm:whitespace-nowrap rounded-full border border-brown/15 bg-white/70 px-7 py-3.5 text-[15px] font-medium text-ink backdrop-blur transition-colors hover:bg-white";

export function Cta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    // questions for AskACOT open beside this page
    <a href={href} target={href.includes("/property-intelligence") ? "_blank" : undefined} className={solidButton}>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </a>
  );
}

/** Hero headline: first line, then the bronze (or, on a dark film, sand) line. `small` leaves room for a large piece beside it. */
export function HeroTitle({ lines, light, small }: { lines: [string, string]; light?: boolean; small?: boolean }) {
  return (
    <h1 className={`e-focus text-balance ${small ? "text-[clamp(2.5rem,4.2vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]" : "t-display"} ${light ? "text-white [text-shadow:0_2px_30px_rgba(40,25,15,0.4)]" : "text-ink"}`} style={delay(0.2)}>
      {lines[0]} <span className={`block ${light ? "text-[#f6d9bd]" : "text-brown"}`}>{lines[1]}</span>
    </h1>
  );
}

/** Section headline with the same two lines, rising when its InView section arrives. */
export function Title({ lines }: { lines: [string, string] }) {
  return (
    <h2 className="t-h2 text-ink">
      <span className="c-rise"><span>{lines[0]}</span></span>{" "}
      <span className="c-rise" style={d(0.12)}><span className="text-brown">{lines[1]}</span></span>
    </h2>
  );
}

/** A window on the Scene timeline: starts at `s`, lasts `len` (globals.css .scrub). */
export const w = (s: number, len: number, extra?: React.CSSProperties) => ({ "--s": s, "--d": len, ...extra }) as React.CSSProperties;

/** Headline and text that arrive inside a pinned film. */
export function FilmCopy({ at, lines, light, className = "", children }: { at: number; lines: [string, string]; light?: boolean; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`absolute z-10 ${className}`}>
      <h2 className={`t-h2 ${light ? "text-white [text-shadow:0_2px_24px_rgba(40,25,15,0.35)]" : "text-ink"}`}>
        {lines.map((line, i) => (
          <span key={line} className="scrub scrub-line pb-[0.16em] -mb-[0.1em]" style={w(at + i * 0.05, 0.12)}>
            <span className={i ? (light ? "text-[#f6d9bd]" : "text-brown") : ""}>{line}</span>
          </span>
        ))}
      </h2>
      {children && <p className={`scrub scrub-fade t-lead mt-4 max-w-sm md:mt-5 ${light ? "text-white/85" : "text-ink/70"}`} style={w(at + 0.1, 0.12)}>{children}</p>}
    </div>
  );
}

const ROLES = [
  ["Investors", "/solutions/investors"],
  ["Brokers", "/solutions/brokers"],
  ["Agencies", "/solutions/agencies"],
] as const;

/** The landing page's skyline close, with the way across to the other roles. */
export function Closing({ role, lines, body, children }: { role: (typeof ROLES)[number][0]; lines: [string, string]; body: string; children: React.ReactNode }) {
  return (
    <InView className="px-3 pb-10 pt-4 md:px-5 md:pb-14">
      <div className="relative mx-auto max-w-[1840px] overflow-hidden rounded-[28px] bg-[#f7f2eb] md:rounded-[36px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <video
            src="/roles/skyline.mp4"
            poster="/roles/skyline.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute bottom-0 left-1/2 w-[190%] max-w-none -translate-x-1/2 sm:w-[130%] md:inset-0 md:left-0 md:h-full md:w-full md:translate-x-0 md:object-cover md:object-bottom"
          />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,#f7f2eb,transparent)] md:hidden" />
        </div>
        <div className="relative mx-auto max-w-4xl px-5 pb-[clamp(240px,34vw,560px)] pt-16 text-center md:px-10 md:pt-24">
          <Title lines={lines} />
          <p className="c-fade t-lead mx-auto mt-5 max-w-xl text-ink/65" style={d(0.3)}>{body}</p>
          <div className="c-fade mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row" style={d(0.4)}>{children}</div>
          <p className="c-fade mt-8 text-[14px] text-ink/65" style={d(0.5)}>
            ACOT is also for{" "}
            {ROLES.filter(([r]) => r !== role).map(([r, href], i) => (
              <span key={r}>
                {i > 0 && " and "}
                <Link href={href} className="font-medium text-brown underline decoration-brown/30 underline-offset-4 hover:decoration-brown">{r.toLowerCase()}</Link>
              </span>
            ))}
            .
          </p>
        </div>
      </div>
    </InView>
  );
}
