import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import HeroStage from "@/components/HeroStage";
import MillCards from "@/components/MillCards";
import { Icon } from "@/components/Icon";
import { HOME_PRODUCTS, REGIONS, WHYS, HOME_JSONLD } from "@/lib/home";
import { INDIA_STATES, INDIA_VIEWBOX } from "@/lib/india-map";
import { toRoute } from "@/lib/routes";
import { BUSINESS } from "@/lib/site";
import { HOME_FIRST, HOME_MODULES } from "@/lib/home-modules";
import { MILLS } from "@/lib/mills";
import { MILLINGO_NEXT, NEXT_LINE } from "@/lib/millingo-next";
import { CMR_HOW, CMR_STATES, CMR_UTS } from "@/lib/cmr-states";

const TOUR = "/pages/millingo-paddy-in-rice-out.html";
const CONTACT = toRoute("Contact.dc.html");
// The products that are not for mills: one small row (Mithun, 26 Dec 2026). The rest stay in the menu and the footer.
const ALSO = [["hrms", "Attendance and payroll"], ["t4suite", "CA firms"], ["lucoze", "Clinics and hospitals"]].map(
  ([id, what]) => ({ p: HOME_PRODUCTS.find((h) => h.id === id)!, what }),
);

// Counted as "Product Click" { location: product id } by components/Tracker.tsx; an external product opens in a new tab.
function ProductLink({ p, className, style, children }: { p: (typeof HOME_PRODUCTS)[number]; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  const evt = { "data-evt": "Product Click", "data-evt-loc": p.id };
  return p.external ? (
    <a href={p.href} target="_blank" rel="noopener" className={className} style={style} {...evt}>{children}</a>
  ) : (
    <Link href={p.href} className={className} style={style} {...evt}>{children}</Link>
  );
}

// What an owner asks each evening, and what answers it. Each is a screen in the product today.
const ASKS = [
  ["Yield", "Did today's batch give what it should?", "The yield of every batch beside the yield you expected, by-products included."],
  ["Dues", "Who owes me, and since when?", "Customers' dues by age, and what you owe your vendors."],
  ["Stock", "What is lying in my godown?", "Raw material, finished goods, bags and spares, in weight and in rupees."],
  ["Cost", "What did a quintal cost me?", "Material, power, labour and packing, set against the price it sold at."],
];

// How strongly the map fills a state: the head office, a state we work in, the next one.
const TONE = { home: "#1257c9", on: "#8fb6fb", next: "#d6e4fd" } as const;

export const metadata: Metadata = {
  title: {
    absolute:
      // Mills in general (Mithun, 26 Dec 2026). "Rice mill software" stays the Millingo page's search: in the
      // 90 days before, this page showed for no search with "mill" in it, so nothing was given up here.
      "Svasamm One — Software for Agro Processing Mills",
  },
  description:
    "Run your rice, flour, dal, oil or poha mill from the gate to the accounts: purchase, stock, production, sales, GST and the books in one place. Built in India.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Svasamm",
    title: "Svasamm One — Software for Agro Processing Mills",
    description:
      "Run your whole mill from the gate to the accounts: purchase, stock, production, sales, GST and the books in one place.",
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Svasamm — vertical ERPs & business platforms",
      },
    ],
  },
};

