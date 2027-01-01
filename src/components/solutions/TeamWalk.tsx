"use client";

import Image from "next/image";
import { usePin } from "./usePin";

// A walk past four buildings, one for each step from adding a broker to their first listing.
// Rules: ACOT-BACKEND agency.service.ts addAgent, seatStartFor; property-claim and agent-listing agencyReview.

// x: the middle of the building in the drawing, top: just above its roof, both in %
const STOPS = [
  { name: "Add", x: 15.7, top: 21, title: "Add a broker.", body: "Type their email and their BRN. Once the licence is checked, they get a link to join.", facts: ["Their seat is held while they decide", "A manager who doesn’t sell needs no seat"] },
  { name: "Check", x: 38.2, top: 11, title: "We check the licence.", body: "ACOT looks up the BRN at Dubai Land Department before the invite goes out.", facts: ["They must be registered under your ORN", "Another office has them? We tell you which one"] },
  { name: "Leads", x: 61.8, top: 25, title: "Leads come in.", body: "Each selling seat gets its own investor leads every month. You see who claims them and who doesn’t.", facts: ["Already on a plan of their own? The seat starts when that month ends", "Nobody pays for the same month twice"] },
  { name: "Approve", x: 85.3, top: 25, title: "You approve first.", body: "A broker adds a project or land. It comes to you or a manager before it goes to ACOT.", facts: ["Saying no? Give a reason, so they can fix it", "Once ACOT approves it, all your brokers can share it"] },
];
const Q = "var(--q, 0)";
const size = "max(120vw, 430vh)";
// the building of each step is in the middle of the screen halfway through that step
const along = `(${STOPS[0].x} + (${Q} * ${STOPS.length} - 0.5) * 23.2)`;

export default function TeamWalk() {
  const { ref, step, go } = usePin(STOPS.length);
  return (
    <section ref={ref} className="relative h-[460svh] bg-[linear-gradient(#f3ece2,#f7f3ec)]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-3 px-6 pt-[8svh] sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:px-0">
          <h2 className="t-h2 text-ink">From new broker <span className="block text-brown">to first listing.</span></h2>
          <div className="relative">
            {STOPS.map((s, i) => (
              <div key={s.name} aria-hidden={i !== step} className={`transition-[opacity,transform] duration-500 ${i ? "absolute inset-x-0 top-0" : ""} ${i === step ? "" : i < step ? "-translate-x-10 opacity-0" : "translate-x-10 opacity-0"}`}>
                <h3 className="text-[clamp(1.4rem,2.3vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">{s.title}</h3>
                <p className="t-lead mt-2 text-ink/75">{s.body}</p>
                <ul className="mt-2 grid gap-1 border-l-2 border-[#6a73d8] pl-4 text-[14px] leading-snug text-ink/85 lg:mt-4 lg:text-[16px]">{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 aspect-[5000/850] w-[var(--w)] will-change-transform [--w:max(120vw,341svh)] sm:[--w:max(120vw,430svh)] lg:[--w:max(120vw,370svh)]" style={{ transform: `translate3d(clamp(100vw - var(--w), 50vw - var(--w) * ${along} / 100, 0px), 0, 0)` }}>
          <Image src="/solutions/walk-town.webp" alt="A drawn street with a gatehouse, a domed hall, a house with wind towers and a triple arch" fill sizes={size} />
          <div className="absolute inset-0 origin-bottom" style={{ transform: `translate3d(calc((0.5 - ${Q}) * 14vw), 0, 0) scale(1.1)` }}>
            <Image src="/solutions/walk-front.webp" alt="" fill sizes={size} />
          </div>
          {STOPS.map((s, i) => (
            <button key={s.name} type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`absolute z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center text-[14px] font-semibold transition-colors duration-500 lg:text-[17px] ${i === step ? "text-[#4a53b8]" : "text-ink/60 hover:text-ink"}`} style={{ left: `${s.x}%`, top: `${s.top}%` }}>
              {s.name}<span className={`mt-1 w-px bg-current transition-[height] duration-700 ${i === step ? "h-5 lg:h-8" : "h-2"}`} aria-hidden />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
