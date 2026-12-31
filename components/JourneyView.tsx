"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Journey } from "@/lib/journeys";
import { DEPT } from "@/lib/departments";
import type { SpotName } from "@/lib/iso";
import { beltLine, spotOf } from "@/lib/machines";
import { plant, type Machine } from "@/lib/plant";
import ProductLogo from "./ProductLogo";
import Spot from "./Spot";
import { useSteps } from "./useSteps";

// For each stage: its machine, whose work it is, and its line on the slip. One government load: 250 bags of 40 kg,
// 10,000 kg of paddy, 67% of it owed as rice. ⛔ Government paddy has no butta and is never bought: no price on the slip.
const TOUR: Record<string, [Machine, SpotName, string, string]> = {
  gate: ["lorry", "purchase", "Gate pass", "raised"],
  weigh: ["bridge", "purchase", "Milling weight", "10,000 kg"],
  entry: ["desk", "purchase", "Release order", "matched"],
  qc: ["weigh", "quality", "Bags counted", "250"],
  batch: ["soak", "production", "Batch", "levy only"],
  milling: ["husk", "production", "Rice", "6,700 kg"],
  depot: ["depot", "dispatch", "Depot accepted", "6,700 kg"],
  report: ["sheet", "accounts", "Still owed", "0 kg"],
};

// A capability journey: the drawn mill and the stage's real screen stay, the stages scroll past them.
// Each stage reached is counted once as "Journey Stage" { location: <stage id> }.
export default function JourneyView({ j, fill }: { j: Journey; fill: string }) {
  const [active, setActive] = useState(j.stages[0].id);
  const seen = useRef(new Set<string>());
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const id = (e.target as HTMLElement).dataset.stage!;
          setActive(id);
          if (!seen.current.has(id)) {
            seen.current.add(id);
            const props = { site: "svasamm.com", page: location.pathname, location: id };
            window.plausible?.("Journey Stage", { props });
            window.gtag?.("event", "journey_stage", props);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    document.querySelectorAll("[data-stage]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const root = useRef<HTMLDivElement>(null);
  const shown = j.stages.find((s) => s.id === active)!;
  const line = useMemo(() => ({ __html: beltLine((k) => { const d = plant(k); return j.stages.map((s) => d[TOUR[s.id][0]]); }) }), [j]);
  const draw = useCallback((t: number, at: number) => {
    const el = root.current!, i = Math.floor(t), a = spotOf(i), b = spotOf(i + 1), f = t - i;
    el.querySelector("[data-cam]")!.setAttribute("transform", `translate(${-(a[0] + (b[0] - a[0]) * f)} ${-(a[1] + (b[1] - a[1]) * f)})`);
    el.style.setProperty("--g", DEPT[TOUR[j.stages[at].id][1]].color);
    el.querySelectorAll("[data-row]").forEach((r, n) => { r.classList.toggle("wait", n > at); r.classList.toggle("now", n === at); });
  }, [j]);
  useSteps(root, draw, 0.62);

  return (
    <>
      <section className="pp-hero-wash">
        <div className="sv-wrap sv-top" style={{ paddingBlock: "56px 48px" }}>
          <div>
            <div className="sv-light" style={{ display: "inline-block", marginBottom: 20, padding: "9px 14px", background: "#fff", border: "2px solid #0b1b2b", borderRadius: 10 }}><ProductLogo id={j.product} size={20} /></div>
            <h1 style={{ margin: "0 0 18px", maxWidth: "17ch" }}>{j.title}</h1>
            <p style={{ fontSize: 20, lineHeight: 1.55, margin: 0, maxWidth: "54ch" }}>{j.intro}</p>
          </div>
          <Spot id="dispatch" />
        </div>
      </section>

      {/* The stages (svasamm#157): the mill stays on the screen, one load goes through it, its slip fills in, and the
          real screen of each stage stands beside it. Ids are linked from Millingo's cards. Every word and picture is in the HTML. */}
      <section className="tj" ref={root} style={{ "--g": DEPT.purchase.color } as React.CSSProperties}>
        <div className="tj-in">
          <div className="tj-pin">
            <svg viewBox="-330 -250 660 500" aria-hidden="true"><g data-cam="" dangerouslySetInnerHTML={line} /></svg>
            <div className="ml-slip tj-slip" aria-hidden="true">
              <strong>One load of the government&apos;s paddy</strong>
              <dl>{j.stages.map((s) => <div key={s.id} data-row=""><dt>{TOUR[s.id][2]}</dt><dd>{TOUR[s.id][3]}</dd></div>)}</dl>
            </div>
            <figure className="jv-hold tj-screen">
              {j.stages.map((s) => <img key={s.id} src={s.screen} alt={s.alt} hidden={s.id !== shown.id} loading="lazy" />)}
              <figcaption>{shown.step} of {j.stages.length}: {shown.title}</figcaption>
            </figure>
          </div>
          <ol className="tj-steps">
            {j.stages.map((s, i) => (
              <li key={s.id} id={s.id} data-stage={s.id} data-step={i} data-on={active === s.id ? "" : undefined} style={{ "--c": DEPT[TOUR[s.id][1]].color } as React.CSSProperties}>
                <div>
                  <span className="tj-who"><b>{s.step}</b>{s.who}</span>
                  <h2>{s.title}</h2>
                  <p>{s.does}</p>
                  {s.more && <p className="tj-more">{s.more}</p>}
                  <img className="jv-inline" src={s.screen} alt={s.alt} loading="lazy" />
                  <p className="tj-rule">{s.rule}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="tj-note">{j.note} The slip&apos;s figures are a sample.</p>
      </section>

      {j.after && (
        <section style={{ padding: "88px 0 72px" }}>
          <div className="sv-wrap">
            <h2 style={{ margin: "0 0 30px" }}>{j.after.h}</h2>
            <ul className="tj-after">
              {j.after.items.map((it) => (
                <li key={it.b}><strong>{it.b}</strong> {it.t}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section style={{ padding: "0 0 88px" }}>
        <div className="sv-wrap" style={{ maxWidth: 900, textAlign: "center" }}>
          <h2 style={{ margin: "0 0 12px" }}>See your own mill&apos;s season this way</h2>
          <p className="sv-muted" style={{ fontSize: 19, margin: "0 auto 24px", maxWidth: "40em" }}>
            Send one season&apos;s paddy received and rice delivered — we&apos;ll walk it through these stages with you. Free, no obligation.
          </p>
          <Link href={`/pages/contact.html?solution=${j.product}`} className="sv-btn sv-btn-primary sv-btn-lg">Ask for the free review</Link>
        </div>
      </section>
    </>
  );
}
