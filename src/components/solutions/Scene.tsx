"use client";

import { useEffect, useRef } from "react";
import { scrubber } from "@/lib/scrub";

/**
 * A film that stays on screen while the page scrolls over it, like Skyline and FindProperty on the landing page.
 * JS eases --p (0→1) over the first `run` screens of scroll (starting `lead` screens before it pins); .scrub elements in `film` map it to their own
 * windows (globals.css).
 */
export default function Scene({ id, run = 1.5, lead = 0, film, className = "", children }: {
  id?: string;
  run?: number;
  lead?: number;
  film: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let frame = 0;

    const target = () => Math.min(Math.max((innerHeight * lead - section.getBoundingClientRect().top) / (innerHeight * (run + lead)), 0), 1);
    const move = scrubber(section, "--p");
    const render = () => {
      move(current);
      section.dataset.p = current.toFixed(4); // for a film that is a video (SaleSplit)
    };
    const tick = () => {
      const goal = target();
      current += (goal - current) * (reduced ? 1 : 0.12);
      if (Math.abs(goal - current) < 0.0005) current = goal;
      render();
      frame = current === goal ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => (frame ||= requestAnimationFrame(tick));

    current = target();
    render();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [run, lead]);

  return (
    <section ref={ref} id={id} className={`relative ${className}`} style={{ "--p": 0 } as React.CSSProperties}>
      <div className="sticky top-0 h-svh overflow-hidden">{film}</div>
      {/* lets taps through to the callouts in the film, except on its own content */}
      <div className="pointer-events-none relative z-10 -mt-[100svh] [&>*>*]:pointer-events-auto">{children}</div>
    </section>
  );
}
