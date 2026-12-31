import Link from "next/link";
import { Icon } from "./Icon";
import { REGIONS } from "@/lib/home";
import { INDIA_STATES, INDIA_VIEWBOX } from "@/lib/india-map";
import { BUSINESS } from "@/lib/site";
import { CMR_HOW, CMR_STATES, CMR_UTS } from "@/lib/cmr-states";

// Where Millingo works: the states on a map, each linked to its rice mill guide, then every state whose government rice
// it covers. Stood on the home page until 31 Dec 2026, when the home page became the whole factory's and not the mill's.
// How strongly the map fills a state: the head office, a state we work in, the next one.
const TONE = { home: "#1257c9", on: "#8fb6fb", next: "#d6e4fd" } as const;

export default function MillStates() {
  return (
    <div className="ml">
        {/* WHERE WE WORK — the states on a map of India, each linked to its guide */}
        <section id="regions" className="ml-alt" style={{ padding: "72px 0" }}>
          <div
            className="sv-wrap sv-two"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 52,
              alignItems: "center",
            }}
          >
            <div>
                            <h2 style={{ margin: "0 0 16px", maxWidth: "18ch" }}>
                Rooted in West Bengal. Serving India.
              </h2>
              <p style={{ fontSize: 16.5, lineHeight: 1.6, color: "var(--sv-text)", margin: "0 0 24px" }}>
                Our office is in Hooghly, West Bengal. Rice-mill rules change at every
                state line — procurement, gunny, CMR delivery — so we work through them
                state by state, starting with the eastern belt.
              </p>
              <div className="flex flex-col" style={{ gap: 2, marginBottom: 22 }}>
                {REGIONS.map((r) => {
                  const inner = (
                    <>
                      <span
                        aria-hidden="true"
                        style={{ width: 12, height: 12, borderRadius: 3, background: TONE[r.tone], flex: "none", marginTop: 5 }}
                      />
                      <span style={{ minWidth: 0, flex: 1 }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                          <strong style={{ fontWeight: 600, fontSize: 15.5 }}>{r.name}</strong>
                          {r.status && <span className="sv-tag sv-tag-outline">{r.status}</span>}
                        </span>
                        <span style={{ display: "block", fontSize: 14, color: "var(--sv-ink-2)", lineHeight: 1.5 }}>
                          {r.note}
                        </span>
                      </span>
                      {r.href && <Icon name="ph-arrow-right" size={15} style={{ color: "var(--sv-brand)", flex: "none", marginTop: 5 }} />}
                    </>
                  );
                  const st: React.CSSProperties = { display: "flex", gap: 12, padding: "10px 10px", borderRadius: "var(--sv-r-sm)", color: "var(--sv-ink)" };
                  return r.href ? (
                    <Link key={r.map} href={r.href} className="svh-item" style={st} aria-label={`${r.name} — rice-mill guide`}>
                      {inner}
                    </Link>
                  ) : (
                    <div key={r.map} style={st}>{inner}</div>
                  );
                })}
              </div>
              <div
                className="sv-card"
                style={{ display: "flex", alignItems: "center", gap: 13, padding: "14px 16px" }}
              >
                <span className="sv-chip sv-chip-sm">
                  <Icon name="ph-map-pin" size={18} />
                </span>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{BUSINESS.addressShort[0]}</div>
                  <div style={{ fontSize: 13.5, color: "var(--sv-ink-3)" }}>{BUSINESS.addressShort[1]}</div>
                </div>
              </div>
            </div>
            <figure style={{ margin: 0 }}>
              <svg
                viewBox={INDIA_VIEWBOX}
                role="img"
                aria-label={`Map of India marking ${REGIONS.map((r) => r.name).join(", ")}`}
                style={{ display: "block", width: "100%", maxWidth: 520, height: "auto", margin: "0 auto" }}
              >
                {INDIA_STATES.map((st) => {
                  const r = REGIONS.find((x) => x.map === st.id);
                  return (
                    <path key={st.id} d={st.d} fill={r ? TONE[r.tone] : "#e7ecf3"} stroke="#fff" strokeWidth={1} strokeLinejoin="round">
                      <title>{st.name}</title>
                    </path>
                  );
                })}
                {REGIONS.map((r) => (
                  <text
                    key={r.map}
                    x={r.label[0]}
                    y={r.label[1]}
                    textAnchor={r.map === "wb" ? "start" : "middle"}
                    style={{ fontFamily: "var(--sv-font)", fontSize: 12.5, fontWeight: 600, paintOrder: "stroke", stroke: "#fff", strokeWidth: 3.5 }}
                    fill="var(--sv-ink)"
                  >
                    {r.name}
                  </text>
                ))}
                {/* Hooghly — the head office */}
                <circle cx={422} cy={350} r={11} fill="var(--sv-brand)" opacity={0.18} />
                <circle cx={422} cy={350} r={5.5} fill="#fff" stroke="var(--sv-navy)" strokeWidth={3} />
              </svg>
              <figcaption style={{ marginTop: 10, textAlign: "center", fontFamily: "var(--sv-mono)", fontSize: 11, color: "var(--sv-ink-3)" }}>
                Map: mapsvg.com, CC BY 4.0
              </figcaption>
            </figure>
          </div>
        </section>

      <section className="ml-sec" id="cmr-states">
        <div className="sv-wrap">
          <h2>Government rice (CMR), in every state that buys paddy</h2>
          <p className="ml-lead">
            Millingo covers custom milling in all {CMR_STATES.length} states, and in {CMR_UTS.join(" and ")}. {CMR_HOW}
          </p>
          <ul className="ml-states">
            {CMR_STATES.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
