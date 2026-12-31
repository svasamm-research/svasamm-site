"use client";

import { useEffect, useRef, useState } from "react";
import { DEPT } from "@/lib/departments";
import { STORIES } from "@/lib/home-stories";
import type { SpotName } from "@/lib/iso";

// "One thing happens. The rest follows." (Mithun, 31 Dec 2026). The eight departments stand on one street, each with its
// own colour and building. One thing happens in one of them, and a box goes down the street to the ones that must know.
// It runs by itself until somebody picks a story. Reduced motion, no script and the approved pictures (tests/e2e/site.config.ts) show
// the first story, finished. On a phone only the story's own departments are shown, one under the other.
const PLOTS: SpotName[] = ["sales", "purchase", "quality", "stores", "people", "accounts", "dispatch", "production"];
const x = (d: SpotName) => `${((PLOTS.indexOf(d) % 4) + 0.5) * 25}%`;
const y = (d: SpotName) => (PLOTS.indexOf(d) < 4 ? "24%" : "76%");

export default function Street() {
  const map = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(9);
  const [run, setRun] = useState(0); // a press on the same story plays it again
  const mine = useRef(false);
  const steps = STORIES[n].steps;

  useEffect(() => {
    const el = map.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || getComputedStyle(el).getPropertyValue("--still")) return;
    let id: ReturnType<typeof setTimeout> | undefined, seen = false, going: Animation | undefined;
    const wait = (ms: number, f: () => void) => { id = setTimeout(f, ms); };
    const go = (i: number) => {
      if (i) setDone(i); else setDone(0);
      if (i === steps.length - 1) {
        if (!mine.current) wait(4200, () => setN((v) => (v + 1) % STORIES.length));
        return;
      }
      wait(1300, () => {
        const [a, b] = [steps[i][0], steps[i + 1][0]];
        going = box.current!.animate([{ left: x(a), top: y(a), opacity: 1 }, { left: x(a), top: "50%", opacity: 1, offset: 0.28 }, { left: x(b), top: "50%", opacity: 1, offset: 0.75 }, { left: x(b), top: y(b), opacity: 1 }], { duration: 1200, easing: "ease-in-out" });
        wait(1150, () => go(i + 1));
      });
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting;
      clearTimeout(id);
      if (seen) go(0); else going?.cancel();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { clearTimeout(id); going?.cancel(); io.disconnect(); };
  }, [n, run, steps]);

  return (
    <div className="st">
      <div className="st-ev" role="group" aria-label="What happens">
        {STORIES.map((s, i) => (
          <button key={s.when} type="button" aria-pressed={i === n} data-evt="Story Click" data-evt-loc={s.when} onClick={() => { mine.current = true; setN(i); setRun((r) => r + 1); }}>{s.when}</button>
        ))}
      </div>
      <div className="st-map" ref={map}>
        <div className="st-road" aria-hidden="true" />
        <div className="st-box" ref={box} aria-hidden="true" />
        {PLOTS.map((d) => {
          const i = steps.findIndex(([who]) => who === d);
          return (
            <div key={d} data-dept={d} className={`st-d${i >= 0 ? " in" : ""}${i >= 0 && i <= done ? " on" : ""}`} style={{ "--c": DEPT[d].color, "--n": i } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
              <img src={`/art/${d}.svg`} alt="" width={300} height={292} loading="lazy" />
              <b>{DEPT[d].name}</b>
              {i >= 0 && <p>{steps[i][1]}</p>}
            </div>
          );
        })}
      </div>
      <noscript>
        <ul>{STORIES.slice(1).map((s) => <li key={s.when}><strong>{s.when}.</strong> {s.steps.map(([d, w]) => `${DEPT[d].name}: ${w}.`).join(" ")}</li>)}</ul>
      </noscript>
    </div>
  );
}
