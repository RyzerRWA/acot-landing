import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { askUrl } from "@/lib/site";
import { w } from "./parts";
import Scene from "./Scene";

// Parallax like Skyline on the landing page: the scene pins while three rows of a drawn city pass at three depths.
// Modelled and rendered for this page (Blender), each row its own picture with a clear sky.

const P = "var(--p)";
// how far below the row starts, how far it slides sideways, how much it grows: the nearer, the more
const row = (rise: number, slide: number, grow: number) => ({
  transform: `translate3d(calc(-50% + (0.5 - ${P}) * ${slide}vw), calc(pow(1 - ${P}, 2) * ${rise}svh), 0) scale(calc(1 + ${P} * ${grow}))`,
  transformOrigin: "50% 100%",
}) as React.CSSProperties;
const number = "scrub text-[clamp(3rem,min(13vw,23svh),11rem)] font-semibold leading-[0.9] tracking-[-0.06em] tabular-nums";

export default function RentCity() {
  return (
    <Scene
      run={1.3}
      lead={0.9}
      film={
        // each row is sunk so that its tallest tower stops below the numbers, whatever the screen
        <div className="relative h-full bg-[linear-gradient(#f7f3ec,#ebe0d2_55%,#f7f3ec)]">
          <div className="absolute bottom-[calc(47svh-max(125vw,135svh)*0.4)] left-1/2 aspect-[2400/1000] w-[max(125vw,135svh)] opacity-45 will-change-transform" style={row(8, 5, 0.04)}>
            <Image src="/solutions/city-far.webp" alt="" fill sizes="max(125vw, 135vh)" />
          </div>

          <div className="relative mx-auto w-full max-w-6xl px-6 pt-[9svh] sm:px-10 lg:px-0">
            <div className="grid gap-4 lg:grid-cols-[auto_minmax(0,24rem)] lg:justify-between">
              <h2 className="t-h2 text-ink">
                <span className="scrub scrub-line" style={w(0.16, 0.14)}><span>New rents are easing.</span></span>
                <span className="scrub scrub-line" style={w(0.22, 0.14)}><span className="text-brown">Renewals are not.</span></span>
              </h2>
              <div className="scrub scrub-fade lg:pt-2" style={w(0.28, 0.12)}>
                <p className="t-lead text-ink/75">So ask whether a home is empty or already let before you trust its yield.</p>
                <a href={askUrl("Should I buy a tenanted or a vacant apartment in Dubai as an investment?")} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-2 py-1 text-[15px] font-semibold text-brown underline decoration-brown/35 underline-offset-4 hover:decoration-brown">Ask about let or empty homes<ArrowUpRight className="size-4" aria-hidden /></a>
              </div>
            </div>
            {/* the falling rent sinks into place, the rising one climbs out from behind the towers */}
            <dl className="mt-[5svh] grid grid-cols-2 gap-4 md:gap-14">
              <div className="flex flex-col-reverse justify-end">
                <dt className="scrub scrub-fade mt-2 text-[15px] text-ink/75 md:text-[17px]" style={w(0.5, 0.1)}>New apartment leases</dt>
                <dd className={`${number} text-ink`} style={w(0.36, 0.24, { transform: "translateY(calc((1 - var(--e)) * -4.5svh))", opacity: "var(--e)" })}>−6.3%</dd>
              </div>
              <div className="flex flex-col-reverse justify-end">
                <dt className="scrub scrub-fade mt-2 text-[15px] text-ink/75 md:text-[17px]" style={w(0.58, 0.1)}>Renewals</dt>
                <dd className={`${number} text-brown`} style={w(0.34, 0.34, { transform: "translateY(calc((1 - var(--e)) * 62svh))" })}>+4.9%</dd>
              </div>
            </dl>
            <p className="scrub scrub-fade mt-3 text-[12.5px] text-ink/70" style={w(0.6, 0.1)}>Median rent in October 2026 against a year before. Ejari contracts via DXBinteract.</p>
          </div>

          <div className="pointer-events-none absolute bottom-[calc(44svh-max(112vw,125svh)*0.383)] left-1/2 aspect-[2400/960] w-[max(112vw,125svh)] will-change-transform" style={row(34, 13, 0.1)}>
            <Image src="/solutions/city-mid.webp" alt="" fill sizes="max(112vw, 125vh)" />
          </div>
          <div className="pointer-events-none absolute bottom-[-2svh] left-1/2 aspect-[2400/520] w-[max(150vw,140svh)] will-change-transform" style={row(62, 30, 0.22)}>
            <Image src="/solutions/city-near.webp" alt="" fill sizes="max(150vw, 140vh)" />
          </div>
        </div>
      }
    >
      {/* the length of the scroll */}
      <div className="h-[235svh]" />
    </Scene>
  );
}
