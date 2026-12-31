"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// A pinned, scroll-scrubbed scene. The section is 300svh tall; its inner stage sticks for the
// middle 200svh while JS eases one number, --p (0→1), toward the scroll position. Every layer is
// a .scrub element with its own window [--s, --s + --d] on that timeline (see globals.css):
//   0.00 towers rise out of the clouds · 0.30 Burj beam draws · 0.30 copy wipes in line by line
//   0.58 research labels draw in · 0.80 DLD stats band rises and counts up.

const labels = [
  { n: "01", kind: "Transaction intelligence", q: "What actually sold?", s: 0.58, side: "left", pos: "right-[5%] top-[55%] md:right-auto md:left-[71%] md:top-[22%]" },
  { n: "02", kind: "Rental intelligence", q: "What are tenants paying?", s: 0.65, side: "right", pos: "right-[5%] top-[63%] md:right-[32%] md:top-[42%]" },
  { n: "03", kind: "Project intelligence", q: "What is being delivered?", s: 0.72, side: "left", pos: "right-[5%] top-[71%] md:right-auto md:left-[71%] md:top-[60%]" },
];

const stats = [
  { value: 917, format: (n: number) => `AED ${Math.round(n)}B`, label: "Total real estate transaction value" },
  { value: 270328, format: (n: number) => Math.round(n).toLocaleString("en-US"), label: "Registered real estate transactions" },
  { value: 2025, format: (n: number) => String(Math.round(n)), label: "Full-year Dubai market benchmark" },
];

const STATS_AT = 0.8;
const w = (s: number, d: number, extra?: React.CSSProperties) => ({ "--s": s, "--d": d, ...extra }) as React.CSSProperties;
const layer = "scrub pointer-events-none absolute max-w-none select-none";

