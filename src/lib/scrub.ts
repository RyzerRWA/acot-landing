/**
 * Moves a drawing video to a point between 0 and 1. It asks for each frame once and never while the last request is
 * still decoding, so a slow phone skips frames instead of queueing them. The file loads when it comes near the screen.
 */
export function scrubVideo(v: HTMLVideoElement, fps: number) {
  let at = 0;
  const seek = () => {
    if (!v.duration || v.seeking) return;
    const t = (Math.min(Math.floor(at * v.duration * fps), Math.round(v.duration * fps) - 1) + 0.5) / fps;
    if (Math.abs(v.currentTime - t) > 0.01) v.currentTime = t;
  };
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    v.preload = "auto";
  }, { rootMargin: "150% 0px" });
  near.observe(v);
  v.addEventListener("loadedmetadata", seek);
  v.addEventListener("seeked", seek);
  return {
    to(p: number) {
      at = p;
      seek();
    },
    stop() {
      near.disconnect();
      v.removeEventListener("loadedmetadata", seek);
      v.removeEventListener("seeked", seek);
    },
  };
}

/**
 * Sends a section's scroll progress (0 to 1) to the pieces that move, and only to those whose value changed. Setting it
 * once on the section looks simpler, but makes the browser restyle everything inside on every frame (about 6x slower).
 * .scrub pieces get --e, their own eased window [--s, --s + --d]; pieces that read `name` in their style get it as is.
 */
export function scrubber(section: HTMLElement, name: "--p" | "--q") {
  const windows = [...section.querySelectorAll<HTMLElement>(".scrub")].map((el) => ({
    el,
    s: Number(el.style.getPropertyValue("--s") || 0),
    d: Number(el.style.getPropertyValue("--d") || 0.1),
    last: "",
  }));
  const direct = section.querySelectorAll<HTMLElement>(`[style*="var(${name}"]`);
  let written = "";
  return (progress: number) => {
    const p = progress.toFixed(4);
    if (p === written) return;
    written = p;
    for (const x of windows) {
      const t = Math.min(Math.max((progress - x.s) / x.d, 0), 1);
      const e = (t * (2 - t)).toFixed(4);
      if (e !== x.last) x.el.style.setProperty("--e", (x.last = e));
    }
    for (const el of direct) el.style.setProperty(name, p);
  };
}
