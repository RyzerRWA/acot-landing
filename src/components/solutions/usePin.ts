"use client";

import { useEffect, useRef, useState } from "react";
import { scrubber } from "@/lib/scrub";

/** Progress through a tall section with a sticky stage: --q (0→1) on the pieces that read it, and the step it is in. */
export function usePin(steps: number) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current!;
    let frame = 0;
    const move = scrubber(el, "--q");
    const read = () => {
      frame = 0;
      const at = Math.min(Math.max(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight), 0), 1);
      move(at);
      setStep(Math.min(Math.floor(at * steps), steps - 1));
    };
    const ask = () => (frame ||= requestAnimationFrame(read));
    read();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, [steps]);

  const go = (i: number) => {
    const el = ref.current!;
    scrollTo({ top: el.offsetTop + ((i + 0.5) / steps) * (el.offsetHeight - innerHeight), behavior: "smooth" });
  };
  return { ref, step, go };
}
