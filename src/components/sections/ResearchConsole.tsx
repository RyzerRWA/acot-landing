"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Check, LoaderCircle } from "lucide-react";

// Live "ask → research → answer" demo for section 03. Each question types itself, the research
// steps tick through, then the brief assembles with charts that draw in. Questions auto-cycle until
// the visitor picks one. Every figure is real and sourced on the card:
//  - DXBinteract Q3 2026 report (DLD records); sales = sum of Jul–Sep monthly figures
//  - Property Monitor community gross yields, Aug 2026 (via Valorisimo, verified 10 Nov 2026)
//  - DXBinteract monthly report, Oct 2026 (Ejari rent contracts)

type Tile = { value: string; label: string; tone?: "up" | "down" };
type Question = {
  chip: string;
  badge: string;
  ask: string;
  steps: string[];
  verdict: string;
  tiles: Tile[];
  chart: "sales" | "yields" | "rents";
  source: string;
};

const QS: Question[] = [
  {
    chip: "Market in Q3 2026",
    badge: "DLD records, Q3 2026",
    ask: "How did Dubai's property market perform in Q3 2026?",
    steps: [
      "Reading Q3 2026 DLD sale registrations",
      "Comparing with Q3 2025",
      "Splitting developer and resale sales",
      "Writing your brief",
    ],
    verdict:
      "Activity cooled sharply from last year's record, but prices held: the median moved just 1.2%. Developers still drive 7 in 10 sales.",
    tiles: [
      { value: "AED 1,680", label: "median price per sq ft · −1.2% YoY", tone: "down" },
      { value: "37,502", label: "sales in Q3 · 36.8% below the 2025 monthly average", tone: "down" },
      { value: "69.2%", label: "bought from developers (primary sales)" },
    ],
    chart: "sales",
    source: "DLD records via DXBinteract, Q3 2026",
  },
  {
    chip: "Best rental yields",
    badge: "Property Monitor, Aug 2026",
    ask: "Where were apartment rental yields strongest in August 2026?",
    steps: [
      "Loading community gross yields",
      "Ranking apartment communities",
      "Comparing with the citywide average",
      "Writing your brief",
    ],
    verdict:
      "Affordable, well-connected communities lead. International City returns almost double Palm Jumeirah, where prices are high relative to rents.",
    tiles: [
      {
        value: "8.93%",
        label: "International City, top gross yield",
        tone: "up",
      },
      { value: "6.66%", label: "Dubai apartment average" },
      { value: "4.58%", label: "Palm Jumeirah" },
    ],
    chart: "yields",
    source: "Property Monitor community gross yields, Aug 2026",
  },
  {
    chip: "Are rents rising?",
    badge: "Ejari records, Oct 2026",
    ask: "Are Dubai rents still rising?",
    steps: [
      "Reading Ejari tenancy contracts",
      "Separating new contracts from renewals",
      "Comparing with last year",
      "Writing your brief",
    ],
    verdict:
      "The market is turning: new-lease rents are easing as new homes are handed over, while renewals keep climbing under the RERA index.",
    tiles: [
      { value: "−6.3%", label: "new Ejari tenancy contracts, October, compared with last year", tone: "down" },
      { value: "+4.9%", label: "renewals, October, compared with last year", tone: "up" },
      { value: "AED 67,442", label: "median yearly rent, new contracts (Oct)" },
    ],
    chart: "rents",
    source: "Ejari contracts via DXBinteract, Q3 & Oct 2026",
  },
];

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function SalesChart() {
  const months = [
    { m: "Jul", v: 14144 },
    { m: "Aug", v: 12018 },
    { m: "Sep", v: 11340 },
  ];
  const lastYear = 59340 / 3; // Q3 2025 monthly average
  const max = lastYear * 1.08;
  return (
    <div>
      <p className="text-[11px] text-ink/50">
        Monthly sales, Q3 2026 vs 2025 monthly average
      </p>
      <div className="relative mt-3 flex h-32 items-end gap-4 border-b border-ink/10 pl-1">
        <div
          className="g-x pointer-events-none absolute inset-x-0 border-t-[1.5px] border-dashed border-brown/60"
          style={{ bottom: `${(lastYear / max) * 100}%`, ...d(0.5) }}
        >
          <span className="absolute -top-5 right-0 text-[11px] text-brown/80">
            2025 avg 19,780
          </span>
        </div>
        {months.map((x, i) => (
          <div key={x.m} className="flex h-full flex-1 flex-col justify-end">
            <span
              className="g-in mb-1 text-center text-[11px] font-medium tabular-nums text-ink/70"
              style={d(0.5 + i * 0.12)}
            >
              {x.v.toLocaleString("en")}
            </span>
            <div
              className="g-y rounded-t-md bg-[linear-gradient(180deg,#a7765d,#8b5f49)]"
              style={{ height: `${(x.v / max) * 100}%`, ...d(0.15 + i * 0.12) }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-4 pl-1 text-[11px] text-ink/45">
        {months.map((x) => (
          <span key={x.m} className="flex-1 text-center">
            {x.m}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Gross apartment yield by community, Property Monitor, Aug 2026 (also the Everyone page). */
export const YIELDS = [
  ["International City", 8.93],
  ["Dubai Sports City", 7.76],
  ["Dubai South", 7.21],
  ["Arjan", 6.95],
  ["JLT", 6.58],
  ["Dubai Marina", 5.51],
  ["Downtown", 5.1],
  ["Palm Jumeirah", 4.58],
] as const;

function YieldsChart() {
  const max = 9.5;
  return (
    <div>
      <p className="text-[11px] text-ink/50">
        Gross apartment yield by community
      </p>
      <div className="relative mt-3 space-y-1.5">
        <div
          className="g-in pointer-events-none absolute inset-y-0 border-l border-dashed border-brown/45"
          style={{
            left: `calc(7.5rem + (100% - 7.5rem - 2.75rem) * ${6.66 / max})`,
            ...d(0.9),
          }}
        >
          <span className="absolute -bottom-4 -translate-x-1/2 whitespace-nowrap text-[11px] text-brown/80">
            avg 6.66%
          </span>
        </div>
        {YIELDS.map(([name, v], i) => (
          <div key={name} className="flex items-center gap-2 text-[11.5px]">
            <span className="w-[7.5rem] shrink-0 truncate text-ink/65">
              {name}
            </span>
            <div className="h-2.5 flex-1">
              <div
                className={`g-x h-full rounded-full ${i === 0 ? "bg-brown" : v >= 6.66 ? "bg-[#a98270]" : "bg-[#ddcbbf]"}`}
                style={{ width: `${(v / max) * 100}%`, ...d(0.1 + i * 0.06) }}
              />
            </div>
            <span
              className="g-in w-9 shrink-0 text-right font-medium tabular-nums text-ink/75"
              style={d(0.3 + i * 0.06)}
            >
              {v.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RentsChart() {
  const rows = [
    { label: "New leases", q3: -2.3, oct: -6.3 },
    { label: "Renewals", q3: 3.5, oct: 4.9 },
  ];
  const max = 8;
  const bar = (v: number, delay: number, strong: boolean) => (
    <div className="relative h-3">
      <div
        className={`absolute top-0 h-full ${v < 0 ? "right-1/2 rounded-l-full g-xr" : "left-1/2 rounded-r-full g-x"} ${
          v < 0
            ? strong
              ? "bg-[#c2413b]"
              : "bg-[#e6a29d]"
            : strong
              ? "bg-[#2f8f4e]"
              : "bg-[#9fd0ad]"
        }`}
        style={{ width: `${(Math.abs(v) / max) * 50}%`, ...d(delay) }}
      />
      <span
        className={`g-in absolute top-1/2 -translate-y-1/2 text-[11px] font-medium tabular-nums text-ink/75 ${v < 0 ? "pr-2" : "pl-2"}`}
        style={{
          [v < 0 ? "right" : "left"]: `${50 + (Math.abs(v) / max) * 50}%`,
          ...d(delay + 0.3),
        }}
      >
        {v > 0 ? "+" : "−"}
        {Math.abs(v)}%
      </span>
    </div>
  );
  return (
    <div>
      <p className="text-[11px] text-ink/50">
        Median apartment rent, change year on year
      </p>
      <div className="relative mt-4 space-y-4">
        <div className="pointer-events-none absolute inset-y-0 left-1/2 border-l border-ink/15" />
        {rows.map((r, i) => (
          <div key={r.label}>
            <p className="mb-1.5 text-[11.5px] text-ink/65">{r.label}</p>
            <div className="space-y-1">
              {bar(r.q3, 0.15 + i * 0.2, false)}
              {bar(r.oct, 0.25 + i * 0.2, true)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-4 text-[11px] text-ink/50">
        <span className="flex items-center gap-1.5">
          <i className="size-2 rounded-full bg-ink/20" /> Q3 2026
        </span>
        <span className="flex items-center gap-1.5">
          <i className="size-2 rounded-full bg-ink/60" /> October 2026
        </span>
      </div>
    </div>
  );
}

const CHARTS = { sales: SalesChart, yields: YieldsChart, rents: RentsChart };

export default function ResearchConsole({ active, visible }: { active: boolean; visible: boolean }) {
  const [q, setQ] = useState(0);
  const [run, setRun] = useState(0); // bump to replay the same question
  const [auto, setAuto] = useState(true);
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState(-1);
  const [answer, setAnswer] = useState(false);
  const Q = QS[q];

  useEffect(() => {
    if (!active) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ids: number[] = [];
    const at = (ms: number, fn: () => void) =>
      ids.push(window.setTimeout(fn, ms));
    const { ask, steps } = QS[q];
    at(0, () => {
      setTyped(reduce ? ask.length : 0);
      setStep(reduce ? steps.length : -1);
      setAnswer(reduce);
    });
    if (!reduce) {
      let t = 350;
      for (let i = 1; i <= ask.length; i++, t += 26) at(t, () => setTyped(i));
      t += 300;
      at(t, () => setStep(0));
      for (let i = 1; i <= steps.length; i++) at((t += 650), () => setStep(i));
      at((t += 250), () => setAnswer(true));
    }
    return () => ids.forEach(clearTimeout);
  }, [q, run, active]);

  useEffect(() => {
    if (!visible || !auto || !answer || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setQ((x) => (x + 1) % QS.length), 7750);
    return () => clearTimeout(id);
  }, [visible, auto, answer, q]);

  const pick = (i: number) => {
    setAuto(false);
    setQ(i);
    setRun((r) => r + 1);
  };
  const Chart = CHARTS[Q.chart];

  return (
    <div className="relative">
      {/* soft glow behind the glass */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[48px] bg-[radial-gradient(closest-side_at_60%_60%,rgba(190,150,128,0.6)_60%,transparent)]" />

      <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white/80 shadow-[0_40px_90px_-40px_rgba(111,75,57,0.45)]">
        {/* header */}
        <div className="flex items-center justify-between border-b border-brown/10 px-5 py-3.5 md:px-6">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-full bg-brown text-[11px] font-semibold text-cream">
              A
            </span>
            <span className="text-[13px] font-medium text-ink">
              AskACOT
            </span>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-[#2f8f4e]/10 px-2.5 py-1 text-[11px] font-medium text-[#2f8f4e]">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#2f8f4e]/60" />
              <span className="relative size-1.5 rounded-full bg-[#2f8f4e]" />
            </span>
            {Q.badge}
          </span>
        </div>

        <div className="px-5 pb-5 pt-4 md:px-6 md:pb-6">
          {/* question */}
          <div className="flex items-center gap-3 rounded-2xl border border-brown/15 bg-white/80 py-2 pl-4 pr-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
            <p className="min-h-[1.5em] flex-1 text-[14px] leading-snug text-ink md:text-[15px]">
              {Q.ask.slice(0, typed)}
              {typed < Q.ask.length && (
                <span className="ml-px inline-block h-[1.05em] w-px translate-y-[0.15em] animate-pulse bg-brown" />
              )}
            </p>
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${typed >= Q.ask.length ? "bg-brown text-cream" : "bg-brown/15 text-brown/50"}`}
            >
              <ArrowUp className="size-4" />
            </span>
          </div>

          {/* suggestion chips */}
          <div className="mt-3 flex flex-wrap gap-2">
            {QS.map((x, i) => (
              <button
                key={x.chip}
                type="button"
                onClick={() => pick(i)}
                className={`rounded-full border px-3 py-1.5 text-[12px] transition-colors duration-200 ${
                  i === q
                    ? "border-brown bg-brown text-cream"
                    : "border-brown/20 bg-white/60 text-ink/70 hover:border-brown/40 hover:text-ink"
                }`}
              >
                {x.chip}
              </button>
            ))}
          </div>

          {/* research + answer */}
          <div
            className="mt-5 min-h-[400px] md:min-h-[392px]"
            aria-live="polite"
          >
            {!answer && step >= 0 && (
              <ol className="space-y-2.5">
                {Q.steps.map((s, i) => (
                  <li
                    key={s}
                    className={`flex items-center gap-2.5 text-[13px] transition-opacity duration-300 ${i <= step ? "opacity-100" : "opacity-30"}`}
                  >
                    {i < step ? (
                      <Check className="size-4 text-[#2f8f4e]" />
                    ) : i === step ? (
                      <LoaderCircle className="size-4 animate-spin text-brown" />
                    ) : (
                      <span className="size-4 rounded-full border border-ink/20" />
                    )}
                    <span className={i < step ? "text-ink/60" : "text-ink"}>
                      {s}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {answer && (
              <div key={`${q}-${run}`}>
                <p className="g-in flex items-center gap-2 text-[11.5px] text-ink/50">
                  <Check className="size-3.5 text-[#2f8f4e]" /> Example answer · Researched in{" "}
                  {Q.steps.length} steps
                </p>
                <p
                  className="g-in mt-2.5 text-[15px] leading-relaxed text-ink md:text-[16px]"
                  style={d(0.05)}
                >
                  {Q.verdict}
                </p>

                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  {Q.tiles.map((t, i) => (
                    <div
                      key={t.label}
                      className="g-in flex items-baseline gap-3 rounded-2xl bg-[#f7f3ec]/80 px-3 py-2.5 sm:block"
                      style={d(0.15 + i * 0.08)}
                    >
                      <p
                        className={`shrink-0 text-[15px] font-semibold tabular-nums tracking-tight md:text-[17px] ${t.tone === "down" ? "text-[#c2413b]" : t.tone === "up" ? "text-[#2f8f4e]" : "text-ink"}`}
                      >
                        {t.value}
                      </p>
                      <p className="text-[12px] leading-snug text-ink/55 sm:mt-0.5 sm:text-[11px]">
                        {t.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="g-in mt-5" style={d(0.35)}>
                  <Chart />
                </div>

                <p
                  className="g-in mt-5 text-[11px] text-ink/40"
                  style={d(0.6)}
                >
                  Source: {Q.source}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
