"use client";

import { useCallback, useMemo, useRef } from "react";
import { millLine, spotOf, type MillId } from "@/lib/machines";
import { useSteps } from "./useSteps";

// One lot through one mill (Mithun, 31 Dec 2026, svasamm#154): the machines stay on the screen while the reader scrolls,
// the camera moves along the belt, and the lot's slip fills in line by line. Every word and figure is in the HTML
// before any script; the script only moves the camera and holds back the lines not reached yet.
export type Slip = [at: number, label: string, value: string, kind?: "out" | "gone"];

export default function MillLine({ id, steps, slip, title }: { id: MillId; steps: { h: string; p: string }[]; slip: Slip[]; title: string }) {
  const root = useRef<HTMLDivElement>(null);
  const line = useMemo(() => ({ __html: millLine(id) }), [id]);
  const draw = useCallback((t: number, at: number) => {
    const el = root.current!;
    const i = Math.floor(t), a = spotOf(i), b = spotOf(i + 1), f = t - i;
    el.querySelector("[data-cam]")!.setAttribute("transform", `translate(${-(a[0] + (b[0] - a[0]) * f)} ${-(a[1] + (b[1] - a[1]) * f)})`);
    el.querySelectorAll("[data-m]").forEach((m) => m.classList.toggle("on", Number(m.getAttribute("data-m")) === at));
    el.querySelectorAll("[data-step]").forEach((s, n) => s.classList.toggle("past", n < at));
    const rows = [...el.querySelectorAll<HTMLElement>("[data-at]")], got = rows.filter((r) => Number(r.dataset.at) <= at);
    rows.forEach((r) => { r.classList.toggle("wait", !got.includes(r)); r.classList.toggle("now", Number(r.dataset.at) === at); });
  }, []);
  useSteps(root, draw, 1);
  return (
    <div className="ml-line" ref={root} data-mill={id}>
      <div className="ml-line-stage">
        <svg viewBox="-330 -300 660 600" aria-hidden="true"><g data-cam="" dangerouslySetInnerHTML={line} /></svg>
        <div className="ml-slip">
          <strong>{title}</strong>
          <dl>{slip.map(([at, l, v, k]) => <div key={l} data-at={at} className={k}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
      <ol className="ml-line-steps">
        {steps.map((s, i) => <li key={s.h} data-step={i}><div><h3>{s.h}</h3><p>{s.p}</p></div></li>)}
      </ol>
    </div>
  );
}
