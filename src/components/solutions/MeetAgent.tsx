"use client";

import { useState } from "react";
import { BadgeCheck, CalendarCheck, Check, IdCard, LockKeyhole } from "lucide-react";

// The introduction as the app shows it (acout-frontend BrokerChatDrawer), and what the agent may see of you on either
// side of your answer (ACOT-BACKEND contact-visibility.pure.ts). Rules only: no example people.

const AGENT = [
  { icon: IdCard, name: "Broker card number" },
  { icon: BadgeCheck, name: "Dubai Land Department rank" },
  { icon: CalendarCheck, name: "Licence end date" },
];
// what it is, before you accept, after you accept
const YOU: [string, string, string][] = [
  ["What you’re looking for", "Shown", "Shown"],
  ["Your name", "First 3 letters", "Full name"],
  ["Your email", "First 3 letters", "Full email"],
  ["Your phone number", "Hidden", "Shown"],
  ["Chat with you", "Closed", "Open"],
];

export default function MeetAgent() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const yes = answer === "yes";
  const choice = "flex-1 whitespace-nowrap rounded-full px-5 py-3.5 text-[15px] font-medium transition-colors";
  return (
    // the two sides come from either edge and meet
    <div className="grid lg:grid-cols-2">
      <div style={{ "--x": "-22vw" } as React.CSSProperties} className="travel rounded-t-[28px] shadow-[0_40px_90px_-40px_rgba(111,75,57,0.55)] lg:rounded-l-[28px] lg:rounded-tr-none flex flex-col bg-white p-6 sm:p-9 lg:p-11">
        <h3 className="text-[15px] font-medium text-brown">What you see</h3>
        <p className="mt-2 text-balance text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.03em]">An agent wants to help with your search.</p>
        <p className="mt-6 text-[15px] text-ink/70">Check who they are first:</p>
        <ul className="mt-3 grid gap-3">
          {AGENT.map(({ icon: Icon, name }) => (
            <li key={name} className="flex items-center gap-3.5 text-[17px] font-medium"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f4e9df] text-brown"><Icon className="size-5" aria-hidden /></span>{name}</li>
          ))}
        </ul>
        <div className="mt-auto pt-9">
          <p className="text-[15px] text-ink/70">Press one to see what changes for the agent.</p>
          <div className="mt-3 flex gap-2.5" role="group" aria-label="Your answer">
            <button type="button" aria-pressed={yes} onClick={() => setAnswer("yes")} className={`${choice} bg-brown text-cream hover:bg-brown-dark`}>Accept and chat</button>
            <button type="button" aria-pressed={answer === "no"} onClick={() => setAnswer("no")} className={`${choice} border ${answer === "no" ? "border-ink bg-ink text-cream" : "border-brown/25 hover:bg-cream"}`}>Decline</button>
          </div>
        </div>
      </div>

      <div style={{ "--x": "22vw" } as React.CSSProperties} className="travel rounded-b-[28px] shadow-[0_40px_90px_-40px_rgba(111,75,57,0.55)] lg:rounded-r-[28px] lg:rounded-bl-none bg-night p-6 text-white sm:p-9 lg:p-11" aria-live="polite">
        <h3 className="text-[15px] font-medium text-[#f0d9c4]">What the agent sees</h3>
        <p className="mt-2 text-balance text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.03em]">{yes ? "You said yes. Now you can talk." : answer ? "You said no. Nothing more is shared." : "Your search, not your contact details."}</p>
        <dl className="mt-6">
          {YOU.map(([what, before, after], i) => {
            const open = i === 0 || yes;
            return (
              <div key={what} className="flex items-center justify-between gap-4 border-t border-white/15 py-4">
                <dt className="text-[15px] text-white/75 sm:text-[16px]">{what}</dt>
                <dd key={String(open)} className={`flex items-center gap-2 text-right text-[15px] font-semibold sm:text-[17px] ${open ? "text-white" : "text-white/75"} ${i && yes ? "role-pop" : ""}`}>
                  {yes ? after : before}{open ? <Check className="size-4 shrink-0 text-[#f3c9a4]" aria-hidden /> : <LockKeyhole className="size-4 shrink-0 text-white/50" aria-hidden />}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
