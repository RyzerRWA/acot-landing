"use client";

import { useEffect, useRef } from "react";

/** Sources for a film that has a lighter `-small` copy for phones. */
export function PhoneFirst({ src }: { src: string }) {
  return (
    <>
      <source media="(max-width: 767px)" src={`${src}-small.mp4`} type="video/mp4" />
      <source src={`${src}.mp4`} type="video/mp4" />
    </>
  );
}

/** A silent background loop that plays only while it is on screen, so it costs nothing elsewhere on the page. */
export default function LoopVideo(props: React.ComponentProps<"video">) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      // a refused play() (low-power mode) leaves the poster up
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} muted loop playsInline preload="metadata" aria-hidden {...props} />;
}
