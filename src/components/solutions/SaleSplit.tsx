"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import Scene from "./Scene";
import { FilmCopy, w } from "./parts";

// How ACOT settles an agency's deal (ACOT-BACKEND agency-share.sql.ts, agency_plans): ACOT pays the agency the
// plan's advance (80% here) and keeps the rest; the broker's share is counted on the full commission.

const ADVANCE = 80;

// The building is 20 bays long, 5% of the commission each. Where the wall after each share meets the ground, in % of
// the drawing's width (projected from the 3D model).
const WALL: Record<number, number> = { 0: 12.7, 30: 38.5, 35: 42.3, 40: 46, 45: 49.5, 50: 53, 55: 56.3, 60: 59.5, 65: 62.7, 80: 71.5 };
const SHARES = [30, 35, 40, 45, 50, 55, 60, 65];
/** Everything to the right of a wall, following the two setbacks up the front. */
const rightOf = (share: number) => {
  const x = WALL[share];
  const [low, high] = [64.6 - (x - 38.5) * 0.065, 44.2 + (x - 38.5) * 0.027];
  return `polygon(${x - 2.6}% 0, ${x - 2.6}% ${high}%, ${x - 1.3}% ${high}%, ${x - 1.3}% ${low}%, ${x}% ${low}%, ${x}% 100%, 100% 100%, 100% 0)`;
};

/** The pencil drawing, played by the Scene's scroll; every frame is a keyframe. */
function Drawing() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    const section = v.closest("section")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seek = () => {
      if (!v.duration) return;
      const t = (reduced ? 1 : Math.min(Number(section.style.getPropertyValue("--p")) / 0.6, 1)) * (v.duration - 0.04);
      if (Math.abs(v.currentTime - t) > 0.03) v.currentTime = t;
    };
    const watch = new MutationObserver(seek);
    watch.observe(section, { attributeFilter: ["style"] });
    v.addEventListener("loadedmetadata", seek);
    seek();
    return () => {
      watch.disconnect();
      v.removeEventListener("loadedmetadata", seek);
    };
  }, []);
  return <video ref={ref} src="/solutions/split-house.mp4" muted playsInline preload="auto" className="size-full" aria-hidden />;
}

export default function SaleSplit() {
  const [share, setShare] = useState(50) /* the split a new agency starts with */;
  const parts = [
    { name: "Your broker", pct: share, from: 0, film: "broker", tone: "#d98a4e", note: "Set for each broker, or for one deal" },
    { name: "Your agency", pct: ADVANCE - share, from: share, film: "agency", tone: "#7376dc", note: "What stays with the agency" },
    { name: "ACOT", pct: 100 - ADVANCE, from: ADVANCE, film: "acot", tone: "#6d6878", note: "Depends on your plan" },
  ];
  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointermove" && !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    if (e.type === "pointerdown") e.currentTarget.setPointerCapture(e.pointerId);
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    setShare(SHARES.reduce((a, b) => (Math.abs(WALL[b] - x) < Math.abs(WALL[a] - x) ? b : a)));
  };

  return (
    <Scene
      run={1.3}
      lead={0.7}
      className="bg-[#f3ece2]"
      film={
        <div className="flex h-full flex-col px-6 pb-5 pt-8 sm:px-10 md:pb-8 md:pt-[max(2.5rem,7svh)] lg:px-16">
          <div className="relative z-10 min-h-[200px] sm:min-h-[170px] lg:min-h-[150px]">
            <FilmCopy at={0} lines={["You set the split.", "We keep the record."]} className="left-0 top-0" />
            <p className="scrub scrub-fade absolute left-0 top-[100px] max-w-md text-[15px] leading-relaxed text-ink/70 sm:top-[110px] lg:left-auto lg:right-0 lg:top-2 lg:max-w-[22rem] lg:text-[17px]" style={w(0.08, 0.12)}>The whole building is the commission. Drag the line to share it out. When you mark a broker as paid, they see it too.</p>
          </div>

          <div className="relative -ml-[calc(6vw+1.5rem)] mt-auto aspect-[2.1] w-[122vw] max-w-none shrink-0 cursor-ew-resize touch-pan-y select-none sm:mx-auto sm:w-[min(94vw,calc((100svh-320px)*2.1))] lg:-mt-[10svh]" onPointerDown={drag} onPointerMove={drag}>
            <div className="absolute inset-0 isolate">
              <Drawing />
              {parts.map((p, i) => (
                <div key={p.name} className="scrub absolute inset-0" style={w(0.6 + i * 0.1, 0.12, { opacity: "var(--e)" })}>
                  <div className="role-split absolute inset-0" style={i ? { clipPath: rightOf(p.from) } : undefined}>
                    <Image src={`/solutions/split-${p.film}.webp`} alt={i ? "" : "A pencil drawing of a terraced building, coloured in three parts: your broker, your agency and ACOT"} fill sizes="(min-width: 640px) 92vw, 122vw" draggable={false} />
                  </div>
                </div>
              ))}
              {/* warms the white sheet to the page's paper */}
              <div className="absolute -inset-px bg-[#f3ece2] mix-blend-multiply" />
            </div>
            <div className="scrub scrub-fade pointer-events-none absolute inset-0" style={w(0.84, 0.12)}>
              {parts.map((p) => <span key={p.name} className="role-split absolute top-[90%] -translate-x-1/2 text-[clamp(1.05rem,min(3vw,4.3svh),2.5rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums" style={{ left: `${(WALL[p.from] + (WALL[p.from + p.pct] ?? 82.1)) / 2}%`, color: p.tone === "#d98a4e" ? "#a85f29" : p.tone }} aria-hidden>{p.pct}%</span>)}
              <input type="range" min={30} max={65} step={5} value={share} onChange={(e) => setShare(+e.target.value)} aria-label="Broker's share of the commission" aria-valuetext={`${share}% to the broker, ${ADVANCE - share}% to the agency`} className="peer absolute left-1/2 top-1/2 size-px opacity-0" />
              <span className="role-split absolute bottom-[9%] top-[64%] w-px bg-ink/60" style={{ left: `${WALL[share]}%` }} aria-hidden />
              <span className="role-split absolute top-[70%] grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-cream shadow-[0_12px_30px_rgba(40,25,15,0.35)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-brown md:size-14" style={{ left: `${WALL[share]}%` }} aria-hidden><MoveHorizontal className="size-6" /></span>
            </div>
          </div>

          <div className="scrub scrub-fade relative z-10 mt-auto" style={w(0.86, 0.12)}>
            <dl className="grid gap-x-10 gap-y-2 sm:grid-cols-3">
              {parts.map((p) => (
                <div key={p.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 border-t-2 pt-2 sm:block md:pt-3" style={{ borderColor: p.tone }}>
                  <dt className="text-[15px] font-semibold text-ink md:text-[19px]">{p.name}</dt>
                  <dd className="text-right text-[13px] text-ink/70 sm:text-left md:text-[15px]">{p.note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[12px] leading-snug text-ink/60">For new homes from a developer that your broker sells on their own, on a plan that pays your agency 80%. Change a split later and closed deals keep the old one.</p>
          </div>
        </div>
      }
    >
      <div className="h-[240svh]" />
    </Scene>
  );
}
