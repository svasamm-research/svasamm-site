"use client";

import { useCallback, useRef } from "react";
import type { Walk } from "@/lib/screen-walks";
import type { ScreenCurrency } from "@/lib/screen-currency";
import { DEPT } from "@/lib/departments";
import ScreenImage from "./ScreenImage";
import { useSteps } from "./useSteps";

// The product on a laptop that stays put while the story scrolls past (svasamm#154): the screen changes with each step
// and moves in on the figure being spoken of. A lorry on the road below shows how far the story has come.
export default function ScreenWalk({ walk, pin }: { walk: Walk; pin?: ScreenCurrency }) {
  const root = useRef<HTMLDivElement>(null);
  // Where a phone has cuts of its own (Mithun, 26 Dec 2026), it shows them whole: no moving in, no ring.
  const cut = walk.steps.every((s) => s.screen.phone);
  const draw = useCallback((t: number, at: number) => {
    const el = root.current!;
    el.querySelectorAll("[data-shot]").forEach((s, i) => s.classList.toggle("on", i === at));
    el.querySelectorAll("[data-stop]").forEach((s, i) => s.classList.toggle("on", i <= at));
    el.style.setProperty("--t", String(t / (walk.steps.length - 1)));
  }, [walk]);
  useSteps(root, draw, cut ? 0.78 : 0.7);
  return (
    <section data-section="screens" id="pp-screens" className="sw">
      <div className="sv-wrap"><h2>{walk.title}</h2><p className="sw-note">{walk.note}</p></div>
      <div className={`sv-wrap sw-grid${cut ? " sw-cut" : ""}`} ref={root}>
        <ol>{walk.steps.map((s, i) => <li key={s.h} data-step={i}><div><h3>{s.h}</h3><p>{s.p}</p></div></li>)}</ol>
        <div className="sw-pin">
          <div className="sw-top">
            <div className="sw-lap">
              {walk.steps.map((s, i) => {
                const [x, y, w, h, near] = s.zoom, k = Math.max(1.001, Math.min(near, 95 / Math.max(w, h))); // the ring always fits
                // Zoom about the point that keeps the ringed part inside the glass.
                const ox = Math.min(100, Math.max(0, ((x + w / 2) * k - 50) / (k - 1))), oy = Math.min(100, Math.max(0, ((y + h / 2) * k - 50) / (k - 1)));
                return (
                  <div key={s.h} data-shot={i} className={i ? undefined : "on"} style={{ "--k": k, transformOrigin: `${ox}% ${oy}%` } as React.CSSProperties}>
                    <ScreenImage screen={s.screen} pin={pin} alt={s.screen.caption} loading={i ? "lazy" : "eager"} />
                    <i style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} />
                  </div>
                );
              })}
            </div>
            <div className="sw-base" aria-hidden="true" />
          </div>
          <div className="sw-road" aria-hidden="true">
            {walk.steps.map((s, i) => <span key={s.stop} data-stop={i} className={i ? undefined : "on"} style={s.dept && ({ "--c": DEPT[s.dept].color } as React.CSSProperties)}>{s.stop}</span>)}
            <svg viewBox="0 0 64 36"><g stroke="#0b1b2b" strokeWidth="2.5" strokeLinejoin="round"><path d="M2 4h38v22H2z" fill="#2ed3a2" /><path d="M40 11h12l9 8v7H40z" fill="#fff" /><path d="M45 14h6l5 5H45z" fill="#8fb6fb" /><circle cx="13" cy="28" r="6" fill="#0b1b2b" /><circle cx="49" cy="28" r="6" fill="#0b1b2b" /></g></svg>
          </div>
        </div>
      </div>
    </section>
  );
}
