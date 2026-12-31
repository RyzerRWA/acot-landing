"use client";

import { useEffect, useRef } from "react";
import {
  ArrowRight,
  BarChart3,
  Layers,
  MapPin,
  ReceiptText,
} from "lucide-react";
import { APP_URL } from "@/lib/site";

// Board mockup (section 06) + trustflow template, scroll-scrubbed like Skyline. On desktop the
// section is 280svh and its stage sticks while JS eases --p (0→1) toward the scroll position; on
// phones nothing pins and --p follows the section through the viewport. Timeline:
//   0.00–0.75 the pencil sketch draws itself (video time = scroll; every frame is a keyframe, see
//             public/find/sketch-scrub.mp4) while the camera eases back
//   0.04 eyebrow · 0.08/0.15 headline lines · 0.24 paragraph
//   0.42 glass panel rises · 0.55 cards in turn · 0.75 buying journey + CTA

const CARDS = [
  {
    icon: ReceiptText,
    title: "Real transaction prices",
    body: "Check what homes sold for before you make an offer.",
  },
  {
    icon: BarChart3,
    title: "Rental yields",
    body: "Compare gross rental yields. Net yield is lower after service charges and other costs.",
  },
  {
    icon: MapPin,
    title: "Compare communities",
    body: "Compare communities by price per sq ft, rent and gross yield.",
  },
  {
    icon: Layers,
    title: "Compare properties",
    body: "Compare two properties side by side, ready or off-plan.",
  },
];

const STEPS = [
  "Search & explore",
  "Compare with data",
  "Make a confident decision",
];

const DRAW_END = 0.75;
const w = (s: number, d: number, extra?: React.CSSProperties) =>
  ({ "--s": s, "--d": d, ...extra }) as React.CSSProperties;

