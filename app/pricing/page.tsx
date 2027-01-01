import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import PriceChooser from "@/components/PriceChooser";
import { MILLINGO_OFFERS, MILLINGO_PLANS, monthOf } from "@/lib/millingo-plans";
import { FACTORY } from "@/lib/pricing";
import { NEXT_FAQ } from "@/lib/millingo-next";
import { CMR_COVER, CMR_HOW } from "@/lib/cmr-states";
import { BUSINESS, PRODUCTS } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Pricing: Mills from ₹2,499, Factories from ₹9,999 | Svasamm" },
  description: "Rice, flour, dal, oil and poha mill software from ₹2,499 a month, by the tonnes you mill in a day. Other factories from ₹9,999. Any number of users. Plus GST.",
  alternates: { canonical: "/pricing" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", title: "Pricing: Mills from ₹2,499, Factories from ₹9,999 | Svasamm", url: "/pricing", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Svasamm One: one system for the whole factory" }] },
};

// Choose a mill or a factory first (Mithun, 1 Jan 2027, svasamm#181: components/PriceChooser.tsx, lib/pricing.ts); its figures are lib/millingo-plans.ts, its features the page
// /pricing/features. Everything the payment provider reviews (T4Suite, tax, cancelling) stays below.
//
// T4Suite's figures come from docs/console/pricing.md in the platform repo (Mithun, 31 Oct 2026) and
// match t4suite.com/pricing: change both together. Shown here as well for the payment provider's review
// (Mithun, 5 Nov 2026). Every other product is read from PRODUCTS, so a product added to the site menu
// is never missing from this page.
const T4SUITE = [
  { tier: "Free trial", monthly: "₹0 for 90 days", yearly: "None", covers: "2 users, 1 entity; no WhatsApp, document storage or client portal" },
  { tier: "Starter", monthly: "₹99", yearly: "₹990", covers: "50 WhatsApp messages a user" },
  { tier: "Growth", monthly: "₹149", yearly: "₹1,490", covers: "75 WhatsApp messages a user" },
  { tier: "Scale", monthly: "₹199", yearly: "₹1,990", covers: "125 WhatsApp messages a user" },
  { tier: "Enterprise", monthly: "Custom", yearly: "Custom", covers: "Set per firm" },
];

const FEATURES = "/pricing/features";
const START = [
  ["1. A walkthrough", "We show your day on the screen and say where it does not fit."],
  ["2. A visit", "We see the gate, the floor and the registers, and quote the set-up once."],
  ["3. Your figures in", "Opening stock, unpaid bills and the trial balance."],
  ["4. One month together", "Your registers and our system side by side, until both agree."],
];
const FAQS = [
  ["Is government rice (CMR) covered in my state?", `${CMR_COVER} ${CMR_HOW}`],
  ["Do I pay for each user?", "No. The munim, the gate, the bench and the accountant can each have their own login at the same price."],
  [NEXT_FAQ.q, NEXT_FAQ.a],
  ["Can I pay by the month?", "Yes. You can pay monthly or yearly. A year costs 10 months, not 12."],
  ["What if my mill makes more rice than my plan covers?", "Tell us, and we move you to the plan that fits. Your data and your screens stay as they are."],
  ["I run a flour, dal, oil or poha mill. What do I pay?", "The same plans, by the tonnes you mill in a day. Purchase, stock, sales, GST bills and accounts run from day one. Your own milling steps are set up for your mill, and that work is quoted once after we see it."],
  ["What does another kind of factory pay?", `From ${FACTORY.month} a month for one factory, with any number of users. The number of people and sites, the departments you need and the machines to connect can raise it, so you get one written price after we talk.`],
  ["Why would I take Growth or Scale?", "Because your mill is bigger. Every plan has every feature. The bigger plans carry more WhatsApp messages and more of our time: a review call every month on Growth, and on Scale also one named person and a visit once a year."],
  ["What happens to my data if I stop?", "You have 30 days to take it out. After that it is deleted."],
];
const FAQ_LD = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
// The offers stand here only, as the prices do (svasamm#181).
const SOFTWARE_LD = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Millingo", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: "https://svasamm.com/pages/millingo.html", offers: MILLINGO_OFFERS };

const Tick = () => <Icon name="ph-check" size={18} weight="bold" />;

