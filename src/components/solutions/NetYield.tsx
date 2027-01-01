"use client";

import { useState } from "react";
import { YIELDS } from "@/components/sections/ResearchConsole";
import { glass } from "./parts";
import { NumberField } from "./NumberField";

const aed = (v: number) => `AED ${Math.round(v).toLocaleString("en")}`;
const TOP = 9.5; // longest bar on the scale, as in ResearchConsole

export default function NetYield() {
  const [at, setAt] = useState(0);
  const [price, setPrice] = useState(1_000_000);
  const [costs, setCosts] = useState(0); // theirs to fill in: no published figure fits every home
  const [name, gross] = YIELDS[at];
  const rent = (price * gross) / 100;
  const left = rent - costs;
  const net = price > 0 ? (left / price) * 100 : null;
  const kept = rent > 0 ? Math.min(Math.max(left / rent, 0), 1) * 100 : 0;

  return (
    <div className={glass}>
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-b border-brown/10 p-5 md:p-8 lg:border-b-0 lg:border-r">
          <p className="px-3 text-[14px] text-ink/65">Gross apartment yield. Pick a community.</p>
          <div className="mt-3" role="group" aria-label="Community">
            {YIELDS.map(([c, v], i) => (
              <button
                key={c}
                type="button"
                aria-pressed={i === at}
                onClick={() => setAt(i)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] transition-colors ${i === at ? "bg-white font-semibold text-ink shadow-[0_8px_20px_-12px_rgba(111,75,57,0.5)]" : "text-ink/70 hover:bg-white/60"}`}
              >
                <span className="w-[8.5rem] shrink-0">{c}</span>
                <span className="h-2.5 flex-1">
                  <span className={`block h-full rounded-full transition-colors ${i === at ? "bg-brown" : "bg-[#d9c4b6]"}`} style={{ width: `${(v / TOP) * 100}%` }} />
                </span>
                <span className="w-12 text-right tabular-nums">{v.toFixed(2)}%</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col p-6 md:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <NumberField label="Purchase price" unit="AED" value={price} onChange={setPrice} />
            <NumberField label="Yearly costs" unit="AED" value={costs} onChange={setCosts} />
          </div>
          <p className="mt-3 text-[13px] text-ink/60">Add up your service charge, management, repairs and empty weeks.</p>

          <div className="mt-auto pt-8" aria-live="polite">
            <p className="text-[14px] text-ink/65">{costs > 0 ? "Estimated net yield" : "Yield before costs"} in {name}</p>
            <p className="mt-1 text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums text-ink">
              {net === null ? "—" : `${net < 0 ? "−" : ""}${Math.abs(net).toFixed(2)}%`}
            </p>
            <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-[#e3d3c7]" aria-hidden>
              <span className="bg-brown transition-[width] duration-500 ease-out" style={{ width: `${kept}%` }} />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 text-[13px] text-ink/65 [&_dd]:mt-0.5 [&_dd]:text-[15px] [&_dd]:font-semibold [&_dd]:tabular-nums [&_dd]:text-ink">
              <div><dt>Rent a year</dt><dd>{aed(rent)}</dd></div>
              <div><dt>Costs</dt><dd>{aed(costs)}</dd></div>
              <div><dt>{left < 0 ? "Shortfall" : "You keep"}</dt><dd>{aed(Math.abs(left))}</dd></div>
            </dl>
          </div>
        </div>
      </div>
      <p className="border-t border-brown/10 px-6 py-3.5 text-[12.5px] leading-relaxed text-ink/60 md:px-8">
        Gross yields: Property Monitor, Aug 2026. Rent is the community&rsquo;s gross yield times your price, before tax and finance. Your home may rent for more or less.
      </p>
    </div>
  );
}
