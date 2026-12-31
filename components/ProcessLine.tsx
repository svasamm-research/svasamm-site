"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DEPT } from "@/lib/departments";
import type { SpotName } from "@/lib/iso";
import { beltLine, spotOf } from "@/lib/machines";
import { plant } from "@/lib/plant";
import { PROCESSES, type ProcessId } from "@/lib/processes";

// How the work runs, and who knows (Mithun, 31 Dec 2026, svasamm#156). The floor is drawn on top; the camera goes from
// machine to machine. Under it stand the eight departments: the one that records the step lights up, then those that see it.
// The lot's paper fills itself in. It moves by itself until somebody touches it; Pause stops it. Every word of every
// process is in the HTML; reduced motion and the approved pictures (--still) show step one and move only on a press.
const ORDER: SpotName[] = ["sales", "purchase", "quality", "stores", "production", "dispatch", "people", "accounts"];
const REST = 4600;

export default function ProcessLine({ title, ids, level = 2 }: { title: string; ids: ProcessId[]; level?: 2 | 3 }) {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [at, setAt] = useState(0);
  const [run, setRun] = useState(false);
  const mine = useRef(false); // a reader has chosen
  const steps = PROCESSES[ids[n]].steps;
  const line = useMemo(() => ({ __html: beltLine((k) => { const d = plant(k); return PROCESSES[ids[n]].steps.map((s) => d[s.m]); }) }), [ids, n]);
  const [cx, cy] = spotOf(at);
  const H = `h${level}` as "h2", S = `h${level + 1}` as "h3";

  useEffect(() => {
    const el = root.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || getComputedStyle(el).getPropertyValue("--still")) return;
    const io = new IntersectionObserver(([e]) => { setRun(e.isIntersecting && !mine.current); }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!run) return;
    // The approved pictures switch --still on after the page has loaded, so it is asked again here.
    if (getComputedStyle(root.current!).getPropertyValue("--still")) { setRun(false); setAt(0); return; }
    const id = setTimeout(() => {
      // Once through and it rests on the first step (Mithun, 31 Dec 2026, svasamm#160); Play gives another round.
      if (at + 1 === steps.length) { setAt(0); setRun(false); mine.current = true; } else setAt(at + 1);
    }, REST);
    return () => clearTimeout(id);
  }, [run, at, steps.length]);

  // Once a reader chooses, it is theirs: the line never moves by itself again.
  const hold = () => { setRun(false); mine.current = true; };
  const pick = (i: number) => { hold(); setAt(i); };

  return (
    <div className={`pl${run ? "" : " rest"}`} ref={root} data-process={ids[n]} style={{ "--g": PROCESSES[ids[n]].g } as React.CSSProperties}>
      <div className="sv-wrap">
        <div className="pl-head">
          <H>{title}</H>
          <div className="pl-tabs" hidden={ids.length < 2} role="tablist" aria-label="Kinds of work">
            {ids.map((id, i) => (
              <button key={id} id={`pl-t-${id}`} type="button" role="tab" aria-selected={i === n} aria-controls={`pl-${id}`} tabIndex={i === n ? 0 : -1} data-evt="Process Click" data-evt-loc={id}
                onClick={() => { hold(); setN(i); setAt(0); }}
                onKeyDown={(e) => {
                  const j = e.key === "ArrowRight" ? (i + 1) % ids.length : e.key === "ArrowLeft" ? (i + ids.length - 1) % ids.length : -1;
                  if (j < 0) return;
                  e.preventDefault(); hold(); setN(j); setAt(0); document.getElementById(`pl-t-${ids[j]}`)?.focus();
                }}>{PROCESSES[id].name}</button>
            ))}
          </div>
        </div>
        <div className="pl-body">
          <div className="pl-stage">
            <div className="pl-floor">
              <svg viewBox="-300 -250 600 470" aria-hidden="true"><g className="pl-cam" style={{ transform: `translate(${-cx}px, ${-cy}px)` }} data-on={at} dangerouslySetInnerHTML={line} /></svg>
              <div className="ml-slip pl-slip" aria-hidden="true">
                <strong>{PROCESSES[ids[n]].lot}</strong>
                <dl>{steps.map((s, i) => s.s && <div key={i} className={i > at ? "wait" : i === at ? "now" : ""}><dt>{s.s[0]}</dt><dd>{s.s[1]}</dd></div>)}</dl>
              </div>
              <button type="button" className="fx-stop pl-stop" data-evt="Animation Control" data-evt-loc={`${ids[n]}: ${run ? "pause" : "play"}`} onClick={() => { if (run) hold(); else { mine.current = false; setRun(true); } }}>{run ? "Pause" : "Play"}</button>
            </div>
            <div className="pl-depts" aria-hidden="true">
              {ORDER.map((d) => (
                <div key={d} className={steps[at].d === d ? "own" : steps[at].to?.includes(d) ? "see" : ""} style={{ "--c": DEPT[d].color } as React.CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
                  <img src={`/art/${d}.svg`} alt="" width={300} height={292} loading="lazy" /><b>{DEPT[d].name}</b>
                </div>
              ))}
            </div>
          </div>
          {ids.map((id, i) => (
            <ol key={id} id={`pl-${id}`} role="tabpanel" aria-labelledby={`pl-t-${id}`} hidden={i !== n} className="pl-steps">
              {PROCESSES[id].steps.map((s, j) => {
                const on = i === n && j === at;
                return (
                  <li key={s.h} className={on ? "on" : ""} style={{ "--c": DEPT[s.d].color } as React.CSSProperties}>
                    <S><button type="button" aria-expanded={on} data-evt="Process Step" data-evt-loc={`${id}: ${j + 1}`} onClick={() => pick(j)}><i>{j + 1}</i>{s.h}</button></S>
                    <div><div>
                      <p>{s.p}</p>
                      <p className="pl-rec"><b>{DEPT[s.d].name}</b> {s.r}{s.to?.length ? <span> {s.to.map((d) => DEPT[d].name).join(" and ")} {s.to.length > 1 ? "see" : "sees"} it too.</span> : null}</p>
                    </div></div>
                  </li>
                );
              })}
            </ol>
          ))}
        </div>
      </div>
    </div>
  );
}
