"use client";

import { useState } from "react";
import NetYield from "./NetYield";
import PriceCheck from "./PriceCheck";

const CHECKS = [
  { name: "Check the price", Panel: PriceCheck },
  { name: "Work out the yield", Panel: NetYield },
];

/** The two sums to do before an offer, one at a time. Both stay mounted so switching keeps what was typed. */
export default function Checks() {
  const [at, setAt] = useState(0);
  return (
    <>
      <div className="mb-6 inline-flex rounded-full bg-sand p-1.5" role="group" aria-label="Calculator">
        {CHECKS.map((c, i) => <button key={c.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`rounded-full px-4 py-3 text-[14px] font-medium transition-colors sm:px-6 sm:text-[15px] ${i === at ? "bg-ink text-cream" : "text-ink/75 hover:text-ink"}`}>{c.name}</button>)}
      </div>
      {CHECKS.map(({ name, Panel }, i) => <div key={name} hidden={i !== at}><Panel /></div>)}
    </>
  );
}
