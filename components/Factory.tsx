"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ROAD, parcel, scene, stand } from "@/lib/iso";

// The home page's moving factory: one order goes from Sales to Accounts, and each department says what it now knows.
// Drawn on the server like everything else, so it is there before any script; the script only moves the parcel.
// It stands still, at Production, for prefers-reduced-motion, off screen, when paused, and for the approved pictures
// (tests set --still on .fx, tests/e2e/site.config.ts). On a phone the view follows the parcel.
const STEP = 1900;
const REST = 4;

export default function Factory() {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const clock = useRef(REST);
  const [paused, setPaused] = useState(false);
  const [at, setAt] = useState(REST);
  const drawing = useMemo(() => ({ __html: scene() }), []);

  useEffect(() => {
    const root = box.current, s = svg.current;
    if (!root || !s) return;
    const hold = s.querySelector("[data-parcel]")!, belt = s.querySelector<SVGElement>("[data-belt]")!;
    const stations = [...s.querySelectorAll("[data-st]")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (t: number) => {
      const i = Math.floor(t), away = t - i > 0.62;
      hold.innerHTML = parcel(t);
      stations.forEach((el) => el.classList.toggle("on", !away && Number(el.getAttribute("data-st")) === i));
      setAt(away ? -1 : i);
      // The phone's camera: the scene is wider than the screen, so slide it to keep the parcel in the middle.
      const spare = s.clientWidth - root.clientWidth;
      const a = stand(i)[0], b = stand(Math.min(i + 1, ROAD.length - 1))[0], f = Math.min(1, Math.max(0, (t - i - 0.5) * 2));
      const x = ((a + (b - a) * f) / 1440) * s.clientWidth - root.clientWidth / 2;
      root.style.setProperty("--cam", `${-Math.min(Math.max(x, 0), Math.max(spare, 0))}px`);
    };
    draw(clock.current);
    if (still || paused) return;
    let id = 0, last = 0, seen = true;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(root);
    const tick = (now: number) => {
      const gone = last ? Math.min(now - last, 100) : 0;
      last = now;
      if (getComputedStyle(root).getPropertyValue("--still")) { clock.current = REST; belt.style.strokeDashoffset = "0"; draw(REST); return; }
      if (seen) {
        // One round, back to Production, and it rests: a scene that never stops takes the eye from the page
        // (Mithun, 31 Dec 2026, svasamm#160). Play gives another round.
        const next = clock.current + gone / STEP, home = clock.current < REST && next >= REST;
        clock.current = home ? REST : next % ROAD.length;
        if (home) { belt.style.strokeDashoffset = "0"; draw(REST); setPaused(true); return; }
        belt.style.strokeDashoffset = String(-now / 40);
        draw(clock.current);
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, [paused]);

  return (
    <div className={`fx${paused ? " rest" : ""}`} ref={box}>
      <div className="fx-cam">
        <svg ref={svg} viewBox="0 0 1440 540" role="img" aria-label="A factory. One order goes from Sales to Purchase, Quality, Stores, Production, Dispatch and Accounts, and each department sees it." dangerouslySetInnerHTML={drawing} />
        {ROAD.map((r, i) => {
          const [x, y] = stand(i);
          const up = r.id === "production" ? 196 : r.id === "stores" ? 158 : 124;
          return (
            <div key={r.id} className={`fx-card${at === i ? " on" : ""}`} aria-hidden="true" style={{ left: `${(Math.min(Math.max(x, 100), 1340) / 1440) * 100}%`, top: `${((y - up) / 540) * 100}%` }}>
              <b>{r.card[0]}</b>{r.card[1]}
            </div>
          );
        })}
      </div>
      <button type="button" className="fx-stop" data-evt="Animation Control" data-evt-loc={`factory: ${paused ? "play" : "pause"}`} onClick={() => setPaused((p) => !p)}>{paused ? "Play" : "Pause"}</button>
    </div>
  );
}
