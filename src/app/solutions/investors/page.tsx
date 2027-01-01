import type { Metadata } from "next";
import { Bell } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Checks from "@/components/solutions/Checks";
import InView from "@/components/solutions/InView";
import MeetAgent from "@/components/solutions/MeetAgent";
import RentCity from "@/components/solutions/RentCity";
import YieldTower from "@/components/solutions/YieldTower";
import { Closing, Cta, d, quietButton, Title } from "@/components/solutions/parts";
import { APP_URL, INVESTOR_SIGNUP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "ACOT for investors: Dubai prices, rents and net yields",
  description: "Check a Dubai asking price, work out what the rent leaves after costs, and follow the projects you save.",
};

const ALERTS = [
  ["Median sale price moved", "Against the day you saved it"],
  ["Handover moved", "The expected date has changed"],
  ["An agent wants to help", "You choose whether to reply"],
];

export default function InvestorsPage() {
  return (
    <main className="bg-cream">
      <Navbar />

      {/* a tower as tall as the best area's rent, coloured up to the rent of the area you pick */}
      <YieldTower />

      <InView className="overflow-x-clip bg-[linear-gradient(#f3ece2,#f7f3ec_45%)] px-3 py-20 md:px-10 md:py-24 lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-8 px-3 md:mb-10 md:px-0"><Title lines={["Is it a fair price?", "What would it earn?"]} /></div>
          <div className="travel origin-bottom" style={{ "--y": "16svh", "--r": "24deg" } as React.CSSProperties}><Checks /></div>
        </div>
      </InView>

      <RentCity />

      <InView className="overflow-x-clip px-6 py-20 sm:px-10 md:py-28 lg:px-16 lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
        <div className="mx-auto grid w-full max-w-6xl lg:items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="drift">
            <Title lines={["Save a project.", "Hear when it changes."]} />
            <p className="c-fade t-lead mt-5 max-w-md text-ink/70" style={d(0.3)}>ACOT tells you when something moves from the day you saved it. You can compare up to four side by side.</p>
            <div className="c-fade mt-7" style={d(0.4)}><Cta href={`${APP_URL}/listings`}>Browse projects</Cta></div>
          </div>
          <div>
            <ul className="border-t border-brown/20">
              {ALERTS.map(([title, body], i) => (
                <li key={title} className="travel flex items-center gap-5 border-b border-brown/20 py-6 lg:py-9" style={{ "--x": `${14 + i * 8}vw` } as React.CSSProperties}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brown text-white"><Bell className="size-5" aria-hidden /></span>
                  <span><span className="block text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-snug tracking-[-0.02em]">{title}</span><span className="text-[15px] text-ink/65">{body}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </InView>

      <InView className="overflow-x-clip bg-[linear-gradient(#f7f3ec,#ece4d8_40%,#ece4d8_60%,#f7f3ec)] px-3 py-20 sm:px-10 md:py-28 lg:px-16 lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-10 grid gap-5 px-3 sm:px-0 md:mb-14 lg:grid-cols-[auto_minmax(0,24rem)] lg:items-end lg:justify-between">
            <Title lines={["Agents can offer help.", "The choice is yours."]} />
            <p className="c-fade t-lead text-ink/70" style={d(0.3)}>An agent sends you an introduction. The chat opens only if you accept.</p>
          </div>
          <MeetAgent />
        </div>
      </InView>

      <div className="h-14 md:h-20" />
      <Closing role="Investors" lines={["Know the number", "before you buy."]} body="A free account keeps your questions and watches the projects you save.">
        <Cta href={INVESTOR_SIGNUP_URL}>Create free account</Cta>
        <a href={`${APP_URL}/property-intelligence`} target="_blank" rel="noopener" className={quietButton}>Try 5 questions free</a>
      </Closing>
      <Footer />
    </main>
  );
}
