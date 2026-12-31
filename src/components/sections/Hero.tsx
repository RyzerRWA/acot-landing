import { ArrowRight, Search } from "lucide-react";
import { APP_URL } from "@/lib/site";

// Board hero: left-aligned headline + search (fastshot entrance), glass orb video on the right (nexa-talent).
const VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260819_204159_7ff9da7a-093f-40db-b983-daea542669ab.mp4";

const delay = (s: number) => ({ animationDelay: `${s}s` });

export default function Hero() {
  return (
    <section className="relative flex min-h-svh w-full flex-col overflow-hidden bg-[#f1eff6]">
      {/* orb sits right of the copy on desktop; the video's left edge fades into the page */}
      <video
        src={VIDEO}
        autoPlay
        muted
        loop
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover md:left-[22%] md:w-[100%] md:[mask-image:linear-gradient(90deg,transparent,#000_28%)]"
      />

      <div className="hero-recede relative z-10 flex w-full flex-1 flex-col justify-center px-6 pt-28 pb-16 sm:px-10 lg:px-16">
        <h1
          className="e-focus t-display max-w-[13ch] text-ink will-change-[transform,opacity,filter]"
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

        <form
          action={`${APP_URL}/property-intelligence`}
          method="get"
          className="e-panel mt-8 flex w-full max-w-[520px] items-center gap-3 rounded-full bg-white/85 py-2 pr-2 pl-5 shadow-[0_18px_50px_rgba(26,26,46,0.12)] ring-1 ring-ink/5 backdrop-blur-xl will-change-[transform,opacity]"
          style={delay(0.62)}
        >
          <Search className="e-populate h-5 w-5 shrink-0 text-ink/70" style={delay(0.88)} aria-hidden />
          <label htmlFor="q" className="sr-only">
            Ask about Dubai property
          </label>
          <input
            id="q"
            name="q"
            required
            autoComplete="off"
            placeholder="Ask about prices, rents or yields in Dubai"
            className="e-populate min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink/55 sm:text-base"
            style={delay(0.88)}
          />
          <button
            type="submit"
            aria-label="Try AskACOT"
            className="e-populate grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brown text-white shadow-[0_4px_14px_rgba(139,95,73,0.35)] transition hover:bg-brown-dark active:scale-95"
            style={delay(0.94)}
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>
      </div>
    </section>
  );
}