export default function Pricing() {
  const others = PRODUCTS.filter((p) => p.name !== "T4Suite" && !["millingo", "erp"].includes(p.id));
  return (
    <>
      <JsonLd data={[FAQ_LD, SOFTWARE_LD]} />
      <SiteHeader />
      <main id="main" className="flex-1 ml" data-solution="millingo">
        <section className="pp-hero-wash" style={{ borderBottom: "1px solid var(--sv-line)" }}>
          <div className="sv-wrap" style={{ paddingTop: 52, paddingBottom: 60 }}>
            <h1 style={{ margin: "0 0 12px" }}>Pricing for mills and factories</h1>
            <p className="ml-lead">You pay for the size of your mill or factory, <strong>never for each user</strong>. What do you run?</p>
            <PriceChooser />
            <div className="ml-more">
              <span><strong>Rice mills: see every feature, department by department.</strong> From the gate to the balance sheet, plan by plan.</span>
              <Link href={FEATURES} className="sv-btn sv-btn-primary">See all features</Link>
            </div>
          </div>
        </section>

        <section className="ml-sec">
          <div className="sv-wrap">
            <h2>Which plan is yours?</h2>
            <p className="ml-lead">Count what you mill on a normal day in season: paddy, wheat, pulses or seed. The price is the same for every kind of mill.</p>
            <table className="ml-tb">
              <thead><tr><th>Plan</th><th>Flour, dal, oil or poha mill</th><th>Rice mill</th><th>A month</th></tr></thead>
              <tbody>
                {MILLINGO_PLANS.map((p) => (
                  <tr key={p.name}><th scope="row">{p.name}</th><td>{p.month ? `Up to ${p.to}` : "Over 120"} tonnes milled</td><td>{p.rice} tonnes of rice made{p.month ? `, ${p.paddy.toLowerCase()} of paddy` : ""}</td><td>{monthOf(p)}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="ml-note"><strong>Example:</strong> a mill that mills 40 tonnes of paddy a day makes about 26.8 tonnes of rice, so Growth is the plan.</p>
          </div>
        </section>

        <section className="ml-sec ml-alt">
          <div className="sv-wrap">
            <div className="ml-g" style={{ "--n": 2, gap: 32 } as React.CSSProperties}>
              <div>
                <h2>In the price</h2>
                <ul className="ml-ticks" style={{ fontSize: 18.5, margin: "16px 0 0" }}>
                  {["Every user, with no charge for a login", "Hosting, backups and updates", "Help by phone and WhatsApp"].map((x) => <li key={x}><Tick /><span>{x}</span></li>)}
                </ul>
              </div>
              <div>
                <h2>Not in the price</h2>
                <ul style={{ margin: "16px 0 0", padding: "0 0 0 20px", listStyle: "disc", fontSize: 18.5, lineHeight: 1.9, color: "var(--sv-text)" }}>
                  <li>GST at 18%</li>
                  <li>One-time set-up, quoted after we see your mill or factory</li>
                  <li>Machines you may want, such as computers and printers</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="ml-sec">
          <div className="sv-wrap">
            <h2 style={{ marginBottom: 24 }}>How you start</h2>
            <div className="ml-g">
              {START.map(([h, p]) => <div key={h} className="ml-box"><h3>{h}</h3><p>{p}</p></div>)}
            </div>
            <p className="ml-note">
              See <Link href="/pages/millingo.html">what Millingo does</Link>, or read <Link href="/pages/rice-mill-software-price.html">what decides the price of rice mill software</Link> and what to ask any seller.
            </p>
          </div>
        </section>

        <section className="ml-sec ml-alt">
          <div className="sv-wrap">
            <h2 style={{ marginBottom: 18 }}>Questions owners ask</h2>
            {FAQS.map(([q, a]) => (
              <div key={q} style={{ borderTop: "1px solid var(--sv-line)", padding: "18px 0" }}>
                <h3 style={{ margin: "0 0 6px", fontSize: 19.5 }}>{q}</h3>
                <p style={{ margin: 0, fontSize: 17.5, lineHeight: 1.55, color: "var(--sv-text)", maxWidth: "80ch" }}>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ml-sec">
          <div className="lg-wrap">
            <div className="lg-body">
              <h2 id="t4suite">T4Suite</h2>
              <p>Practice management for CA and compliance firms. Priced per user with no minimum. Every paid plan has every feature and unlimited entities, and a free trial starts with a call. Plans differ in their monthly WhatsApp messages.</p>
              <div className="lg-table-wrap">
                <table className="lg-table">
                  <thead>
                    <tr><th>Plan</th><th>Per user a month</th><th>Per user a year</th><th>Covers</th></tr>
                  </thead>
                  <tbody>
                    {T4SUITE.map((r) => (
                      <tr key={r.tier}><td><strong>{r.tier}</strong></td><td>{r.monthly}</td><td>{r.yearly}</td><td>{r.covers}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>Paying yearly gives you two months free. WhatsApp messages are pooled for the whole firm: 5 users on Growth get 375 a month, refilled on the 1st, and unused messages lapse. You can buy 1,000 more for ₹199 at any time; a bought pack never expires, and the month&apos;s pool is used first. Client documents are kept in encrypted cloud storage hosted for Svasamm; on Enterprise, your own server can be set up during onboarding. Full details on <a href="https://t4suite.com/pricing">t4suite.com/pricing</a>.</p>

              <h2>Other products</h2>
              <p>Pricing on request. <Link href="/pages/contact.html">Contact us</Link> and we will send a quotation.</p>
              <ul>
                {others.map((p) =>
                  p.external ? (
                    <li key={p.id}><a href={p.href}>{p.name}</a> — pricing on request</li>
                  ) : (
                    <li key={p.id}><Link href={p.href}>{p.name}</Link> — pricing on request</li>
                  )
                )}
              </ul>

              <h2>Do you serve businesses outside India?</h2>
              <p>Yes. Svasamm One is one app for businesses in other countries too. Your currency, your tax (VAT, GST or sales tax) and payroll rules are set up for your country, and e-invoicing is planned with you before you start. Pricing is in your currency on request: <Link href="/pages/contact.html">contact us</Link> with your country and team size. See <Link href="/erp-software">ERP software for any country</Link>, or Svasamm in <Link href="/ae">the UAE</Link>, <Link href="/sa">Saudi Arabia</Link>, <Link href="/sg">Singapore</Link> and <Link href="/uk">the UK</Link>.</p>

              <h2>Billing, tax and invoices</h2>
              <p>{BUSINESS.legalName} sells software subscriptions to businesses and professional firms. Subscriptions are billed in advance, monthly or yearly. All prices exclude 18% GST. A GST tax invoice is issued for every charge.</p>

              <h2>Cancelling and refunds</h2>
              <p>See our <Link href="/refund-policy">Refund and cancellation policy</Link> and the <Link href="/terms#subscriptions">subscription terms</Link>.</p>
              <p style={{ fontSize: 16, color: "var(--sv-ink-3)" }}>Last updated 1 January 2027</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
