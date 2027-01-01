"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { YIELDS } from "@/components/sections/ResearchConsole";
import { PhoneFirst } from "@/components/LoopVideo";
import AskForm from "@/components/sections/AskForm";
import { delay, glass } from "./parts";

// A tower that draws itself in pencil, like FindProperty on the landing page. Its full height is the rent of the
// best-earning area; the blue stops at the rent of the area you pick. Modelled and rendered for this page.
// Every figure is a published gross yield (Property Monitor, Aug 2026, as on the landing page) times one price.

const PRICE = 1_000_000;
const AVERAGE = 6.66; // Dubai apartments, same source
const TOP = YIELDS[0][1];
const aed = (pct: number) => `AED ${Math.round((PRICE * pct) / 100).toLocaleString("en")}`;
// where the highest and lowest floors sit in the drawing, in % from its top
const ROOF = 13.3;
const BASE = 89.2;
const y = (pct: number) => BASE - ((BASE - ROOF) * pct) / TOP;

export default function YieldTower() {
  const [at, setAt] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const [name, g] = YIELDS[at];
  const gap = Math.round((PRICE * (g - AVERAGE)) / 100);

  useEffect(() => {
    const v = video.current!;
    const done = () => setDrawn(true);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) v.currentTime = 99;
    else v.play().catch(done);
    v.addEventListener("ended", done);
    // the colour never waits on a slow or blocked video
    const late = setTimeout(done, reduced ? 0 : 6000);
    return () => {
      v.removeEventListener("ended", done);
      clearTimeout(late);
    };
  }, []);

  return (
    <section className="leave-view relative overflow-hidden bg-[#f3ece2] px-4 pb-4 pt-28 sm:px-6 sm:pb-6 lg:flex lg:min-h-[max(100svh,760px)] lg:flex-col lg:justify-between lg:pt-[max(7.5rem,19svh)]">
      <div className="leave-first relative z-10 px-2 sm:px-4 lg:max-w-[50%] lg:px-10">
        <h1 className="e-focus text-balance text-[clamp(2.3rem,4.7vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink" style={delay(0.2)}>What it sold for. <span className="block text-brown">What it rents for.</span></h1>
        <p className="e-settle-up t-lead mt-5 max-w-md text-ink/70" style={delay(0.4)}>Ask what homes in Dubai sold for, what they rent for and what is left after costs. Save a project, and ACOT tells you when its median sale price or handover date moves.</p>
        <AskForm placeholder="What do 2-beds rent for in JVC?" />
        <p className="e-settle-up mt-4 text-[13.5px] text-ink/65" style={delay(0.9)}>5 free questions a day, without an account.</p>
      </div>

      <div className="leave-last relative -mb-10 -ml-[calc(14vw+1rem)] aspect-square w-[112vw] sm:mx-auto sm:w-[min(100%,680px)] lg:absolute lg:bottom-[195px] lg:left-[70%] lg:m-0 lg:w-[min(100svh-205px,60vw)] lg:-translate-x-1/2">
        <div className="absolute inset-0 isolate" style={{ "--lit": drawn ? `${100 - y(g)}%` : "0%" } as React.CSSProperties}>
          <video ref={video} poster="/solutions/yield-tower-start.webp" muted playsInline preload="auto" className="size-full" aria-hidden><PhoneFirst src="/solutions/yield-tower" /></video>
          <Image src="/solutions/yield-tower-kept.webp" alt={`A pencil drawing of a tower, coloured blue up to ${aed(g)}, the yearly rent in ${name}.`} fill sizes="(min-width: 1024px) 60vw, 112vw" loading="eager" className={`role-lit ${drawn ? "role-fill" : ""}`} />
          {/* warms the white sheet to the page's paper */}
          <div className="absolute -inset-px bg-[#f3ece2] mix-blend-multiply" />
        </div>
        {/* the average on the left and the chosen area on the right, so the two can sit at the same height */}
        <div className={`transition-opacity delay-[1.8s] duration-700 ${drawn ? "" : "opacity-0"}`} aria-hidden>
          <p className="absolute right-[61%] flex -translate-y-1/2 items-center gap-2 whitespace-nowrap text-right text-[12px] leading-snug text-ink/70 sm:text-[14px]" style={{ top: `${y(AVERAGE)}%` }}>
            <span>Dubai average<span className="block font-semibold tabular-nums text-ink">{aed(AVERAGE)}</span></span><span className="h-px w-4 bg-brown sm:w-10" />
          </p>
          <p className="absolute left-[61%] flex -translate-y-1/2 items-center gap-2 whitespace-nowrap text-[12px] leading-snug text-ink/70 transition-[top] duration-1000 sm:text-[14px]" style={{ top: `${y(g)}%` }}>
            <span className="h-px w-4 bg-[#4a4fb0] sm:w-10" /><span>{name}<span className="block text-[15px] font-semibold tabular-nums text-[#4a4fb0] sm:text-[20px]">{aed(g)}</span></span>
          </p>
        </div>
      </div>

      <div className={`e-settle-up relative z-10 ${glass} p-5 sm:p-6 lg:mt-10 lg:px-8`} style={delay(0.7)}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div>
            <p className="text-[17px] font-semibold text-ink">You buy an apartment for <span className="whitespace-nowrap">AED {PRICE.toLocaleString("en")}.</span> Where?</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Area">
              {YIELDS.map(([c], i) => <button key={c} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors max-lg:py-2.5 ${i === at ? "bg-ink text-cream" : "bg-white text-ink ring-1 ring-brown/15 hover:ring-brown/50"}`}>{c}</button>)}
            </div>
          </div>
          <div aria-live="polite">
            <p className="text-[15px] text-ink/70">Rent for a year in {name}</p>
            <p key={name} className="role-pop mt-1 whitespace-nowrap text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-none tracking-[-0.045em] tabular-nums text-[#4a4fb0]">{aed(g)}</p>
            <p className="mt-2 text-[15px] leading-snug text-ink/75">That is {g.toFixed(2)}% of the price, and AED {Math.abs(gap).toLocaleString("en")} {gap < 0 ? "less" : "more"} than the Dubai average.</p>
          </div>
        </div>
        <p className="mt-4 text-[12px] text-ink/60">Typical rent before service charges and other costs. Gross apartment yields: Property Monitor, Aug 2026.</p>
      </div>
    </section>
  );
}
