"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, BarChart3, Database, Sparkles } from "lucide-react";
import { APP_URL } from "@/lib/site";
import ResearchConsole from "./ResearchConsole";

// Section 03: copy left (Meridian entrances: wipe, masked rise, two-pass paint-on) and, instead of a
// film, a live research console on the right that answers real questions with real DLD data.
// Behind it, a slow drifting glow and a faint dot grid.

const CHIPS = [
  { icon: Database, label: ["DLD", "records"] },
  { icon: BarChart3, label: ["Price and rent", "comparisons"] },
  { icon: Sparkles, label: ["Sources", "shown"] },
];

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function DeepResearch() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(false); // the console moves to the next question only while someone can see it

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setInView(true);
      },
      { threshold: 0.3 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="research"
      data-in={inView ? "" : undefined}
      className="relative overflow-clip bg-[#f7f3ec] lg:flex lg:min-h-[max(100svh,820px)] lg:items-center"
    >
      {/* backdrop: drifting glow + dot grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="aurora absolute -right-[10%] top-[5%] h-[70%] w-[65%] rounded-full bg-[radial-gradient(closest-side,rgba(255,246,236,0.95),rgba(196,160,138,0.35)_55%,transparent)]" />
        <div className="aurora absolute -bottom-[20%] left-[20%] h-[55%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(139,95,73,0.28),transparent)] [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(139,95,73,0.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_70%_at_70%_50%,#000,transparent)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 pb-20 pt-20 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 lg:py-24">
        {/* Copy */}
        <div>
          <p className="c-wipe t-eyebrow flex items-center gap-4 text-brown">
            AskACOT
            <span className="h-px w-14 bg-brown/40" />
          </p>

          <h2 className="t-h2 mt-6 text-ink">
            <span className="c-rise" style={d(0.1)}>
              <span>Ask one question.</span>
            </span>
            <span className="c-rise" style={d(0.24)}>
              <span>
                Get an answer{" "}
                <em
                  className="c-paint not-italic"
                  data-text="with sources."
                  style={d(0.3)}
                >
                  with sources.
                </em>
              </span>
            </span>
          </h2>

          <p
            className="c-fade t-lead mt-6 max-w-md text-ink/65"
            style={d(0.5)}
          >
            Ask about Dubai property prices, rents or gross yields. AskACOT
            checks DLD records and market data and shows the source for every
            figure.
          </p>

          <ul className="mt-8 flex flex-wrap items-center gap-y-3">
            {CHIPS.map((c, i) => (
              <li
                key={c.label[0]}
                className="c-wipe flex w-1/2 items-center gap-3 pr-3 text-[13px] leading-tight text-ink/75 sm:w-auto sm:pr-6 sm:[&:not(:last-child)]:mr-6 sm:[&:not(:last-child)]:border-r sm:[&:not(:last-child)]:border-brown/15"
                style={d(0.6 + i * 0.1)}
              >
                <span className="grid size-9 place-items-center rounded-full border border-brown/15 bg-white/70">
                  <c.icon className="size-4 text-brown" strokeWidth={1.75} />
                </span>
                <span>
                  {c.label[0]}
                  <br />
                  {c.label[1]}
                </span>
              </li>
            ))}
          </ul>

          <a
            href={`${APP_URL}/property-intelligence`} target="_blank" rel="noopener"
            className="c-wipe group mt-9 inline-flex items-center gap-3 rounded-full bg-brown py-3.5 pl-7 pr-6 text-[15px] font-medium text-cream transition-colors hover:bg-brown-dark md:mt-10"
            style={d(0.95)}
          >
            Try 5 questions free
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Live research console */}
        <div className="c-fade" style={d(0.45)}>
          <ResearchConsole active={inView} visible={visible} />
        </div>
      </div>
    </section>
  );
}
