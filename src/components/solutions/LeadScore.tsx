"use client";

import { useState } from "react";

// The real bands (ACOT-BACKEND lead-tier.pure.ts): 8 and up hot, 5 to under 8 warm, 3 to under 5 cold, under 3 never offered.
const BANDS = [
  { from: 8, name: "Hot", color: "#8b5f49", note: "Very interested. Start with these." },
  { from: 5, name: "Warm", color: "#b98a68", note: "Interested, and still comparing." },
  { from: 3, name: "Cold", color: "#8f97ad", note: "Early days. Worth a friendly hello." },
  { from: 0, name: "Not sent", color: "#8c8580", note: "Not ready yet, so ACOT doesn’t send it to brokers." },
];
const bandOf = (score: number) => BANDS.find((b) => score >= b.from)!;

export default function LeadScore() {
  const [score, setScore] = useState(8);
  const band = bandOf(score);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end lg:gap-16">
      <p className="flex items-end gap-4 text-[clamp(8rem,min(23vw,46svh),21rem)] font-semibold leading-[0.78] tracking-[-0.07em] tabular-nums transition-colors duration-500" style={{ color: band.color }} aria-hidden>
        {score}<span className="pb-[0.02em] text-[0.16em] font-medium leading-none tracking-normal text-ink/60">out of 10</span>
      </p>
      <div>
        <div aria-live="polite">
          <p key={band.name} className="role-pop text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-ink">{band.name}</p>
          <p className="t-lead mt-3 text-ink/75">{band.note}</p>
        </div>
        <input type="range" min={0} max={10} step={1} value={score} onChange={(e) => setScore(Number(e.target.value))} aria-label="Lead score" aria-valuetext={`${score} out of 10, ${band.name}`} className="score-range mt-8 w-full" style={{ "--c": band.color, "--at": `${score * 10}%` } as React.CSSProperties} />
        <div className="mt-2 flex text-[14px] text-ink/65" aria-hidden>
          <span className="w-[30%]">Not sent</span><span className="w-1/5">Cold</span><span className="w-[30%]">Warm</span><span className="w-1/5">Hot</span>
        </div>
      </div>
    </div>
  );
}
