"use client";

import Image from "next/image";
import { AGENCY_SIGNUP_URL } from "@/lib/site";
import { Cta, delay } from "./parts";
import { usePin } from "./usePin";

// The agency as a dolls' house: the front swings open and each role lights the rooms it can see.
// Access follows ACOT-BACKEND agency.service.ts: staffAgency (owner and managers), ownedAgency (owner), NO_MONEY.

const ROLES = [
  { name: "Owner", line: "Sees every room, and holds the keys to the money.", sees: ["Every broker’s leads and stages", "The commission on each deal", "What each broker is owed"], other: "Only you", closed: ["Set each broker’s split", "Choose the plan and seats", "Add the bank account"], team: "inset(42.6% 0 0 0)", money: "inset(0 0 57.4% 0)" },
  { name: "Manager", line: "Runs the team. The money room stays closed.", sees: ["Every broker’s leads and stages", "How many deals were approved", "Invites, lead moves and approvals"], other: "Doesn’t see", closed: ["Commission and splits", "What brokers earn", "Invoices and bank details"], team: "inset(42.6% 0 0 0)", money: "inset(42.6% 0 57.4% 0)" },
  { name: "Broker", line: "Sees their own room, and nobody else’s.", sees: ["Their own leads and deals", "Their own split", "What they earned, and when it was paid"], other: "Doesn’t see", closed: ["Other brokers’ leads", "Other brokers’ splits", "Other brokers’ earnings"], team: "inset(60.2% 39.06% 23.5% 50%)", money: "inset(42.6% 0 57.4% 0)" },
];
const FIRST = 2; // the scroll step where the roles begin; before it the front is opening
const Q = "var(--q, 0)";
const during = (from: number, len: number) => `clamp(0, (${Q} - ${from}) / ${len}, 1)`;
const size = "(min-width: 1024px) max(100vw, 180vh), 210vw";
const ease = "duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]";

function List({ title, items, className = "" }: { title: string; items: string[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-[14px] font-semibold text-brown lg:text-[19px]">{title}</h3>
      <ul className="mt-1 grid gap-1 text-[13px] leading-snug text-ink/80 lg:mt-3 lg:gap-2.5 lg:text-[17px]">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export default function AgencyHouse() {
  const { ref, step, go } = usePin(ROLES.length + FIRST);
  const at = Math.max(step - FIRST, 0);
  const role = ROLES[at];
  const open = step >= FIRST;
  return (
    <section ref={ref} className="relative h-[540svh] bg-[linear-gradient(#f7f3ec,#f3ece2)]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div inert={step > 0} className="absolute inset-x-0 top-[12svh] z-20 px-6 text-center" style={{ opacity: `calc(1 - ${during(0.08, 0.08)})`, transform: `translateY(calc(${during(0.06, 0.16)} * -8svh))` }}>
          <h1 className="e-focus text-[clamp(2.3rem,min(5vw,8.4svh),4.9rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink" style={delay(0.2)}>One plan for the agency. <span className="block text-brown">A seat for each broker.</span></h1>
          <p className="e-settle-up t-lead mx-auto mt-3 max-w-2xl text-ink/75" style={delay(0.4)}>Your brokers get investor leads and a CRM. You see how the team is doing.</p>
          <div className="e-settle-up mt-4 lg:mt-5" style={delay(0.5)}><Cta href={AGENCY_SIGNUP_URL}>Create agency account</Cta></div>
        </div>

        <div inert={step < 1} className="absolute inset-x-0 top-[7svh] z-20 px-6 sm:px-10 lg:top-[5svh] lg:text-center" style={{ opacity: during(0.17, 0.08), transform: `translateY(calc((1 - ${during(0.15, 0.12)}) * 6svh))` }}>
          <h2 className="t-h2 text-ink">Everyone in one house. <span className="block text-brown">Each sees their part.</span></h2>
          <div className="mt-3 inline-flex rounded-full bg-white/80 p-1 shadow-[0_8px_30px_rgba(74,49,37,0.1)] lg:mt-4" role="group" aria-label="See the agency as">
            {ROLES.map((r, i) => <button key={r.name} type="button" aria-pressed={i === at} onClick={() => go(i + FIRST)} className={`h-10 rounded-full px-5 text-[15px] font-medium transition-colors ${i === at ? "bg-brown text-cream" : "text-ink/70 hover:text-ink"}`}>{r.name}</button>)}
          </div>
          <div aria-live="polite">
            <p className="t-lead mt-2 text-ink/75 lg:mt-3">{role.line}</p>
            <div key={role.name} className="role-pop mt-3 grid grid-cols-2 gap-5 text-left lg:contents">
              <List title="Sees" items={role.sees} className="lg:absolute lg:left-[max(4vw,calc(50vw-44rem))] lg:top-[28svh] lg:w-[17rem]" />
              <List title={role.other} items={role.closed} className="lg:absolute lg:right-[max(4vw,calc(50vw-44rem))] lg:top-[28svh] lg:w-[17rem]" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-1/2 aspect-[2600/1056] w-[max(100vw,min(210vw,180svh))]" style={{ transform: `translate(-50%, calc((1 - ${during(0.05, 0.3)}) * max(4svh, 30vw - 50svh)))` }}>
          <Image src="/solutions/house-rooms.webp" alt="A drawn agency office with its front open: brokers’ rooms on three floors and a money room on top" fill sizes={size} />
          <Image src="/solutions/house-team.webp" alt="" fill sizes={size} className={`transition-[clip-path] ${ease}`} style={{ clipPath: role.team }} />
          <Image src="/solutions/house-money.webp" alt="" fill sizes={size} className={`transition-[clip-path] ${ease}`} style={{ clipPath: role.money }} />
          {/* the front, in two halves hinged at the outer walls */}
          <div className="absolute inset-0 [perspective:160vw]" style={{ opacity: `calc(1 - ${during(0.3, 0.08)})`, visibility: open ? "hidden" : undefined }} aria-hidden>
            {[0, 1].map((right) => (
              <div key={right} className="absolute inset-0 will-change-transform" style={{ clipPath: right ? "inset(0 0 0 50%)" : "inset(0 50% 0 0)", transformOrigin: right ? "72.8% 50%" : "27.2% 50%", transform: `rotateY(calc(${during(0.08, 0.28)} * ${right ? 104 : -104}deg))` }}>
                <Image src="/solutions/house-front.webp" alt="" fill sizes={size} loading="eager" />
              </div>
            ))}
          </div>
          {[{ text: at === 0 ? "Money room: open" : "Money room: closed", top: "31%", left: "50%" }, { text: at === 2 ? "Their room" : "Brokers’ rooms", top: at === 2 ? "63.5%" : "49%", left: at === 2 ? "55.5%" : "50%" }].map((t, i) => (
            <span key={i} className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-ink shadow-[0_6px_20px_rgba(40,25,15,0.25)] transition-[top,left,opacity] lg:px-3.5 lg:py-1 lg:text-[14px] ${ease} ${open ? "" : "opacity-0"}`} style={{ top: t.top, left: t.left }} aria-hidden>{t.text}</span>
          ))}
          <div className="absolute inset-0 origin-bottom" style={{ transform: `scale(calc(1 + ${during(0.05, 0.35)} * 0.5))`, opacity: `calc(1 - ${during(0.24, 0.14)})` }} aria-hidden>
            <Image src="/solutions/house-trees.webp" alt="" fill sizes={size} loading="eager" />
          </div>
        </div>
      </div>
    </section>
  );
}
