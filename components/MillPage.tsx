import Link from "next/link";
import FaqAccordion from "./FaqAccordion";
import MillCards from "./MillCards";
import MillLine from "./MillLine";
import Ending from "./Ending";
import { lineOf, millLine, onTile } from "@/lib/machines";
import { MILLS } from "@/lib/mills";
import { DEPT } from "@/lib/departments";
import type { SpotName } from "@/lib/iso";
import type { MillPage as Data } from "@/lib/mill-pages";

// One mill's software page (flour, dal, oil, poha). All words are lib/mill-pages.ts; the day-one list is the same for
// all four, because it is what the product does today for any mill.
const CONTACT = "/pages/contact.html?solution=erp";

export default function MillPage({ m }: { m: Data }) {
  const dayOne: [string, string, SpotName][] = [
    ["Purchase", "Orders, goods received and the supplier's bill, checked against each other.", "purchase"],
    ["Stores", "Raw material, finished goods, by-products, bags and spares, in every godown.", "stores"],
    ["Sales", "The right GST on every line of every bill.", "sales"],
    ["Accounts", "Who owes you, GSTR-1 and GSTR-3B figures, and the balance sheet.", "accounts"],
  ];
  const yours: [string, string][] = [["Your steps", m.yours.steps], ["Your yield", m.yours.yield], ["Your cost a kg", m.yours.cost], ["Your daily sheet", "The one you read each evening, filled from the entries."]];
  return (
    <div className="ml" data-solution="erp">
      <section className="pp-hero-wash" style={{ borderBottom: "1px solid var(--sv-line)" }}>
        <div className="sv-wrap pp-hero hs-hero">
          <div>
            <p className="ml-crumb"><Link href="/">Home</Link> › <Link href="/pages/flour-dal-oil-mill-software.html">Mills</Link> › {m.name}</p>
            <h1 style={{ margin: "0 0 18px", maxWidth: "15ch" }}>{m.h1[0]} <span className="ml-hl">{m.h1[1]}</span></h1>
            <p style={{ fontSize: 19, lineHeight: 1.55, color: "var(--sv-text)", margin: "0 0 26px", maxWidth: "42ch" }}>{m.intro}</p>
            <div className="ml-row">
              <Link href={CONTACT} className="sv-btn sv-btn-primary sv-btn-lg">Book a walkthrough</Link>
              <a href="#lot" className="sv-btn sv-btn-secondary sv-btn-lg">See one lot</a>
            </div>
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="ml-machine" role="img" aria-label={`${m.name}: ${m.steps[2][0].toLowerCase()}`} dangerouslySetInnerHTML={{ __html: onTile((k) => lineOf(m.id, k)[3](0, 0)) }} />
          </div>
        </div>
      </section>

      <section id="lot" style={{ scrollMarginTop: 60 }}>
        <div className="ml-line-head" data-mill={m.id}><div className="sv-wrap"><h2>{m.lot.title}</h2><p>{m.lot.note}</p></div></div>
        <MillLine id={m.id} slip={m.slip} title="The lot's slip"
          steps={[{ h: "The lot comes in", p: `${m.lot.input[0]} ${m.lot.input[1]}.` }, ...m.steps.map(([h, p]) => ({ h, p }))]} />
        <div className="ml-line-end" data-mill={m.id}>
          <div className="sv-wrap">
            <p className="ml-lost"><strong>{m.lot.gone[0]}</strong> is not accounted for, {m.lot.gone[1]}.</p>
            <div><h3>{m.watch.h}</h3><p>{m.watch.p}</p></div>
          </div>
        </div>
      </section>

      <section className="ml-sec">
        <div className="sv-wrap">
          <h2>Runs from day one</h2>
          <div className="ml-day">
            {dayOne.map(([h, p, art]) => (
              // eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file
              <div key={h} style={{ "--c": DEPT[art].color } as React.CSSProperties}><img src={`/art/${art}.svg`} alt="" width={300} height={292} loading="lazy" /><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-plan-sheet">
        <div className="sv-wrap">
          <h2>We set up for your mill</h2>
          <p className="ml-plan-lead">We tell you before you decide what is ready for your mill and what we will set up.</p>
          <svg viewBox="-215 -205 1475 850" aria-hidden="true" dangerouslySetInnerHTML={{ __html: millLine(m.id) }} />
          <ol>{yours.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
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

      <Ending h="Show us one month of your mill" href={CONTACT}
        p="Bring your purchase bills, stock register and sales. We will tell you what is ready and what we would set up." />
    </div>
  );
}
