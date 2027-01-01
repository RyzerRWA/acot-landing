"use client";

import Image from "next/image";
import { usePin } from "./usePin";

// Moving a lead between brokers: everything that travels with it (ACOT-BACKEND agency.service.ts moveLeads, removeMember).

const CABINS = ["Open tasks", "Upcoming meetings", "The chat", "Deals not yet approved"];
const Q = "var(--q, 0)";
const during = (from: number, len: number) => `clamp(0, (${Q} - ${from}) / ${len}, 1)`;
const size = "max(100vw, 120vh)";
const LEAVES = "Remove a broker and you choose who gets their open leads. If they leave on their own, the leads come to you. Either way, the seat is free at once.";

export default function CableCars() {
  const { ref } = usePin(1);
  return (
    <section ref={ref} className="relative h-[300svh] bg-[linear-gradient(#f7f3ec,#f0e4d7_60%,#f7f3ec)]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="relative z-10 mx-auto max-w-3xl px-6 pt-[7svh] sm:text-center">
          <h2 className="t-h2 text-ink">Move a lead. <span className="block text-brown">The work goes with it.</span></h2>
          <p className="t-lead mt-3 text-ink/75">Someone is away, or has too many? Give the lead to another broker.</p>
          <p className="t-lead mt-3 text-pretty text-ink/75 lg:hidden">{LEAVES}</p>
        </div>

        <div className="absolute bottom-0 left-1/2 aspect-[2880/1350] w-[max(100vw,120svh)] sm:w-[max(100vw,150svh)] lg:w-[max(100vw,120svh)] -translate-x-1/2">
          <ul className="absolute inset-0 will-change-transform" style={{ transform: `translate3d(calc((${during(0.04, 0.36)} + ${during(0.64, 0.34)} - 1) * 56%), 0, 0)` }}>
            {CABINS.map((c, i) => (
              <li key={c} className="absolute top-[29.2%] w-[8.4%] -translate-x-1/2 text-center" style={{ left: `${50 + (1.5 - i) * 8.9}%` }}>
                <Image src="/solutions/cable-cabin.webp" alt="" width={560} height={616} sizes="(min-width: 1024px) 12vw, 110px" className="w-full" />
                <span className="mx-auto block text-[11.5px] sm:text-[14px] font-semibold leading-tight text-ink lg:text-[15px]">{c}</span>
              </li>
            ))}
          </ul>
          <Image src="/solutions/cable-towers.webp" alt="Two drawn buildings joined by a cable. Cabins carry the work across." fill sizes={size} className="pointer-events-none" />
          {["Broker who is away", "Broker who takes over"].map((t, i) => (
            <span key={t} className="absolute top-[32.5%] hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3.5 py-1 text-[14px] font-semibold text-ink shadow-[0_6px_20px_rgba(40,25,15,0.25)] lg:block" style={{ left: i ? "85%" : "15%" }}>{t}</span>
          ))}
          <p className="absolute left-1/2 top-[61%] hidden w-[29%] -translate-x-1/2 text-center text-[clamp(14px,1.2vw,19px)] leading-snug text-ink/80 lg:block" style={{ opacity: during(0.34, 0.1) }}>{LEAVES}</p>
        </div>
      </div>
    </section>
  );
}
