import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import BrokerDoor from "@/components/solutions/BrokerDoor";
import DealBuild from "@/components/solutions/DealBuild";
import InView from "@/components/solutions/InView";
import LeadScore from "@/components/solutions/LeadScore";
import ShareStreet from "@/components/solutions/ShareStreet";
import { Closing, Cta, d, Title } from "@/components/solutions/parts";
import { BROKER_SIGNUP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "ACOT for brokers: investor leads and a CRM for Dubai",
  description: "Claim investor leads that ACOT has scored out of 10, and take each one from first chat to approved sale in one CRM.",
};

export default function BrokersPage() {
  return (
    <main className="bg-cream">
      <Navbar />
      <BrokerDoor />

      <InView className="flex flex-col justify-center overflow-x-clip bg-[#f7f3ec] px-6 py-20 sm:px-10 lg:min-h-svh lg:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-12 grid gap-4 lg:mb-20 lg:grid-cols-[auto_minmax(0,24rem)] lg:items-end lg:justify-between">
            <Title lines={["Know who is serious", "before you claim."]} />
            <p className="c-fade t-lead text-ink/75" style={d(0.3)}>ACOT scores each lead from the questions they asked. Move the slider to see what a score means.</p>
          </div>
          <div className="travel origin-bottom" style={{ "--y": "16svh" } as React.CSSProperties}><LeadScore /></div>
        </div>
      </InView>

      <DealBuild />

      <ShareStreet />

      <Closing role="Brokers" lines={["Your next investor", "may already be asking."]} body="Bring your BRN. ACOT reviews every broker account, then you pick a plan.">
        <Cta href={BROKER_SIGNUP_URL}>Create broker account</Cta>
      </Closing>
      <Footer />
    </main>
  );
}
