"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { HomeModule } from "@/lib/home-modules";
import { track } from "@/lib/track";

// The home hero's stage. Until 26 Dec 2026 it moved through four products; now it moves through the mill's modules
// (Mithun, 26 Dec 2026). The names under the screen are the controls; a line in the active one fills over six seconds
// and its animationend moves the stage on, so pausing is pausing that animation: on hover, on keyboard focus, when the
// hero is off screen, and for good once somebody picks a module. prefers-reduced-motion: nothing moves by itself.
// Only the picture shown and the next one are in the page: fifteen at once would cost a phone a megabyte.
export default function HeroStage({ modules, first, children }: { modules: HomeModule[]; first: number; children: ReactNode }) {
  const [at, setAt] = useState(first);
  const [seen, setSeen] = useState<number[]>([first]);
  const [hold, setHold] = useState(false);
  const [away, setAway] = useState(false);
  const [picked, setPicked] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // On a phone the names are one sideways row: keep the active one in view, moving the row and never the page.
  useEffect(() => {
    const r = row.current;
    const b = r?.children[at] as HTMLElement | undefined;
    if (r && b && r.scrollWidth > r.clientWidth) r.scrollTo({ left: b.offsetLeft - r.offsetLeft - 24, behavior: "smooth" });
  }, [at]);

  const show = (i: number) => {
    setAt(i);
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
  };
  const following = (at + 1) % modules.length;
  const paused = hold || away || picked || seen.length >= 4; // shows four by itself, then waits for the reader (svasamm#160)
  const s = modules[at];

  return (
    <div className="sv-wrap pp-hero hs-hero">
      <div>{children}</div>
      <div
        ref={stage}
        style={{ minWidth: 0 }}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
      >
        <figure className="sv-card hs-desk" style={{ margin: 0, padding: 0 }}>
          {modules.map((x, i) =>
            seen.includes(i) || (i === following && !away) ? (
              <picture key={x.id} style={{ display: "contents" }}>
                <source media="(max-width: 640px)" srcSet={x.phone} />
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, images.unoptimized */}
                <img
                  src={x.desk}
                  alt={i === at ? `${x.name}: ${x.line}` : ""}
                  aria-hidden={i !== at}
                  className={i === at ? "hs-on" : undefined}
                  loading={i === first ? "eager" : "lazy"}
                  fetchPriority={i === first ? "high" : undefined}
                  decoding="async"
                />
              </picture>
            ) : null,
          )}
        </figure>
        <p className="hs-line" key={s.id}>
          <strong>{s.name}.</strong> {s.line}
        </p>
        <div className="hs-tabs" role="tablist" aria-label="What is inside" ref={row}>
          {modules.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={i === at}
              className="hs-tab"
              onClick={() => {
                show(i);
                setPicked(true);
                track("Module Click", { module: x.id });
              }}
            >
              {x.name}
              {i === at && (
                <span key={`${x.id}-${at}`} className="hs-fill" style={{ animationPlayState: paused ? "paused" : "running" }} onAnimationEnd={() => show(following)} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
