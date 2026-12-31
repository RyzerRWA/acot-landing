import Image from "next/image";
import { APP_URL } from "@/lib/site";

// Board section 08: brand + one-line description left, three link columns right, legal bar below.
// Links point at real places where they exist (page sections, the app); the rest go to the app's
// home until those pages exist.

const COLUMNS = [
  {
    title: "Product",
    links: [
      ["Why ACOT", "#why"],
      ["Explore features", "#research"],
      ["Deep research", `${APP_URL}/property-intelligence`],
      ["For buyers", "#buyers"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["Investors", "#roles"],
      ["Brokers", "#roles"],
      ["Agencies", "#roles"],
      ["Sign in", `${APP_URL}/login`],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Dubai Land Department", "https://dubailand.gov.ae"],
      ["Market reports", "https://dxbinteract.com/market-reports"],
      ["Create an account", `${APP_URL}/signup`],
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="bg-[#f7f3ec] px-3 pb-6 md:px-5">
      <div className="mx-auto max-w-[1840px] rounded-[28px] border border-brown/10 bg-white/55 md:rounded-[36px]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-12 pt-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)] md:px-10 md:pt-16">
          <div className="md:border-r md:border-brown/10 md:pr-12">
            <a
              href="#"
              aria-label="ACOT home"
              className="flex items-center gap-3"
            >
              <Image src="/acot-logo.png" alt="" width={28} height={24} />
              <span className="text-[22px] font-bold tracking-[-0.02em] text-ink">
                ACOT
              </span>
              <span className="h-6 w-px bg-ink/15" />
              <span className="text-[9px] font-medium leading-[1.15] tracking-[0.14em] text-ink/55">
                PROPERTY
                <br />
                INTELLIGENCE
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-ink/65">
              AskACOT.ai is Dubai&apos;s property intelligence platform, turning
              official data, market signals and AI research into clear, trusted
              answers for real estate decisions.
            </p>
            <a
              href={`${APP_URL}/property-intelligence`}
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-brown py-2.5 pl-5 pr-4 text-[14px] font-medium text-cream transition-colors hover:bg-brown-dark"
            >
              Ask ACOT
              <span
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden
              >
                →
              </span>
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3"
          >
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] font-semibold text-ink">{c.title}</p>
                <ul className="mt-4 space-y-3">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(href.startsWith("https://") &&
                        !href.startsWith(APP_URL)
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="text-[14px] text-ink/60 transition-colors hover:text-brown"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-brown/10 px-6 py-6 text-[12.5px] text-ink/45 md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            © 2026 AskACOT.ai (ACOT). All rights reserved.
          </p>
          <p>
            Market figures: Dubai Land Department records via DXBinteract and
            Property Monitor.
          </p>
        </div>
      </div>
    </footer>
  );
}
