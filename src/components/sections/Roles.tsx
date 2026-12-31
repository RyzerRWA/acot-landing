"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChartNoAxesColumn,
  Handshake,
  House,
  Layers,
  Play,
} from "lucide-react";
import { APP_URL, SIGNUP_URL } from "@/lib/site";

// Board section 07: "Built for your role" + the closing "AskACOT" call to action, in one rounded
// card on the cream page.
// the generated skyline loop (public/roles/skyline.mp4) sits behind it.
// Entrances use the shared in-view classes (c-wipe, c-rise, c-fade, c-sheen) gated by [data-in].

const ROLES = [
  {
    id: "role-buyers",
    icon: House,
    title: "Buyers",
    body: "See what similar homes sold for before you offer.",
    cta: "See buyer tools",
    href: "#buyers",
  },
  {
    id: "role-investors",
    icon: ChartNoAxesColumn,
    title: "Investors",
    body: "Compare gross yields, community by community.",
    cta: "See yield data",
    href: "#research",
  },
  {
    id: "role-brokers",
    icon: Handshake,
    title: "Brokers",
    body: "Get investor leads and track your deals in one CRM.",
    cta: "Join as a broker",
    href: SIGNUP_URL,
  },
  {
    id: "role-agencies",
    icon: Layers,
    title: "Agencies",
    body: "One plan for your brokerage, with seats for your brokers.",
    cta: "Create agency account",
    href: SIGNUP_URL,
  },
];

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Roles() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setInView(true);
      },
      { threshold: 0.25 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="roles"
      data-in={inView ? "" : undefined}
      className="bg-[#f7f3ec] px-3 py-14 md:px-5 md:py-20"
    >
      <div className="relative mx-auto max-w-[1840px] overflow-hidden rounded-[28px] bg-[#f7f2eb] md:rounded-[36px]">
        {/* backdrop: generated Dubai skyline loop (public/roles/skyline.mp4, 4:3 ping-pong), anchored to
            the bottom of the card; its sky matches the card colour so the top edge disappears */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <video
            src="/roles/skyline.mp4"
            poster="/roles/skyline.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute bottom-0 left-1/2 w-[190%] max-w-none -translate-x-1/2 sm:w-[130%] md:inset-0 md:left-0 md:h-full md:w-full md:translate-x-0 md:object-cover md:object-bottom"
          />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,#f7f2eb,transparent)] md:hidden" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 text-center md:px-10 md:pb-28 md:pt-24">
          <p className="c-wipe t-eyebrow flex items-center justify-center gap-4 text-brown">
            <span className="h-px w-10 bg-brown/35 md:w-20" />
            Solutions by role
            <span className="h-px w-10 bg-brown/35 md:w-20" />
          </p>

          <h2 className="t-h2 mt-6 text-ink">
            <span className="c-rise" style={d(0.1)}>
              <span>Built for your role.</span>
            </span>
            <span className="c-rise" style={d(0.22)}>
              <span className="bg-[linear-gradient(90deg,#8b5f49,#a7765d_55%,#8b5f49)] bg-clip-text text-transparent">
                From search to smart decisions.
              </span>
            </span>
          </h2>

          <ul className="mt-12 grid gap-3 text-left sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-4">
            {ROLES.map((r, i) => (
              <li
                key={r.title}
                id={r.id}
                className="c-rise scroll-mt-24"
                style={d(0.45 + i * 0.08)}
              >
                <a
                  href={r.href}
                  className="group flex h-full flex-col justify-between gap-4 rounded-3xl border border-white/80 bg-white/65 p-5 shadow-[0_18px_40px_-28px_rgba(111,75,57,0.45)] backdrop-blur-md transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:bg-white/85 hover:shadow-[0_26px_50px_-28px_rgba(111,75,57,0.55)] md:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#f7f3ec] text-brown transition-colors duration-300 group-hover:bg-brown group-hover:text-cream">
                      <r.icon className="size-6" strokeWidth={1.5} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[19px] font-semibold tracking-tight text-ink">
                        {r.title}
                      </span>
                      <span className="mt-1.5 block text-[14px] leading-relaxed text-ink/65">
                        {r.body}
                      </span>
                    </span>
                  </div>
                  <span className="flex items-center justify-between border-t border-brown/10 pt-3.5 text-[13px] font-medium text-brown">
                    {r.cta}
                    <span className="grid size-7 place-items-center rounded-full border border-brown/15 bg-white text-brown transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <h3
            className="c-fade t-h3 mx-auto mt-16 max-w-5xl text-ink md:mt-20"
            style={d(0.8)}
          >
            Before you buy. Before you invest.{" "}
            <em
              className="c-paint not-italic"
              data-text="AskACOT."
              style={d(0.95)}
            >
              AskACOT.
            </em>
          </h3>
          <p
            className="c-fade t-lead mx-auto mt-4 max-w-xl text-ink/65"
            style={d(0.9)}
          >
            Sale prices, rents and gross yields for Dubai, grounded in DLD
            records and market data.
          </p>

          <div
            className="c-fade mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={d(1)}
          >
            <a
              href={`${APP_URL}/property-intelligence`}
              className="c-sheen group inline-flex items-center gap-3 rounded-full bg-brown py-4 pl-8 pr-7 text-[16px] font-medium text-cream shadow-[0_14px_30px_-12px_rgba(111,75,57,0.6)] transition-colors hover:bg-brown-dark"
              style={d(1)}
            >
              Try 5 questions free
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-3 rounded-full border border-brown/15 bg-white/70 py-4 pl-6 pr-7 text-[16px] font-medium text-ink backdrop-blur transition-colors hover:bg-white"
            >
              <span className="grid size-6 place-items-center rounded-full border border-ink/70">
                <Play className="size-3 translate-x-px fill-current" />
              </span>
              See example answers
            </a>
          </div>

          {/* room for the skyline at the bottom of the card */}
          <div className="h-[clamp(120px,16vw,240px)]" />
        </div>
      </div>
    </section>
  );
}
