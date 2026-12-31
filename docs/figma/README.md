# ACOT landing — Figma reference

Source: FigJam board "ACOT Ecosystem" (FljBtc6Bwqmn5YliIq3ojo), landing mockup column at x≈4736.
`00-full-page.png` is the full mockup; the other PNGs are close-ups from the same column.

`board-flow.png` is the authoritative flow: the newer section mockups are stacked ON TOP of the older full-page
image (`00-full-page.png`), so anything they cover (e.g. "All connections, one technology") is superseded.

| # | Section (component) | Content | Motion reference (board note) | Status |
|---|---|---|---|---|
| 1 | Navbar | Logo · Why ACOT · Explore features · For Partners · For Agencies · Sign in · Join ACOT → | atlas-nav | built (board links; Partners/Agencies → #roles until those sections exist) |
| 2 | Hero | Left-aligned "Dubai real estate. *Beyond guesswork.*" + "What can I buy in Dubai?" search; glass orb on the right | fastshot (text/search reveal) + nexa-talent (orb video) | built |
| 3 | Skyline | "Every building has a story…" + 3 labels + DLD stats bar | coastal-estate (parallax, text one by one) | built |
| 4 | DeepResearch | "03 / ACOT deep research engine — From a simple question to *deep research.*", 3 chips, Ask ACOT, wave-chart landscape with Sales Price / Rental Yield / Transactions / Market Trend pins | growth-decisions | built — copy left, live ResearchConsole right (typed question, research steps, real DLD-sourced answers and charts) over aurora backdrop |
| 5 | MarketBanner | Dark "See what the market is really saying." + Explore intelligence | innovation-summit | built — wide rounded black banner, template glass-ring video, clip-up/line-grow/sheen |
| 6 | FindProperty | "For buyers & investors — Find the right property. *With market intelligence.*", 4 cards, buying-journey bar + Search Dubai Property | trustflow | built — pinned scroll-scrubbed sketch scene (find/sketch-scrub.mp4 scrubbed by scroll), glass panel with cards + journey |
| 7 | Roles + CTA | "Built for your role. From search to smart decisions." 4 role cards, then "Before you buy. Before you invest. *Ask ACOT.*" | — | built — rounded pastel card, 4 role cards + Ask ACOT CTA; generated skyline video loop (public/roles/skyline.mp4) behind it |
| 8 | Footer | Product / Company / Resources | — | built — rounded card, brand + 3 link columns + data-source line |

Theme tokens (cream, sand, brown, ink, night; Geist + Instrument Serif italic) are in `src/app/globals.css`.
