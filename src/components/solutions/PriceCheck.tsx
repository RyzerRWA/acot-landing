"use client";

import { useState } from "react";
import { APP_URL, askUrl } from "@/lib/site";
import { Cta, glass } from "./parts";
import { NumberField } from "./NumberField";

// Citywide median, DLD records via DXBinteract, Q3 2026 (same figure as ResearchConsole).
const MEDIAN = 1680;
const MAX = MEDIAN * 2; // the median sits in the middle of the scale
const n = (v: number) => Math.round(v).toLocaleString("en");

export default function PriceCheck() {
  const [price, setPrice] = useState(MEDIAN * 1000); // starts at the Dubai median itself
  const [size, setSize] = useState(1000);
  const [place, setPlace] = useState("");

  const psf = price > 0 && size > 0 ? price / size : null;
  const gap = psf === null ? 0 : Math.round((psf / MEDIAN - 1) * 100);
  const area = place.trim();

  return (
    <div className={glass}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col justify-between gap-5 border-b border-brown/10 p-6 md:p-9 lg:border-b-0 lg:border-r">
          <NumberField label="Asking price" unit="AED" value={price} onChange={setPrice} />
          <NumberField label="Size" unit="sq ft" value={size} onChange={setSize} />
          <label className="block text-[14px] font-medium text-ink">
            Building or community
            <input
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              maxLength={80}
              placeholder="Dubai Marina"
              className="mt-2 h-13 w-full rounded-2xl border border-brown/20 bg-white/85 px-4 text-[17px] font-normal outline-none placeholder:text-ink/45 focus-visible:border-brown focus-visible:ring-2 focus-visible:ring-brown/25"
            />
          </label>
        </div>

        <div className="flex flex-col p-6 md:p-9">
          <div aria-live="polite">
            <p className="text-[14px] text-ink/65">You&rsquo;re being asked to pay</p>
            <p className="mt-1 text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-tight tracking-[-0.03em] tabular-nums text-ink">
              {psf === null ? "—" : `AED ${n(psf)}`} <span className="text-[17px] font-medium tracking-normal text-ink/65">per sq ft</span>
            </p>
            <p className="mt-1 text-[16px] text-ink/75">
              {psf === null
                ? "Enter a price and a size above zero."
                : gap === 0
                  ? "In line with the Dubai median."
                  : `${n(Math.abs(gap))}% ${gap > 0 ? "above" : "below"} the Dubai median of AED ${n(MEDIAN)}.`}
            </p>
          </div>

          <div className="relative mt-9 h-3 rounded-full bg-[linear-gradient(90deg,#e6d8cd,#8b5f49)]" aria-hidden>
            <span className="absolute -inset-y-2 left-1/2 w-px bg-ink/60" />
            <span className="absolute left-1/2 top-6 -translate-x-1/2 whitespace-nowrap text-[12.5px] text-ink/65">Dubai median</span>
            {psf !== null && (
              <span
                className="absolute top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[7px] border-white bg-brown shadow-[0_6px_16px_rgba(111,75,57,0.45)] transition-[left] duration-500 ease-out"
                style={{ left: `${Math.min(Math.max((psf / MAX) * 100, 3), 97)}%` }}
              />
            )}
          </div>

          <p className="mt-14 max-w-[52ch] text-[14.5px] leading-relaxed text-ink/65">
            The citywide median mixes every area and home type, so it is only a first check. What matters is what sold near you.
          </p>
          <div className="mt-6">
            <Cta href={area ? askUrl(`What have homes of about ${n(size)} sq ft sold for recently in ${area}?`) : `${APP_URL}/property-intelligence`}>
              {area ? "Ask what sold there" : "Try AskACOT"}
            </Cta>
          </div>
        </div>
      </div>
      <p className="border-t border-brown/10 px-6 py-3.5 text-[12.5px] text-ink/60 md:px-9">
        Dubai median: DLD records via DXBinteract, Q3 2026.
      </p>
    </div>
  );
}
