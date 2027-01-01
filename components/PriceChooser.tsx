"use client";
// /pricing: choose what you run, then see its price (Mithun, 1 Jan 2027, svasamm#181). A mill slides to the tonnes it mills in
// a day and its own plan is marked. A card says only what it ADDS to the one before, so the difference is the text. The page opens on the rice mill; #flour, #dal, #oil, #poha and #factory open theirs, so
// a mill's page can link to its own price. Both panels are in the HTML: nothing is hidden from a search engine.
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./IconClient";
import { MILLINGO_PLANS, WHATSAPP_FROM, messagesOf, monthOf, yearOf } from "@/lib/millingo-plans";
import { NEXT_LINE } from "@/lib/millingo-next";
import { FACTORY, FACTORY_HAS, FACTORY_RAISES, FACTORY_TRADES, MILL_KINDS } from "@/lib/pricing";
import { track } from "@/lib/track";

const RICE = MILL_KINDS[0];
const Tick = () => <Icon name="ph-check" size={18} />;

export default function PriceChooser() {
  const [kind, setKind] = useState("rice");
  const [t, setT] = useState(40);
  const mill = MILL_KINDS.find((m) => m.id === kind) ?? RICE;
  const factory = kind === "factory";
  const fit = MILLINGO_PLANS.findIndex((p) => t <= p.to);

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      if (h === "factory" || MILL_KINDS.some((m) => m.id === h)) setKind(h);
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  const choose = (k: string) => {
    setKind(k);
    window.history.replaceState(null, "", `#${k}`);
    track("Pricing Choice", { location: k });
  };
  const rice = kind === "rice";
  const demo = `/pages/contact.html?solution=${rice ? "millingo" : "erp"}`;

  return (
    <div className="pr">
      <div className="pr-kinds" role="group" aria-label="What do you run?">
        <button type="button" aria-pressed={!factory} onClick={() => factory && choose("rice")}>Agro processing mill</button>
        <button type="button" aria-pressed={factory} onClick={() => choose("factory")}>Another factory</button>
      </div>

      <div hidden={factory}>
        <div className="pr-mills" role="group" aria-label="Which mill?">
          {MILL_KINDS.map((m) => <button key={m.id} type="button" aria-pressed={m.id === kind} onClick={() => choose(m.id)}>{m.name}</button>)}
        </div>
        <div className="sv-card pr-slide">
          <label htmlFor="pr-t">How much {mill.raw} do you mill on a normal day?</label>
          <input id="pr-t" type="range" min={5} max={150} step={5} value={t} onChange={(e) => setT(Number(e.target.value))} aria-valuetext={`${t} tonnes of ${mill.raw}`} />
          <output htmlFor="pr-t"><strong>{t === 150 ? "150 or more" : t} tonnes</strong> is the <strong>{MILLINGO_PLANS[fit].name}</strong> plan</output>
        </div>
        <div className="ml-g pr-plans">
          {MILLINGO_PLANS.map((p, i) => (
            <div key={p.name} className="sv-card ml-plan" data-fit={i === fit || undefined}>
              <h2>{p.name}{i === fit && <span className="pr-yours">Your plan</span>}</h2>
              <div className="pr-cap"><strong>{p.month ? `Up to ${p.to}` : "Over 120"} tonnes</strong> of {mill.raw} a day</div>
              {rice && <div className="pr-rice">{p.rice} tonnes of rice</div>}
              <p className="pr-who">{p.who}</p>
              <div className="ml-rs">{monthOf(p)}</div>
              <div className="ml-yr">{p.year ? `a month, or ${yearOf(p)} a year` : "priced for your factory"}</div>
              <div className="pr-adds">
                <p>{i ? `Everything in ${MILLINGO_PLANS[i - 1].name}, plus` : "You get"}</p>
                <ul className="ml-ticks">
                  <li><Tick /><span>{messagesOf(p)}</span></li>
                  {p.help.map((h) => <li key={h}><Tick /><span>{h}</span></li>)}
                </ul>
              </div>
              <Link href={demo} className={`sv-btn ${i === fit ? "sv-btn-primary" : "sv-btn-secondary"}`}>{p.month ? "Book a walkthrough" : "Ask for a visit"}</Link>
            </div>
          ))}
        </div>
        <div className="sv-card pr-all">
          <strong>In every plan</strong>
          <ul className="ml-ticks">
            <li><Tick /><span>{rice ? "Every feature, CMR included" : "Purchase, stock, sales, GST bills and accounts"}</span></li>
            <li><Tick /><span>Unlimited users and emails</span></li>
            <li><Tick /><span>Hosting, backups and updates</span></li>
            <li><Tick /><span>Phone app, WhatsApp, Tally and e-invoice*</span></li>
          </ul>
          {!rice && <p>Your own milling steps, yield and cost a kg are set up for your mill. That work is quoted once, after we see it.</p>}
        </div>
        <p className="ml-note">Prices are per mill. GST at 18% and the one-time set-up are extra. {WHATSAPP_FROM}<br />* {NEXT_LINE}</p>
      </div>

      <div hidden={!factory}>
        <div className="sv-card pr-fac">
          <div>
            <h2>Any other factory</h2>
            <div className="ml-rs">From {FACTORY.month}</div>
            <div className="ml-yr">a month for one factory, or from {FACTORY.year} a year</div>
            <ul className="ml-ticks">{FACTORY_HAS.map((x) => <li key={x}><Tick /><span>{x}</span></li>)}</ul>
            <Link href="/pages/contact.html?solution=erp" className="sv-btn sv-btn-primary">Ask for your price</Link>
          </div>
          <div>
            <h3>What changes your price</h3>
            <dl>{FACTORY_RAISES.map(([h, p]) => <div key={h}><dt>{h}</dt><dd>{p}</dd></div>)}</dl>
          </div>
        </div>
        <p className="ml-note">Price for India. GST at 18% and the one-time set-up are extra. We talk, we see your factory, and then you get one written price.</p>
        <p className="pr-trades">See your trade: {FACTORY_TRADES.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</p>
      </div>
    </div>
  );
}