export default function FindProperty() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const v = video.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pinned = matchMedia("(min-width: 768px)");
    let current = 0;
    let frame = 0;

    const target = () => {
      if (reduced) return 1;
      const r = section.getBoundingClientRect();
      const p = pinned.matches
        ? -r.top / (r.height - innerHeight) // stage stuck: progress through the pinned run
        : (innerHeight * 0.85 - r.top) / (r.height * 0.8); // phones: as the section scrolls through
      return Math.min(Math.max(p, 0), 1);
    };

    const render = () => {
      section.style.setProperty("--p", current.toFixed(4));
      if (v.readyState >= 1 && v.duration) {
        const t = Math.min(current / DRAW_END, 1) * (v.duration - 0.05);
        if (Math.abs(v.currentTime - t) > 0.04) v.currentTime = t;
      }
    };

    // Ease --p toward the scroll position each frame: scrubbed but smooth.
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
    v.addEventListener("loadedmetadata", render);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      v.removeEventListener("loadedmetadata", render);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="buyers"
      className="relative bg-[#f7f3ec] md:h-[280svh]"
      style={{ "--p": 0 } as React.CSSProperties}
    >
      <div className="relative flex min-h-[820px] flex-col overflow-hidden md:sticky md:top-0 md:h-svh md:min-h-[720px]">
        {/* Sketch: drawn by scroll, warmed from the template's cool grey to ACOT cream */}
        <div className="absolute inset-x-0 top-0 h-[50svh] overflow-hidden md:inset-0 md:h-auto">
          <video
            ref={video}
            className="scrub h-full w-full object-cover object-[30%_40%] md:origin-top-left md:object-left-top"
            style={w(0, 0.85, {
              transform: "scale(calc(1.16 - 0.08 * var(--e)))",
            })}
            src="/find/sketch-scrub.mp4"
            poster="/find/sketch.webp"
            muted
            playsInline
            preload="auto"
            aria-hidden
          />
          <div className="absolute inset-0 bg-[#f3ece2] mix-blend-multiply" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,#f7f3ec_80%)] md:bg-[linear-gradient(90deg,transparent_45%,rgba(247,243,236,0.7)_62%,transparent_100%)]" />
        </div>

        {/* Copy: right side on desktop, under the sketch on mobile */}
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-[40svh] md:px-10 md:pt-[clamp(96px,13vh,150px)]">
          <div className="md:ml-auto md:w-[58%]">
            <p
              className="scrub scrub-fade t-eyebrow flex items-center gap-4 text-brown"
              style={w(0.04, 0.12)}
            >
              For buyers &amp; investors
              <span
                className="scrub h-px w-14 origin-left bg-brown/40"
                style={w(0.08, 0.12, { transform: "scaleX(var(--e))" })}
              />
            </p>

            <h2 className="t-h2 mt-5 text-ink">
              <span className="scrub scrub-line" style={w(0.08, 0.14)}>
                <span>Find the right property.</span>
              </span>
              <span
                className="scrub scrub-line pr-[0.12em]"
                style={w(0.15, 0.14)}
              >
                <span className="text-brown">
                  With market intelligence.
                </span>
              </span>
            </h2>

            <p
              className="scrub scrub-fade t-lead mt-6 max-w-md text-ink/65"
              style={w(0.24, 0.14)}
            >
              Check what homes sold for before you make an offer. Compare ready
              and off-plan communities with payment plans, rents and service
              charges.
            </p>
          </div>
        </div>

        {/* Glass panel anchored to the bottom (template), holding the board's cards + journey */}
        <div className="relative mx-auto mt-auto w-full max-w-6xl px-3 pt-10 md:px-6 md:pt-12">
          <div
            className="scrub rounded-t-[28px] border border-b-0 border-brown/10 bg-white/80 px-4 pt-4 shadow-[0_-20px_60px_-30px_rgba(111,75,57,0.25)] backdrop-blur-md md:px-6 md:pt-6"
            style={w(0.42, 0.2, {
              transform: "translateY(calc((1 - var(--e)) * 70%))",
              opacity: "calc(0.2 + 0.8 * var(--e))",
            })}
          >
            <ul className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
              {CARDS.map((c, i) => (
                <li
                  key={c.title}
                  className="scrub scrub-fade group rounded-2xl bg-[#f7f3ec]/70 p-4 transition-colors duration-200 hover:bg-[#efe8dd] md:p-5"
                  style={w(0.55 + i * 0.05, 0.14)}
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-white text-brown shadow-[0_1px_0_rgba(111,75,57,0.08)] transition-transform duration-200 group-hover:-translate-y-0.5">
                    <c.icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <span className="mt-4 block text-[15px] font-semibold leading-snug text-ink">
                    {c.title}
                  </span>
                  <span className="mt-1.5 block text-[12.5px] leading-relaxed text-ink/55">
                    {c.body}
                  </span>
                </li>
              ))}
            </ul>

            <div
              className="scrub mt-5 h-px origin-left bg-brown/10 md:mt-6"
              style={w(0.72, 0.12, { transform: "scaleX(var(--e))" })}
            />

            <div
              className="scrub scrub-fade flex flex-col gap-4 py-5 md:flex-row md:items-center md:gap-6 md:py-6"
              style={w(0.75, 0.12)}
            >
              <div className="min-w-0 flex-1">
                <p className="t-eyebrow text-brown/80">
                  Your buying journey with ACOT
                </p>
                <ol className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-ink/75">
                  {STEPS.map((s, i) => (
                    <li key={s} className="flex items-center gap-3">
                      <span className="grid size-6 place-items-center rounded-full bg-[#f7f3ec] text-[11px] font-medium text-brown">
                        0{i + 1}
                      </span>
                      {s}
                      {i < STEPS.length - 1 && (
                        <span className="hidden h-px w-8 bg-brown/20 sm:block lg:w-12" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
              <a
                href={`${APP_URL}/listings`}
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-brown py-3.5 pl-7 pr-6 text-[15px] font-medium text-cream transition-colors duration-200 hover:bg-brown-dark"
              >
                Sign in to search
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
