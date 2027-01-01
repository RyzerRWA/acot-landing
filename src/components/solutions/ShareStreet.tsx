"use client";

import Image from "next/image";
import { usePin } from "./usePin";

// A street of ten drawn houses, each a tenth of the commission on a sale: yours are coloured in, ACOT's stay pencil.
// Levels: ACOT-BACKEND commission.pure.ts TIERS, for a sale the broker closes alone. Outside brokers move to a share
// agreed on each deal once CLOSE_WITH_ACOT_FROM is set (closing.pure.ts): rewrite this section on that day.

const LEVELS = [
  { name: "Super Agent", houses: 7, when: "Sales 1 to 3", need: "Where every broker starts." },
  { name: "Premier Agent", houses: 8, when: "Sales 4 and 5", need: "Or once you pass AED 500,000 in commission." },
  { name: "Elite Agent", houses: 9, when: "From sale 6", need: "Or once you pass AED 1,000,000 in commission." },
];
// where the first house starts and how wide each is, in % of the drawing
const edge = (n: number) => 3.125 + n * 9.375;
const Q = "var(--q, 0)";
const size = "(min-width: 1024px) max(104vw, 150vh), 250vw";

export default function ShareStreet() {
  const { ref, step } = usePin(LEVELS.length);
  const { houses, name, when, need } = LEVELS[step];
  return (
    <section ref={ref} className="relative h-[330svh] bg-[linear-gradient(#f3ece2,#f7f3ec)]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-5 px-6 pt-[8svh] sm:px-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-[5vw] lg:px-0 lg:pt-[9svh]">
          <div>
            <h2 className="t-h2 text-ink lg:whitespace-nowrap">Your commission <span className="block text-brown">is a street of ten houses.</span></h2>
            <p className="t-lead mt-3 max-w-lg text-ink/75 lg:mt-4">Coloured houses are yours, and you get more as you close more. ACOT pays within 24 hours of approving the sale, before the developer does.</p>
          </div>
          <div aria-live="polite">
            <p key={houses} className="role-pop text-[clamp(3.5rem,min(11vw,19svh),9.5rem)] font-semibold leading-[0.85] tracking-[-0.06em] tabular-nums text-brown">{houses * 10}%</p>
            <p className="mt-2 text-[17px] font-semibold text-ink lg:mt-3 lg:text-[20px]">of the commission is yours</p>
            <p className="mt-1 text-[15px] font-semibold text-ink lg:text-[17px]">{when} <span className="font-normal text-ink/70">{name}</span></p>
            <p className="mt-1 min-h-[2.6em] max-w-sm text-[14px] lg:max-w-none leading-snug text-ink/75 lg:text-[15px]">{need}</p>
          </div>
        </div>

        <div
          className="absolute bottom-[calc(3svh+3.25rem)] left-0 aspect-[2880/800] w-[var(--w)] transition-transform [--w:min(250vw,115svh)] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] [transform:translateX(var(--pan))] lg:bottom-[calc(1svh+2.5rem)] lg:left-1/2 lg:w-[max(104vw,min(150svh,112vw))] lg:[transform:translateX(-50%)]"
          // on a phone the street moves along to where your houses end
          style={{ "--pan": `max(100vw - var(--w), 50vw - var(--w) * ${edge(houses) / 100})` } as React.CSSProperties}
        >
          <Image src="/solutions/street-plain.webp" alt="" fill sizes={size} />
          <Image src="/solutions/street-yours.webp" alt={`A drawn street of ten houses. ${houses} are coloured in.`} fill sizes={size} className="transition-[clip-path] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ clipPath: `inset(0 ${100 - edge(houses)}% 0 0)` }} />
          <div className="absolute inset-0 will-change-transform" style={{ transform: `translate3d(calc((0.5 - ${Q}) * 9%), 0, 0) scale(1.12)`, transformOrigin: "50% 92%" }}>
            <Image src="/solutions/street-front.webp" alt="" fill sizes={size} />
          </div>
          {/* an architect's measure along the pavement: yours, then ACOT's */}
          {[{ from: 0, to: houses, label: `Yours: ${houses} of 10`, tone: "text-brown" }, { from: houses, to: 10, label: `ACOT: ${10 - houses}`, tone: "text-ink/65" }].map((m) => (
            <p key={m.tone} className={`absolute top-[97%] flex items-center gap-2 whitespace-nowrap text-[13px] font-semibold transition-[left,width] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] lg:text-[15px] ${m.tone}`} style={{ left: `${edge(m.from)}%`, width: `${edge(m.to) - edge(m.from)}%` }}>
              <span className="h-2.5 flex-1 border-b border-l border-current" aria-hidden /><span>{m.label}</span><span className="h-2.5 w-4 lg:w-auto lg:flex-1 border-b border-r border-current" aria-hidden />
            </p>
          ))}
        </div>

        <p className="absolute inset-x-6 bottom-3 z-10 text-[12px] leading-snug text-ink/65 lg:text-center">For new homes from a developer that you sell on your own. A joint sale pays 50%. In an agency, ACOT pays the agency and it pays you.</p>
      </div>
    </section>
  );
}
