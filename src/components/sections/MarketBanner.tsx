"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { APP_URL } from "@/lib/site";

// Board section 05 + innovation-summit motion: a black rounded banner on the cream page (as on the board), copy left,
// the template's glass-ring loop on the right (portrait video, cropped, fading into black).
// Entrances: ring blurs in, headline clips up line by line, rule grows, copy rises, CTA sheens once.
const VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260704_080218_722465a5-cef1-4c6b-976a-948823474a8b.mp4";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function MarketBanner() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setInView(true);
      },
      { threshold: 0.3 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-in={inView ? "" : undefined}
      className="bg-[#f7f3ec] px-3 py-14 md:px-5 md:py-20"
    >
      <div className="relative mx-auto flex min-h-[600px] max-w-[1840px] flex-col overflow-hidden rounded-[28px] bg-black md:min-h-[clamp(420px,56svh,520px)] md:flex-row md:items-center md:rounded-[36px]">
        {/* glass ring: right side on desktop, lower half on mobile */}
        <video
          className="c-blur absolute inset-x-0 bottom-0 h-[60%] w-full object-cover [mask-image:linear-gradient(180deg,transparent,#000_35%)] md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[80%] md:object-[50%_58%] md:[mask-image:linear-gradient(90deg,transparent,#000_40%)]"
          src={VIDEO}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-black/10" />

        <div className="relative w-full px-7 pt-14 md:px-16 md:py-16">
          <div className="md:max-w-[50%]">
            <h2 className="t-h2 text-white">
              <span
                className="c-clip block md:w-max md:whitespace-nowrap"
                style={d(0.35)}
              >
                See what the market
              </span>
              <span
                className="c-clip block md:w-max md:whitespace-nowrap"
                style={d(0.5)}
              >
                is really saying.
              </span>
            </h2>
            <span
              className="c-line mt-7 block h-px w-24 bg-white/25"
              style={d(0.7)}
            />
            <p
              className="c-fade t-lead mt-6 max-w-md text-white/65"
              style={d(0.8)}
            >
              Uncover market signals, pricing patterns, yield logic and
              buyer-ready research — all in one place.
            </p>
            <a
              href={`${APP_URL}/property-intelligence`}
              className="c-fade c-sheen group mt-9 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(255,255,255,0.35)] transition-transform hover:-translate-y-0.5"
              style={d(0.95)}
            >
              Explore intelligence
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