export default function Skyline() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const counters = [...section.querySelectorAll<HTMLElement>("[data-count]")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let frame = 0;

    const target = () => {
      if (reduced) return 1;
      const r = section.getBoundingClientRect();
      return Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1);
    };

    const render = () => {
      section.style.setProperty("--p", current.toFixed(4));
      const t = Math.min(Math.max((current - STATS_AT - 0.04) / 0.12, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      // the year counts 2000 → 2025; the others count up from zero
      counters.forEach((el, i) => (el.textContent = stats[i].format(i === 2 ? 2000 + 25 * eased : stats[i].value * eased)));
    };

    // Ease --p toward the scroll position each frame: scrubbed but buttery, never jumpy.
    const tick = () => {
      const goal = target();
      current += (goal - current) * 0.12;
      if (Math.abs(goal - current) < 0.0005) current = goal;
      render();
      frame = current === goal ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => (frame ||= requestAnimationFrame(tick));

    current = target();
    render();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="why"
      className="relative h-[300svh] bg-night text-white"
      style={{ "--p": 0 } as React.CSSProperties}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* sky: slow zoom-out */}
        <Image
          src="/skyline/sky.webp"
          alt=""
          aria-hidden
          width={2000}
          height={990}
          sizes="100vw"
          className={`${layer} inset-0 h-full w-full object-cover object-[center_35%]`}
          style={w(0, 0.6, { transform: "scale(calc(1.28 - 0.2 * var(--e)))" })}
        />

        {/* skyline rises out of the clouds, with the Burj beam drawn on top */}
        <div
          className={`${layer} bottom-[14%] left-1/2 aspect-[1672/941] w-[180%] [--x:-58%] md:bottom-[9%] md:w-full md:[--x:-44%]`}
          style={w(0.02, 0.36, {
            transform: "translate(var(--x), calc((1 - var(--e)) * 70%)) scale(calc(1.12 - 0.12 * var(--e)))",
            transformOrigin: "50% 100%",
            filter: "brightness(calc(0.7 + 0.3 * var(--e))) saturate(calc(0.8 + 0.2 * var(--e)))",
          })}
        >
          <Image src="/skyline/skyline.webp" alt="Dubai skyline with the Burj Khalifa at golden hour" fill sizes="(min-width: 768px) 100vw, 180vw" />
          <div
            className="scrub absolute top-[-30%] left-[63.1%] h-[115%] w-[3px] -translate-x-1/2"
            style={w(0.3, 0.14, { transform: "scaleY(var(--e))", transformOrigin: "50% 100%", opacity: "calc(0.9 * var(--e))" })}
          >
            <span className="absolute inset-y-0 -inset-x-[10px] bg-gradient-to-t from-transparent via-[#ffc978]/60 to-transparent blur-md" />
            <span className="absolute inset-y-0 -inset-x-[2px] bg-gradient-to-t from-transparent via-[#ffe2b0] to-transparent blur-[2px]" />
            <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-gradient-to-t from-transparent via-white to-transparent" />
          </div>
        </div>

        {/* legibility wash, arrives with the copy */}
        <div
          className="scrub absolute inset-0 bg-gradient-to-r from-[#3a2b21]/75 via-[#3a2b21]/20 to-transparent md:via-[#3a2b21]/10"
          style={w(0.26, 0.14, { opacity: "var(--e)" })}
        />

        {/* cloud banks part as the towers rise (the template's leaves) */}
        {(["left", "right"] as const).map((side) => (
          <Image
            key={side}
            src="/skyline/clouds.webp"
            alt=""
            aria-hidden
            width={2000}
            height={1005}
            sizes="80vw"
            className={`${layer} bottom-[-6%] w-[110%] [mask-image:linear-gradient(90deg,transparent,#000_22%,#000_78%,transparent)] md:w-[72%] ${side === "left" ? "-left-[22%]" : "-right-[22%]"}`}
            style={w(0.04, 0.5, {
              transform: `translate3d(calc(var(--e) * ${side === "left" ? -34 : 34}%), calc(var(--e) * 10%), 0)${side === "right" ? " scaleX(-1)" : ""}`,
              opacity: "calc(1 - 0.3 * var(--e))",
            })}
          />
        ))}

        {/* bottom mist: buries the towers' base */}
        <Image
          src="/skyline/mist.webp"
          alt=""
          aria-hidden
          width={2000}
          height={667}
          sizes="100vw"
          className={`${layer} -bottom-[6%] -left-[5%] w-[110%]`}
          style={w(0, 0.4, { transform: "translateY(calc((1 - var(--e)) * -12%))" })}
        />

        {/* copy: wipes in line by line */}
        <div className="relative z-10 px-6 pt-[14svh] sm:px-10 md:pt-[16svh] lg:px-16">
          <p className="scrub scrub-fade t-eyebrow text-white/80" style={w(0.28, 0.06)}>
            01 / BEHIND THE SKYLINE
          </p>
          <h2 className="t-h2 mt-5 [text-shadow:0_2px_24px_rgba(40,25,15,0.35)]">
            {["Every building", "has a story.", "We read the", "data."].map((line, i) => (
              <span key={line} className="scrub scrub-line" style={w(0.32 + i * 0.045, 0.08)}>
                <span>{line}</span>
              </span>
            ))}
          </h2>
          <p className="scrub scrub-fade t-lead mt-6 max-w-sm text-white/85 max-md:[@media(max-height:720px)]:hidden" style={w(0.5, 0.08)}>
            Behind Dubai&rsquo;s iconic skyline are real transactions, rental contracts, project records and changing
            market dynamics. ACOT turns them into research you can actually use.
          </p>
        </div>

        {/* research layers: leader line draws, then the card lands */}
        {labels.map((l) => {
          const leader = (
            <span
              className={`scrub hidden items-center md:flex ${l.side === "right" ? "flex-row-reverse" : ""}`}
              style={w(l.s, 0.05, { transform: "scaleX(var(--e))", transformOrigin: l.side === "left" ? "0 50%" : "100% 50%", opacity: "var(--e)" })}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,236,200,0.9)]" />
              <span className="h-px w-12 bg-white/80" />
            </span>
          );
          return (
            <div key={l.n} className={`absolute z-10 flex items-center ${l.pos}`}>
              {l.side === "left" && leader}
              <span
                className="scrub scrub-fade rounded-xl border border-white/60 bg-white/85 px-3.5 py-2 text-ink shadow-[0_12px_36px_rgba(26,26,46,0.22)] backdrop-blur-md"
                style={w(l.s + 0.03, 0.06)}
              >
                <span className="block text-[11px] font-semibold tracking-[0.14em] text-ink/50 uppercase">
                  {l.n} · {l.kind}
                </span>
                <span className="mt-0.5 block text-[13px] font-semibold">{l.q}</span>
              </span>
              {l.side === "right" && leader}
            </div>
          );
        })}

        {/* progress rail */}
        <div className="absolute top-1/2 right-5 z-10 hidden h-28 w-px -translate-y-1/2 bg-white/20 md:block">
          <div className="h-full w-full origin-top bg-white" style={{ transform: "scaleY(var(--p))" }} />
        </div>

        {/* scroll hint, then caption + DLD stats band */}
        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="flex justify-between px-6 pb-4 text-[11px] font-semibold tracking-[0.16em] sm:px-10 lg:px-16">
            <span className="scrub text-ink/60" style={w(0.04, 0.12, { opacity: "calc(1 - var(--e))" })}>
              ↓ SCROLL TO UNCOVER THE MARKET
            </span>
            <span className="scrub scrub-fade hidden text-ink/60 sm:block" style={w(0.76, 0.06)}>
              ILLUSTRATIVE DUBAI SKYLINE / ACOT RESEARCH LAYERS
            </span>
          </div>
          <div
            className="scrub bg-night/95 px-6 py-5 backdrop-blur sm:px-10 sm:py-7 lg:px-16"
            style={w(STATS_AT, 0.08, { transform: "translateY(calc((1 - var(--e)) * 105%))" })}
          >
            <dl className="grid grid-cols-3">
              {stats.map((s, i) => (
                <div key={s.label} className="border-l border-white/15 px-3 first:border-l-0 first:pl-0 sm:px-8">
                  <dt className="sr-only">{s.label}</dt>
                  <dd data-count={i} className="text-lg font-medium tracking-[-0.03em] tabular-nums sm:text-3xl md:text-4xl">
                    {s.format(i === 2 ? 2000 : 0)}
                  </dd>
                  <dd className="mt-1 text-[11px] leading-snug text-white/60 sm:text-xs">{s.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[11px] text-white/45 sm:mt-5">
              Source:{" "}
              <a href="https://dubailand.gov.ae" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                Dubai Land Department &mdash; Annual Data Review 2025
              </a>
              . Market usage metrics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
