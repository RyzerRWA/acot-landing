"use client";

import { useEffect, useRef, useState } from "react";

/** Progress through a tall section with a sticky stage: --q (0→1) on the section, and the step it is in. */
export function usePin(steps: number) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current!;
    let frame = 0;
    const read = () => {
      frame = 0;
      const q = Math.min(Math.max(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight), 0), 1);
      el.style.setProperty("--q", q.toFixed(4));
      setStep(Math.min(Math.floor(q * steps), steps - 1));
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
