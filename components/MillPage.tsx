import Link from "next/link";
import { Icon } from "./Icon";
import FaqAccordion from "./FaqAccordion";
import MillCards from "./MillCards";
import { screenUrl } from "@/lib/screen-currency";
import { MILLS } from "@/lib/mills";
import type { MillPage as Data } from "@/lib/mill-pages";

// One mill's software page (flour, dal, oil, poha). All words are lib/mill-pages.ts; the day-one list is the same for
// all four, because it is what the product does today for any mill.
const CONTACT = "/pages/contact.html?solution=erp";
const boxes = (rows: [string, string][]) => rows.map(([h, p]) => <div key={h} className="ml-box"><h3>{h}</h3><p>{p}</p></div>);

export default function MillPage({ m }: { m: Data }) {
  const dayOne: [string, string][] = [
    ["Purchase", "Orders, goods received and the supplier's bill, checked against each other."],
    ["Stock", "Raw material, finished goods, by-products, bags and spares, in every godown."],
    ["Sales and GST", "The right GST on every line of every bill."],
    ["Accounts", "Who owes you, GSTR-1 and GSTR-3B figures, and the balance sheet."],
  ];
  const yours: [string, string][] = [["Your steps", m.yours.steps], ["Your yield", m.yours.yield], ["Your cost a kg", m.yours.cost], ["Your daily sheet", "The one you read each evening, filled from the entries."]];
  return (
    <div className="ml" data-solution="erp">
      <section className="pp-hero-wash" style={{ borderBottom: "1px solid var(--sv-line)" }}>
        <div className="sv-wrap pp-hero hs-hero">
          <div>
            <p className="ml-crumb"><Link href="/">Home</Link> › <Link href="/pages/flour-dal-oil-mill-software.html">Mills</Link> › {m.name}</p>
            <span className="ml-kick" style={{ color: m.ink, background: m.wash }}>For {m.name.toLowerCase()}s</span>
            <h1 style={{ margin: "0 0 18px", maxWidth: "15ch" }}>{m.h1[0]} <span className="ml-hl">{m.h1[1]}</span></h1>
            <p style={{ fontSize: 19, lineHeight: 1.55, color: "var(--sv-text)", margin: "0 0 26px", maxWidth: "42ch" }}>{m.intro}</p>
            <div className="ml-row">
              <Link href={CONTACT} className="sv-btn sv-btn-primary sv-btn-lg">Book a walkthrough</Link>
              <a href="#lot" className="sv-btn sv-btn-secondary sv-btn-lg">See one lot</a>
            </div>
          </div>
          <div style={{ minWidth: 0 }}>
            <figure className="sv-card hs-desk" style={{ margin: 0, padding: 0, borderTopColor: m.ink }}>
              <picture style={{ display: "contents" }}>
                <source media="(max-width: 640px)" srcSet={screenUrl("mod-accounts-phone")} />
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, images.unoptimized */}
                <img src={screenUrl("mod-accounts")} alt="Accounts: cash, dues, GST and TDS on one page" className="hs-on" fetchPriority="high" />
              </picture>
            </figure>
            <p className="hs-line" style={{ minHeight: 0 }}><strong>Accounts.</strong> Cash, dues, GST and TDS, from the same entries.</p>
          </div>
        </div>
      </section>

      <section className="ml-sec" id="lot" style={{ scrollMarginTop: 70 }}>
        <div className="sv-wrap">
          <h2>{m.lot.title}</h2>
          <p className="ml-lead">{m.lot.note}</p>
          <div className="ml-flow">
            <div>Goes in<strong>{m.lot.input[0]}</strong>{m.lot.input[1]}</div>
            <Icon name="ph-arrow-right" size={26} />
            <div style={{ background: m.wash, borderColor: m.ink }}>Comes out<strong>{m.lot.out[0]}</strong>{m.lot.out[1]}</div>
            <Icon name="ph-arrow-right" size={26} />
            <div style={{ background: "#fdece6", borderColor: "#f3c9bb" }}>Not accounted for<strong>{m.lot.gone[0]}</strong>{m.lot.gone[1]}</div>
          </div>
        </div>
      </section>

      <section className="ml-sec ml-alt">
        <div className="sv-wrap">
          <div className="ml-g" style={{ "--n": 2, gap: 28 } as React.CSSProperties}>
            <div><h2>Runs from day one</h2><div style={{ display: "grid", gap: 12, marginTop: 18 }}>{boxes(dayOne)}</div></div>
            <div><h2>We set up for your mill</h2><div style={{ display: "grid", gap: 12, marginTop: 18 }}>{boxes(yours)}</div></div>
          </div>
          <p className="ml-note">We tell you before you decide what is ready for your mill and what we will set up.</p>
        </div>
      </section>

      <section className="ml-sec">
        <div className="sv-wrap">
          <h2 style={{ marginBottom: 24 }}>Where the weight changes</h2>
          <div className="ml-g">{boxes(m.steps)}</div>
          <div className="ml-more"><span><strong>{m.watch.h}.</strong> {m.watch.p}</span></div>
        </div>
      </section>

      <section className="ml-sec ml-alt">
        <div className="sv-wrap">
          <h2 style={{ marginBottom: 18 }}>GST on what you buy and sell</h2>
          <table className="ml-tb">
            <thead><tr><th>Goods</th><th>Loose</th><th>Pre-packed</th></tr></thead>
            <tbody>{m.gst.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
          <p className="ml-note" style={{ maxWidth: "85ch" }}>{m.gst.note}</p>
        </div>
      </section>

      <section className="ml-sec">
        <div className="sv-wrap">
          <h2 style={{ marginBottom: 18 }}>Questions owners ask</h2>
          <FaqAccordion faqs={m.faqs} />
          <div className="ml-more">
            <span><strong>Setting one up? Read the owner&apos;s guide:</strong> {m.guide.text}</span>
            <Link href={m.guide.href} className="sv-btn sv-btn-secondary">Open the guide</Link>
          </div>
          <h2 style={{ fontSize: 22, margin: "48px 0 16px" }}>Other mills</h2>
          <MillCards mills={MILLS.filter((x) => x.id !== m.id)} />
        </div>
      </section>

      <section style={{ padding: "0 0 72px" }}>
        <div className="sv-wrap">
          <div className="sv-field-deep" style={{ padding: "54px 28px", textAlign: "center" }}>
            <h2 style={{ margin: "0 auto 14px", maxWidth: "24ch" }}>Show us one month of your mill</h2>
            <p style={{ fontSize: 18, color: "#d6e2f5", margin: "0 auto 26px", maxWidth: "54ch" }}>Bring your purchase bills, stock register and sales. We will tell you what is ready and what we would set up.</p>
            <Link href={CONTACT} className="sv-btn sv-btn-inv sv-btn-lg">Book a walkthrough</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
