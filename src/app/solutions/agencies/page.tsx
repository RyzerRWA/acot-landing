import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import AgencyHouse from "@/components/solutions/AgencyHouse";
import CableCars from "@/components/solutions/CableCars";
import InView from "@/components/solutions/InView";
import SaleSplit from "@/components/solutions/SaleSplit";
import TeamWalk from "@/components/solutions/TeamWalk";
import { Closing, Cta, d } from "@/components/solutions/parts";
import { AGENCY_SIGNUP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "ACOT for agencies: one plan, with a seat for each broker",
  description: "Give your brokers investor leads and a CRM on one plan, and see the team’s leads, deals and commission in one place.",
};

export default function AgenciesPage() {
  return (
    <main className="bg-cream">
      <Navbar />

      <AgencyHouse />

      <TeamWalk />

      <CableCars />

      {/* golden skyline banner: the money line. The Burj Khalifa stands taller than the card. */}
      <InView className="px-3 py-14 md:px-5 md:pb-20 md:pt-[max(9rem,24svh)]">
        <div className="rise-view relative mx-auto flex min-h-[680px] max-w-[1840px] md:min-h-[clamp(520px,68svh,680px)] md:items-center">
          <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-night md:rounded-[36px]">
            <Image src="/skyline/sky.webp" alt="" fill sizes="100vw" className="object-cover object-[50%_40%]" />
          </div>
          {/* clipped to the card on three sides, open at the top */}
          <div className="pointer-events-none absolute inset-0 overflow-x-clip [clip-path:inset(-400px_0_0_0_round_0_0_28px_28px)] md:[clip-path:inset(-400px_0_0_0_round_0_0_36px_36px)]">
            <div className="rise-tower absolute bottom-[-4%] left-[-94%] aspect-[1672/941] w-[230%] md:left-[81%] md:-ml-[calc(var(--h)*1.127)] md:h-[var(--h)] md:w-auto md:[--h:calc(clamp(520px,68svh,680px)*1.26)]">
              <Image src="/skyline/skyline.webp" alt="" fill sizes="(min-width: 768px) 1530px, 230vw" />
            </div>
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-[28px] md:rounded-[36px]">
            <Image src="/skyline/mist.webp" alt="" width={2000} height={667} sizes="110vw" className="rise-mist absolute -bottom-[14%] -left-[5%] w-[110%] max-w-none" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,28,22,0.85),transparent_75%)] md:bg-[linear-gradient(90deg,rgba(40,28,22,0.88),rgba(40,28,22,0.45)_45%,transparent_70%)]" />
          </div>
          <div className="relative w-full px-7 py-14 md:px-16 md:py-16">
            <div className="md:max-w-[48%]">
              <h2 className="t-h2 text-white">
                <span className="c-clip block" style={d(0.25)}>Commission comes</span>{" "}
                <span className="c-clip block text-[#f6d9bd]" style={d(0.4)}>to the agency first.</span>
              </h2>
              <p className="c-fade t-lead mt-6 max-w-md text-white/85" style={d(0.55)}>
                Once ACOT approves the deal, the advance goes to the bank account you set. You pay your broker their split and mark it paid, so they see it too.
              </p>
            </div>
          </div>
        </div>
      </InView>

      <SaleSplit />

      <div className="h-10 md:h-14" />
      <Closing role="Agencies" lines={["Bring your brokers", "onto one plan."]} body="Sign up as the owner. ACOT approves your account, checks your ORN with Dubai Land Department, and then you choose a plan.">
        <Cta href={AGENCY_SIGNUP_URL}>Create agency account</Cta>
      </Closing>
      <Footer />
    </main>
  );
}
