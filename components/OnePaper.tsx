"use client";

import { useCallback, useMemo, useRef } from "react";
import { DEPT } from "@/lib/departments";
import { PAPER } from "@/lib/home-stories";
import { loads, restOf, road } from "@/lib/one-paper";
import { useSteps } from "./useSteps";

// "One thing happens. The rest follows." (Mithun, 31 Dec 2026, svasamm#155: "follow one paper as you scroll"). The factory
// fills the screen and stays; the reader's scroll drives one load down the road. The department it reaches opens, the big
// figure changes, and the paper fills itself in. All words are in the HTML before any script. The colour is the department's.
export default function OnePaper({ title }: { title: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const street = useMemo(() => ({ __html: road(PAPER) }), []);
  const load = useMemo(() => ({ __html: loads() }), []);
  const draw = useCallback((t: number, at: number) => {
    const el = root.current!, i = Math.min(Math.floor(t), PAPER.length - 1), j = Math.min(i + 1, PAPER.length - 1), f = t - i;
    const a = restOf(i), b = restOf(j);
    el.querySelector("[data-cam]")!.setAttribute("transform", `translate(${-(a[0] + (b[0] - a[0]) * f)} ${-(a[1] + (b[1] - a[1]) * f)})`);
    el.style.setProperty("--g", DEPT[PAPER[at].d].color);
    const o = restOf(0);
    el.querySelector("[data-pile]")!.setAttribute("transform", `translate(${-o[0]} ${-o[1] - Math.abs(Math.sin(f * Math.PI * 3)) * 9})`);
    el.querySelectorAll("[data-load]").forEach((l, n) => { (l as SVGElement).style.display = n === at ? "" : "none"; });
    el.querySelectorAll("[data-m]").forEach((m, n) => m.classList.toggle("on", n === at && Math.abs(t - at) < 0.25));
    el.querySelector("[data-kg]")!.textContent = Math.round(PAPER[i].kg + (PAPER[j].kg - PAPER[i].kg) * f).toLocaleString("en-US");
    el.querySelectorAll("[data-step]").forEach((s, n) => s.classList.toggle("past", n < at));
    el.querySelectorAll<HTMLElement>("[data-at]").forEach((r, n) => { r.classList.toggle("wait", n > at); r.classList.toggle("now", n === at); });
  }, []);
  useSteps(root, draw, 1);
  // How far people follow the load: each stop once, counted by components/Tracker.tsx from data-count.
  return (
    <div className="op" ref={root} style={{ "--g": DEPT.purchase.color } as React.CSSProperties}>
      <div className="sv-wrap op-head"><h2>{title}</h2></div>
      <div className="ml-line op-line">
        <div className="ml-line-stage op-stage">
          <div className="op-kg" aria-hidden="true"><span data-kg="">1,000</span> kg</div>
          <svg viewBox="-330 -300 660 600" aria-hidden="true">
            <g data-cam="" dangerouslySetInnerHTML={street} />
            <g data-pile="" dangerouslySetInnerHTML={load} />
          </svg>
          <a className="op-skip" href="#next" data-evt="Story Skip" data-evt-loc="one paper">Skip this ↓</a>
          <div className="ml-slip op-slip">
            <strong>One lorry, one paper</strong>
            <dl>{PAPER.map((s, i) => <div key={s.d} data-at={i} style={{ "--c": DEPT[s.d].color } as React.CSSProperties}><dt>{s.row[0]}<small>{DEPT[s.d].name}</small></dt><dd>{s.row[1]}</dd></div>)}</dl>
          </div>
        </div>
        <ol className="ml-line-steps">
          {PAPER.map((s, i) => (
            <li key={s.d} data-step={i} data-dept={s.d} data-count={`one paper: ${i + 1} ${DEPT[s.d].name}`} style={{ "--c": DEPT[s.d].color } as React.CSSProperties}>
              <div><b className="op-tag">{DEPT[s.d].name}</b><h3>{s.h}</h3><p>{s.p}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
