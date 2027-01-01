import Image from "next/image";
import Link from "next/link";
import { APP_URL, PRIVACY_URL, SIGNUP_URL, TERMS_URL } from "@/lib/site";

// Board section 08: brand + one-line description left, three link columns right, legal bar below.
// Links point at real places where they exist (page sections, the app); the rest go to the app's
// home until those pages exist.

const COLUMNS = [
  {
    title: "Product",
    links: [
      ["Our data", "/#why"],
      ["See example answers", "/#research"],
      ["AskACOT", `${APP_URL}/property-intelligence`],
      ["Sign in", `${APP_URL}/login`],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["Investors", "/solutions/investors"],
      ["Brokers", "/solutions/brokers"],
      ["Agencies", "/solutions/agencies"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Dubai Land Department", "https://dubailand.gov.ae"],
      ["Market reports on DXBinteract", "https://dxbinteract.com/market-reports"],
      ["Create free account", SIGNUP_URL],
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="bg-[#f7f3ec] px-3 pb-6 md:px-5">
      <div className="mx-auto max-w-[1840px] rounded-[28px] border border-brown/10 bg-white/55 md:rounded-[36px]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-12 pt-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)] md:px-10 md:pt-16">
          <div className="md:border-r md:border-brown/10 md:pr-12">
            <Link
              href="/"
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
            </Link>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-ink/65">
              AskACOT is a Dubai property research tool by ACOT, turning
              official records and market data into clear answers with sources.
            </p>
            <a
              href={`${APP_URL}/property-intelligence`}
              target="_blank"
              rel="noopener"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-brown py-2.5 pl-5 pr-4 text-[14px] font-medium text-cream transition-colors hover:bg-brown-dark"
            >
              Try 5 questions free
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
                      <Link
                        href={href}
                        {...(href.includes("/property-intelligence") ||
                        (href.startsWith("https://") && !href.startsWith(APP_URL))
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="text-[14px] text-ink/60 transition-colors hover:text-brown"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-brown/10 px-6 py-6 text-[12.5px] text-ink/55 md:px-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p>
              © 2026 ACOT Global Forfaiting Services LLC · Office 2205, Iris Bay
              Tower, Business Bay, Dubai ·{" "}
              <a
                href="mailto:support@askacot.ai"
                className="underline underline-offset-2 transition-colors hover:text-brown"
              >
                support@askacot.ai
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={TERMS_URL}
                className="transition-colors hover:text-brown"
              >
                Terms
              </a>
              <a
                href={PRIVACY_URL}
                className="transition-colors hover:text-brown"
              >
                Privacy
              </a>
            </div>
          </div>
          <p className="text-[12px] text-ink/45">
            AI answers can be wrong. This is not investment advice. Example
            market data last updated 21 Dec 2026. Sources: Dubai Land Department
            records via DXBinteract and Property Monitor.
          </p>
        </div>
      </div>
    </footer>
  );
}
