"use client";
import { useEffect, type RefObject } from "react";

// Where the reader is among a section's steps, 0 to n-1, as they scroll. Used by MillLine and ScreenWalk (svasamm#154).
// It rests on each step for a while and moves between them; with prefers-reduced-motion it jumps from step to step.
export function useSteps(root: RefObject<HTMLElement | null>, draw: (t: number, at: number) => void, phoneLine: number) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const steps = [...el.querySelectorAll<HTMLElement>("[data-step]")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0;
    const run = () => {
      id = 0;
      // The line a step must reach to be the one: the middle on a desk; on a phone lower, as the picture has the top.
      const mid = innerHeight * (innerWidth <= 860 ? phoneLine : 0.5), c = steps.map((s) => { const r = s.getBoundingClientRect(); return r.top + r.height / 2; });
      let t = steps.length - 1;
      if (mid <= c[0]) t = 0;
      else for (let i = 0; i < c.length - 1; i++) if (mid < c[i + 1]) { t = i + (mid - c[i]) / (c[i + 1] - c[i]); break; }
      const i = Math.floor(t), f = Math.min(1, Math.max(0, (t - i - 0.3) / 0.4)), at = Math.round(t);
      draw(still ? at : i + f * f * (3 - 2 * f), at);
    };
    const ask = () => { if (!id) id = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); cancelAnimationFrame(id); };
  }, [root, draw, phoneLine]);
}