// Home — ports Svasamm.dc.html onto the --sv-* design system. Server-rendered
// except the product filter island. SEO/JSON-LD carried over byte-identical.
export default function Home() {
  return (
    <>
      <JsonLd data={HOME_JSONLD} />
      <SiteHeader active="home" />
      <main id="main" className="flex-1 ml">
        <section className="pp-hero-wash" style={{ borderBottom: "1px solid var(--sv-line)" }}>
          <HeroStage modules={HOME_MODULES} first={HOME_FIRST}>
            <span className="ml-kick">For agro processing mills</span>
            <h1 style={{ margin: "0 0 18px", maxWidth: "14ch" }}>
              Run your whole mill <span className="ml-hl">from the gate to the accounts.</span>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.55, color: "var(--sv-text)", margin: "0 0 26px", maxWidth: "42ch" }}>
              Weigh the lorry once. That weight reaches the <strong>bill</strong>, the <strong>batch</strong>, the{" "}
              <strong>stock</strong> and the <strong>books</strong>, with nothing written twice.
            </p>
            <div className="ml-row">
              <Link href={CONTACT} className="sv-btn sv-btn-primary sv-btn-lg">Book a walkthrough</Link>
              <Link href={TOUR} className="sv-btn sv-btn-secondary sv-btn-lg" data-evt="Tour Click" data-evt-loc="home-hero">Take the tour</Link>
            </div>
          </HeroStage>
        </section>

        <section id="products" className="ml-sec">
          <div className="sv-wrap">
            <h2>Which mill do you run?</h2>
            <p className="ml-lead">The same purchase, stock, sales and accounts, set up for what goes in and what comes out.</p>
            <MillCards mills={MILLS} />
          </div>
        </section>

        <section className="ml-sec ml-alt">
          <div className="sv-wrap">
            <h2>What the owner knows every evening</h2>
            <p className="ml-lead">Without calling the munim, and without waiting for the month to close.</p>
            <div className="ml-g">
              {ASKS.map(([k, q, a]) => (
                <div key={k} className="ml-box">
                  <span className="ml-big">{k}</span>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ml-sec">
          <div className="sv-wrap">
            <div className="ml-band">
              <div>
                <h2>Follow one lorry through the mill</h2>
                <p>A guided tour of the screens. No form, no call.</p>
              </div>
              <Link href={TOUR} className="sv-btn sv-btn-inv sv-btn-lg" data-evt="Tour Click" data-evt-loc="home">Start the tour</Link>
            </div>
          </div>
        </section>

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
              <div className="sv-eyebrow">Where we work</div>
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

        <section className="ml-sec" id="connected">
          <div className="sv-wrap">
            <h2>On your phone, on WhatsApp, on the GST portal and in Tally</h2>
            <p className="ml-lead">{NEXT_LINE}</p>
            <div className="ml-g">
              {MILLINGO_NEXT.map((x) => (
                <div key={x.id} className="ml-box">
                  <span className="ml-ic" style={{ "--c": "#0d449e", "--w": "#dbe8ff" } as React.CSSProperties}><Icon name={x.icon} size={24} /></span>
                  <h3>{x.name}</h3>
                  <p>{x.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ml-sec ml-alt" id="cmr-states">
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

        {/* WHY */}
        <section
          id="why"
          style={{
            padding: "72px 0",
          }}
        >
          <div className="sv-wrap">
            <div style={{ maxWidth: "60ch", marginBottom: 36 }}>
              <div className="sv-eyebrow">Why Svasamm</div>
              <h2 style={{ margin: "0 0 14px" }}>
                Engineered for teams that evaluate carefully
              </h2>
              <p className="ml-lead" style={{ margin: 0 }}>
                What the products are built on — each opens the detail.
              </p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(258px,1fr))",
                gap: 20,
              }}
            >
              {/* The positioning leads, full width; the four properties under it. */}
              <Link
                href="/pages/customized-software-for-your-industry.html"
                className="sv-card sv-card-i"
                style={{ gridColumn: "1 / -1", padding: 26, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", color: "var(--sv-ink)" }}
              >
                <span className="sv-chip">
                  <Icon name="ph-sliders-horizontal" size={22} />
                </span>
                <span style={{ flex: "1 1 360px" }}>
                  <h3 style={{ margin: "0 0 6px", fontSize: 21 }}>Customized for your industry — not customizable</h3>
                  <span className="sv-muted" style={{ fontSize: 15, lineHeight: 1.6 }}>
                    A general tool leaves the fitting to you. Ours arrive already fitted — CMR, payroll, a CA firm&apos;s filings — and leave your firm only the choices that really differ.
                  </span>
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 500, fontSize: 14, color: "var(--sv-brand)" }}>
                  Read more <Icon name="ph-arrow-right" size={14} />
                </span>
              </Link>
              {WHYS.map((w) => (
                <Link
                  key={w.title}
                  href={w.href}
                  className="sv-card sv-card-i"
                  style={{ padding: 26, display: "flex", flexDirection: "column", color: "var(--sv-ink)" }}
                >
                  <span className="sv-chip" style={{ marginBottom: 18 }}>
                    <Icon name={w.icon} size={22} />
                  </span>
                  <h3 style={{ margin: "0 0 9px", fontSize: 19 }}>{w.title}</h3>
                  <p
                    className="sv-muted"
                    style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0 }}
                  >
                    {w.body}
                  </p>
                  <span style={{ marginTop: "auto", paddingTop: 16, display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 500, fontSize: 14, color: "var(--sv-brand)" }}>
                    Read more <Icon name="ph-arrow-right" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "0 0 30px" }}>
          <div className="sv-wrap">
            <p style={{ fontWeight: 600, fontSize: 15, color: "var(--sv-ink-3)", margin: "0 0 12px" }}>Also from Svasamm</p>
            <div className="ml-g" style={{ "--n": 3 } as React.CSSProperties}>
              {ALSO.map(({ p, what }) => (
                <ProductLink key={p.id} p={p} className="sv-card sv-card-i" style={{ padding: "13px 16px", fontSize: 15, color: "var(--sv-ink)" }}>
                  <strong>{p.name}</strong> <span style={{ color: "var(--sv-ink-3)" }}>· {what}</span>
                </ProductLink>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "30px 0 72px" }}>
          <div className="sv-wrap">
            <div className="sv-field-deep" style={{ padding: "54px 28px", textAlign: "center" }}>
              <h2 style={{ margin: "0 auto 14px", maxWidth: "22ch" }}>Show us one day at your mill. We will show it on the screen.</h2>
              <p style={{ fontSize: 18, color: "#d6e2f5", margin: "0 auto 26px", maxWidth: "50ch" }}>
                With the people who build it, and a plain answer where it does not fit.
              </p>
              <Link href={CONTACT} className="sv-btn sv-btn-inv sv-btn-lg">Book a walkthrough</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
