import AskForm from "./AskForm";
import LoopVideo from "@/components/LoopVideo";
import { ORB_VIDEO } from "@/lib/media";

// Board hero: left-aligned headline + search (fastshot entrance), glass orb video on the right (nexa-talent).
const delay = (s: number) => ({ animationDelay: `${s}s` });

export default function Hero() {
  return (
    <section className="relative flex min-h-svh w-full flex-col overflow-hidden bg-[#f1eff6]">
      {/* orb sits right of the copy on desktop; the video's left edge fades into the page */}
      <div className="pointer-events-none absolute inset-0 md:left-[22%] md:w-full">
        <LoopVideo src={ORB_VIDEO} autoPlay className="h-full w-full object-cover" />
        <div className="absolute inset-y-0 -left-px hidden w-[28%] bg-[linear-gradient(90deg,#f1eff6,rgba(241,239,246,0))] md:block" />
      </div>

      <div className="hero-recede relative z-10 flex w-full flex-1 flex-col justify-center px-6 pt-28 pb-16 sm:px-10 lg:px-16">
        <h1
          className="e-focus t-display max-w-[13ch] text-ink"
          style={delay(0.3)}
        >
          Dubai real estate.
          <br />
          <span className="text-brown">Beyond guesswork.</span>
        </h1>

        <p
          className="e-settle-up t-lead mt-5 max-w-md text-ink/75"
          style={delay(0.48)}
        >
          Sale prices, rents and yields for Dubai, with sources.
        </p>

        <AskForm placeholder="Ask about prices, rents or yields in Dubai" />
      </div>
    </section>
  );
}
