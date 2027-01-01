import Image from "next/image";
import { BROKER_SIGNUP_URL } from "@/lib/site";
import { Cta, delay, glass, HeroTitle, w } from "./parts";
import Scene from "./Scene";

// The rule every ACOT lead follows, as a door: a person's details stay behind it until they accept the broker
// (ACOT-BACKEND contact-visibility.pure.ts). Modelled and rendered for this page; the two leaves are real 3D in CSS.

const at = (s: number, len: number) => `clamp(0, calc((var(--p) - ${s}) / ${len}), 1)`;
const fade = (from: number, to: number) => ({ "--in": at(from, 0.1), "--out": at(to, 0.08), opacity: "calc(var(--in) * (1 - var(--out)))", transform: "translateY(calc((1 - var(--in)) * 40px - var(--out) * 40px))" }) as React.CSSProperties;

function Leaf({ right }: { right?: boolean }) {
  return (
    <div className={`absolute bottom-[12.8%] h-[41.5%] w-[8.45%] ${right ? "left-1/2 -scale-x-100" : "right-1/2"}`} style={{ perspective: "900px", perspectiveOrigin: "100% 50%" }}>
      <div className="absolute inset-0 origin-left will-change-transform" style={{ transform: `rotateY(calc(${at(0.4, 0.26)} * 82deg))` }}>
        <Image src="/solutions/door-leaf.webp" alt="" fill sizes="20vw" loading="eager" />
        <div className="absolute inset-0 bg-[#2a1a12]" style={{ opacity: `calc(${at(0.4, 0.26)} * 0.45)` }} />
      </div>
    </div>
  );
}

export default function BrokerDoor() {
  return (
    <Scene
      run={2.1}
      film={
        <div className="relative h-full bg-[linear-gradient(#f3e6d6,#f7f3ec_70%)]">
          {/* what is behind the door */}
          <div className="absolute inset-x-0 bottom-[min(-14svh,62svh-46vw)] top-[8svh] origin-[50%_72%] will-change-transform" style={{ transform: `scale(calc(1 + ${at(0.4, 0.6)} * 0.16))` }}>
            <Image src="/solutions/door-garden.webp" alt="" fill sizes="(max-width: 767px) 90vh, (min-aspect-ratio: 16/10) 100vw, 160vh" loading="eager" className="object-cover object-bottom" />
          </div>

          {/* the front of the house: slides to the middle, then you walk through it */}
          <div className="absolute bottom-0 left-1/2 w-[max(239svh,142vw)] [--from:0vw] [--start:0.9] lg:[--from:21vw] lg:[--start:1]" style={{ aspectRatio: "3200 / 1500", transform: `translateX(calc(-50% + (1 - ${at(0.02, 0.3)}) * var(--from)))` }}>
            <div className="absolute inset-0 origin-bottom" style={{ transform: `scale(calc(var(--start) + ${at(0.02, 0.3)} * (1 - var(--start))))` }}>
              <div className="absolute inset-0 origin-[50%_60%] will-change-transform motion-reduce:transform-none!" style={{ "--z": at(0.55, 0.37), transform: "scale(calc(1 + var(--z) * var(--z) * 4.6))", opacity: `calc(1 - ${at(0.86, 0.07)})` } as React.CSSProperties}>
                <Leaf /><Leaf right />
                <Image src="/solutions/door-wall.webp" alt="A pencil drawing of a tall arched front door." fill sizes="(max-width: 767px) 120vh, max(239vh, 142vw)" loading="eager" fetchPriority="high" />
              </div>
            </div>
          </div>
          {/* bare paper under the opening words */}
          <div className="absolute inset-0 bg-[linear-gradient(#f7f3ec_48%,rgba(247,243,236,0.9)_56%,transparent_68%)] lg:bg-[linear-gradient(rgba(247,243,236,0.94)_7%,transparent_15%),linear-gradient(90deg,#f7f3ec_34%,rgba(247,243,236,0.88)_44%,transparent_60%)]" style={{ opacity: `calc(1 - ${at(0.06, 0.16)})` }} />

          <div className={`absolute inset-x-5 top-[11svh] p-5 lg:inset-x-auto lg:left-[5vw] lg:top-[30svh] lg:w-[min(25rem,27vw)] lg:p-7 ${glass}`} style={fade(0.22, 0.5)}>
            <h2 className="text-[clamp(1.6rem,2.4vw,2.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">First, the door is closed.</h2>
            <p className="t-lead mt-3 text-ink/75">You see what they are looking for, but only the first 3 letters of their name. You send an introduction with your licence.</p>
          </div>

          <div className="absolute inset-x-5 top-[8svh] text-center lg:top-[6svh]" style={{ ...w(0.84, 0.14), opacity: at(0.84, 0.12), transform: `translateY(calc((1 - ${at(0.84, 0.14)}) * 50px))` }}>
            <h2 className="t-h2 text-ink">They say yes. <span className="block text-brown">The door opens.</span></h2>
            <p className="t-lead mx-auto mt-3 max-w-xl text-ink/80">Now you have their full name, email and phone, and you can chat.</p>
          </div>
        </div>
      }
    >
      <div className="h-svh min-h-[600px] px-6 pt-24 sm:px-10 lg:flex lg:flex-col lg:justify-center lg:px-16 lg:pt-10">
        <div className="lg:max-w-[40vw]">
          <HeroTitle small lines={["Meet people who", "are ready to talk."]} />
          <p className="e-settle-up t-lead mt-4 max-w-md text-ink/75 lg:mt-5" style={delay(0.4)}>They are already asking ACOT about Dubai property. Claim one, introduce yourself, and run the whole sale in one place.</p>
          <div className="e-settle-up mt-6 lg:mt-8" style={delay(0.5)}><Cta href={BROKER_SIGNUP_URL}>Create broker account</Cta></div>
        </div>
      </div>
      <div className="h-[235svh]" />
    </Scene>
  );
}
