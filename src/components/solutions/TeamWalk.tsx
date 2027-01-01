"use client";

import Image from "next/image";
import { usePin } from "./usePin";

// From adding a broker to their first listing: one drawn object per step, each with a part that moves as you scroll.
// Rules: ACOT-BACKEND agency.service.ts addAgent, seatStartFor; property-claim and agent-listing agencyReview.

const Q = "var(--q, 0)";
/** How far you are through step i, 0 to 1. */
const t = (i: number, from = 0, len = 1) => `clamp(0, (${Q} * 4 - ${i + from}) / ${len}, 1)`;

// layers are drawn by one camera, so they line up; style moves a layer within its step
const STEPS: { name: string; title: string; body: string; facts: string[]; alt: string; layers: { src: string; style?: React.CSSProperties }[] }[] = [
  { name: "Add", title: "Add a broker.", body: "Type their email and their BRN. Once the licence is checked, they get a link to join.", facts: ["Their seat is held while they decide", "A manager who doesn’t sell needs no seat"],
    alt: "An invitation card rising out of an envelope", layers: [
      { src: "add-back" }, { src: "add-card", style: { transform: `translateY(calc(3% - ${t(0, 0.1, 0.6)} * 17%))` } }, { src: "add-front" }] },
  { name: "Check", title: "We check the licence.", body: "ACOT looks up the BRN at Dubai Land Department before the invite is sent.", facts: ["They must be registered under your ORN", "Another office has them? We tell you which one"],
    alt: "A magnifying glass moving across a broker’s licence", layers: [
      { src: "check-base" }, { src: "check-lens", style: { transform: `translate(calc(${t(1, 0.2, 0.55)} * 33%), calc(${t(1, 0.2, 0.55)} * -1%))` } }] },
  { name: "Leads", title: "Leads come in.", body: "Each selling seat gets its own leads every month. You see who claims them and who doesn’t.", facts: ["Already on a plan of their own? The seat starts when that month ends", "Nobody pays for the same month twice"],
    alt: "A phone with messages coming out of it", layers: [
      { src: "leads-base" },
      { src: "leads-one", style: { transform: `scale(calc(0.3 + 0.7 * ${t(2, 0.2, 0.25)}))`, opacity: t(2, 0.2, 0.12), transformOrigin: "50% 40%" } },
      { src: "leads-two", style: { transform: `scale(calc(0.3 + 0.7 * ${t(2, 0.42, 0.25)}))`, opacity: t(2, 0.42, 0.12), transformOrigin: "50% 65%" } }] },
  { name: "Approve", title: "You approve first.", body: "A broker adds a project or land. It comes to you or a manager before it goes to ACOT.", facts: ["Saying no? Give a reason, so they can fix it", "Once ACOT approves it, all your brokers can share it"],
    alt: "A rubber stamp leaving a tick on a listing", layers: [
      // down onto the paper, then up again to show the tick
      { src: "ok-base" }, { src: "ok-stamp", style: { transform: `translate(calc(${t(3, 0.55, 0.3)} * var(--aside)), calc((${t(3, 0.15, 0.25)} - 1 - ${t(3, 0.55, 0.3)}) * var(--lift)))` } }] },
];
/** Which object is in the middle: each one holds still, then hands over to the next. */
const middle = `(${t(0, 0.8, 0.4)} + ${t(1, 0.8, 0.4)} + ${t(2, 0.8, 0.4)})`;
const size = "(min-width: 1024px) 70vh, 100vw";

export default function TeamWalk() {
  const { ref, step, go } = usePin(STEPS.length);
  return (
    <section ref={ref} className="relative h-[460svh] bg-[linear-gradient(#f3ece2,#f7f3ec)]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-3 px-6 pt-[8svh] sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:px-0">
          <h2 className="t-h2 text-ink">From new broker <span className="block text-brown">to first listing.</span></h2>
          <div className="relative">
            {STEPS.map((s, i) => (
              <div key={s.name} aria-hidden={i !== step} className={`transition-[opacity,transform] duration-500 ${i ? "absolute inset-x-0 top-0" : ""} ${i === step ? "" : i < step ? "-translate-x-10 opacity-0" : "translate-x-10 opacity-0"}`}>
                <h3 className="text-[clamp(1.4rem,2.3vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">{s.title}</h3>
                <p className="t-lead mt-2 text-pretty text-ink/75">{s.body}</p>
                <ul className="mt-2 grid gap-1 border-l-2 border-[#6a73d8] pl-4 text-[14px] leading-snug text-ink/85 lg:mt-4 lg:text-[16px]">{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>

        <ol className="absolute inset-x-0 bottom-[3svh] h-[min(100vw,56svh)] [--aside:15%] [--gap:88vw] [--lift:16%] sm:h-[min(100vw,68svh)] lg:h-[70svh] lg:[--aside:24%] lg:[--gap:46vw] lg:[--lift:10%]">
          {STEPS.map((s, i) => (
            <li key={s.name} className="absolute bottom-0 left-1/2 aspect-square h-full will-change-transform" style={{ transform: `translate3d(calc(-50% + (${i} - ${middle}) * var(--gap)), 0, 0)` }}>
              <div className={`absolute inset-0 transition-opacity duration-700 ${i === step ? "" : "opacity-45"}`}>
                {s.layers.map((l, n) => <Image key={l.src} src={`/solutions/step-${l.src}.webp`} alt={n ? "" : s.alt} fill sizes={size} style={l.style} />)}
              </div>
              <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`absolute bottom-0 left-1/2 -translate-x-1/2 px-4 py-2 text-[15px] font-semibold transition-colors duration-500 lg:text-[19px] ${i === step ? "text-[#4a53b8]" : "text-ink/60 hover:text-ink"}`}>{s.name}</button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
