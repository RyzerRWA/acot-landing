"use client";

import { useEffect, useRef, useState } from "react";

/** A section whose c-* entrances (globals.css) play once, when it scrolls into view. */
export default function InView({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setInView(true);
      },
      // Not a share of the section: a tall one on a phone would never reach it and stay invisible.
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} data-in={inView ? "" : undefined} className={className}>
      {children}
    </section>
  );
}
