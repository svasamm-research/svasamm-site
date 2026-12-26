import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { MILLINGO_PLANS, monthOf, yearOf } from "@/lib/millingo-plans";
import { BUSINESS, PRODUCTS } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Svasamm Pricing: T4Suite from ₹99, Millingo from ₹2,499" },
  description: "Subscription prices for software sold by Svasamm Research Pvt Ltd. T4Suite from ₹99 per user a month and Millingo from ₹2,499 a month per mill, plus GST; other products on request.",
  alternates: { canonical: "/pricing" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", title: "Svasamm Pricing: T4Suite from ₹99, Millingo from ₹2,499", url: "/pricing", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Svasamm — vertical ERPs & business platforms" }] },
};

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

export default function Pricing() {
  const others = PRODUCTS.filter((p) => p.name !== "T4Suite" && p.id !== "millingo");
  return (
    <LegalPage title="Pricing" updated="25 December 2026" kicker="Pricing">
      <p>{BUSINESS.legalName} sells software subscriptions to businesses and professional firms. Subscriptions are billed in advance, monthly or yearly.</p>

      <h2>T4Suite</h2>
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

      <h2>Millingo</h2>
      <p>Rice mill software, priced per mill, by the tonnes of rice it makes in a day. Every plan has every feature, government CMR included, with no charge per user. Hosting, backups, updates and help for your staff are in the price.</p>
      <div className="lg-table-wrap">
        <table className="lg-table">
          <thead>
            <tr><th>Plan</th><th>Rice a day, tonnes</th><th>A month</th><th>A year</th></tr>
          </thead>
          <tbody>
            {MILLINGO_PLANS.map((p) => (
              <tr key={p.name}><td><strong>{p.name}</strong></td><td>{p.rice}</td><td>{monthOf(p)}</td><td>{yearOf(p)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Paying yearly costs 10 months, not 12. A mill making over 80 tonnes of rice a day is priced after a discussion and a visit to the factory. A one-time configuration charge is quoted after we visit your mill. See <Link href="/pages/millingo.html">what Millingo does</Link> and <Link href="/pages/rice-mill-software-price.html">what rice mill software costs</Link>.</p>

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
      <p>Yes. Svasamm One is one app for businesses in other countries too. Your currency, your tax (VAT, GST or sales tax) and payroll rules are set up for your country during onboarding, and e-invoicing is arranged with a local partner on request. Pricing is in your currency on request: <Link href="/pages/contact.html">contact us</Link> with your country and team size. See <Link href="/erp-software">ERP software for any country</Link>, or Svasamm in <Link href="/ae">the UAE</Link>, <Link href="/sa">Saudi Arabia</Link>, <Link href="/sg">Singapore</Link> and <Link href="/uk">the UK</Link>.</p>

      <h2>Tax and invoices</h2>
      <p>All prices exclude 18% GST. A GST tax invoice is issued for every charge.</p>

      <h2>Cancelling and refunds</h2>
      <p>See our <Link href="/refund-policy">Refund and cancellation policy</Link> and the <Link href="/terms#subscriptions">subscription terms</Link>.</p>
    </LegalPage>
  );
}
