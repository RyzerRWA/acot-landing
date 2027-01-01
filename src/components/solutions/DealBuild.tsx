"use client";

import Image from "next/image";
import { usePin } from "./usePin";

// A deal as a building: each stage of the CRM (acout-frontend modules/crm/lib/stages.ts) finishes two more floors.
// Four drawings of one model: frame, finished, crane and trees, so the crane and trees can move at their own depth.

const STAGES: { name: string; title: string; body: string; facts: [string, string][] }[] = [
  { name: "New", title: "You claim the lead.", body: "It costs one credit, and the lead stays with you. ACOT sends the person your introduction with your licence.", facts: [
    ["You see", "Their budget, the area they want and what the home is for"],
    ["They have", "7 days to answer you"],
    ["No answer?", "Send a new introduction"],
  ] },
  { name: "Contacted", title: "They say yes.", body: "The lead moves here by itself and the chat opens. You don’t update anything.", facts: [
    ["You now see", "Their full name, email and phone"],
    ["You can", "Chat in ACOT, call or email"],
    ["ACOT keeps", "Every message, note and stage in one history"],
  ] },
  { name: "Viewing", title: "You show the home on video.", body: "Pick a day and a time in ACOT. It makes the video call and sends the invite to you both.", facts: [
    ["Before", "A reminder one day ahead, and again one hour ahead"],
    ["After", "A task to ask what they thought"],
    ["Liked it?", "Make the offer from the same lead"],
  ] },
  { name: "Offer made", title: "You send the offer.", body: "Type the price, attach the home and add a note. It arrives in their chat as a card.", facts: [
    ["They", "Accept it right there in the chat"],
    ["The price", "Is fixed once they accept, so nobody can change it later"],
    ["From here", "The deal only moves forward, unless it is lost"],
  ] },
  { name: "ACOT review", title: "ACOT checks the papers.", body: "You upload the documents and the commission the developer pays, then submit the sale.", facts: [
    ["Contract", "The signed sale agreement (SPA)"],
    ["Identity", "Their passport or Emirates ID"],
    ["Payment", "Proof that they paid"],
    ["Transfer", "The NOC or title deed"],
  ] },
  { name: "Won", title: "The sale is approved.", body: "Only ACOT can mark a sale as won. Once it is, it stays won.", facts: [
    ["You get", "Your share within 24 hours"],
    ["Your level", "This sale counts towards a bigger share"],
    ["Needs a fix?", "ACOT sends it back with a note first"],
  ] },
];
// where each pair of floors ends in the drawing, in % from its top
const level = (i: number) => 93 - (i + 1) * 9.2;
const Q = "var(--q, 0)";

export default function DealBuild() {
  const { ref, step, go } = usePin(STAGES.length);
  const won = step === STAGES.length - 1;
  const layer = "(min-width: 1024px) 100vh, 130vw";
  return (
    <section ref={ref} className="relative h-[520svh] bg-[linear-gradient(#f7f3ec,#efe3d5_50%,#f3ece2)]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="relative z-10 mx-auto h-full w-full max-w-6xl px-6 pt-[6svh] sm:px-10 lg:px-0 lg:pt-[9svh]">
          <h2 className="t-h2 text-ink">Every stage, <span className="text-brown lg:block">one step closer.</span></h2>
          <div className="relative mt-3 lg:mt-[6svh] lg:max-w-[28rem]">
            {STAGES.map((s, i) => (
              <div key={s.name} aria-hidden={i !== step} className={`transition-[opacity,transform] duration-500 ${i ? "absolute inset-x-0 top-0" : ""} ${i === step ? "" : i < step ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0"}`}>
                <h3 className="text-[clamp(1.5rem,2.6vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">{s.title}</h3>
                <p className="t-lead mt-2 max-w-md text-ink/75 lg:mt-3">{s.body}</p>
                <dl className="mt-3 max-w-md lg:mt-6">
                  {s.facts.map(([term, text]) => (
                    <div key={term} className="grid grid-cols-[6.25rem_1fr] gap-3 border-t border-brown/20 py-1.5 text-[13.5px] leading-snug lg:grid-cols-[7.5rem_1fr] lg:py-[min(2svh,1.1rem)] lg:text-[17px]">
                      <dt className="font-semibold text-brown">{term}</dt><dd className="text-ink/85">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute -bottom-[2svh] left-1/2 aspect-square w-[min(125vw,46svh)] -translate-x-[58%] sm:w-[min(100vw,62svh)] lg:left-[71%] lg:w-[min(100svh,66vw)] lg:-translate-x-1/2">
          {/* the crane stands further back, and leaves when the sale is won */}
          <div className="absolute inset-0 transition-[opacity,translate] duration-1000" style={{ opacity: won ? 0 : 1, translate: won ? "-12% -4%" : "0 0", transform: `translate3d(calc((${Q} - 0.5) * -3%), calc((0.5 - ${Q}) * 5%), 0)` }}>
            <Image src="/solutions/deal-crane.webp" alt="" fill sizes={layer} />
          </div>
          <Image src="/solutions/deal-frame.webp" alt="" fill sizes={layer} />
          <Image src="/solutions/deal-done.webp" alt={`A drawn building, finished up to the stage ${STAGES[step].name}.`} fill sizes={layer} className="transition-[clip-path] duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ clipPath: `inset(${won ? 0 : level(step)}% 0 0 0)` }} />
          <div className="absolute inset-0" style={{ transform: `translate3d(calc((${Q} - 0.5) * 5%), 0, 0) scale(calc(1 + ${Q} * 0.05))`, transformOrigin: "50% 92%" }}>
            <Image src="/solutions/deal-front.webp" alt="" fill sizes={layer} />
          </div>
          <ol aria-label="Stages of a deal">
            {STAGES.map((s, i) => (
              <li key={s.name} className="absolute left-[76.5%] -translate-y-1/2" style={{ top: `${level(i)}%` }}>
                <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`flex items-center gap-2 whitespace-nowrap py-1 text-[12px] transition-colors duration-500 sm:text-[15px] ${i === step ? "font-semibold text-ink" : i < step ? "text-brown" : "text-ink/55 hover:text-ink"}`}>
                  <span className={`h-px bg-current transition-[width] duration-700 ${i === step ? "w-3 sm:w-12" : "w-2 sm:w-5"}`} aria-hidden />{s.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
