import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Spot from "@/components/Spot";
import { DEPT } from "@/lib/departments";
import type { SpotName } from "@/lib/iso";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { MILLINGO_FEATURES } from "@/lib/millingo-features";
import { MILLINGO_PLANS } from "@/lib/millingo-plans";

const TITLE = "Millingo Features: Every Rice Mill Feature, Plan by Plan";
const DESC = "Every feature of Millingo rice mill software by department: gate, purchase, production, stock, gunny bags, CMR, sales, GST and accounts, in all four plans.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/pricing/features" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", title: TITLE, description: DESC, url: "/pricing/features", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Svasamm One: one system for the whole factory" }] },
};

const CRUMB_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ["Pricing", "/pricing"], ["Features", "/pricing/features"]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `https://svasamm.com${path}` })),
};

// Whose colour and building a group carries (lib/departments.ts).
const DEP: Record<string, SpotName> = { gate: "purchase", production: "production", stock: "stores", cmr: "dispatch", sales: "sales", accounts: "accounts" };

export default function Features() {
  return (
    <>
      <JsonLd data={[CRUMB_LD]} />
      <SiteHeader />
      <main id="main" className="flex-1 ml" data-solution="millingo">
        <section className="pp-hero-wash" style={{ borderBottom: "1px solid var(--sv-line)" }}>
          <div className="sv-wrap sv-top" style={{ paddingTop: 40, paddingBottom: 44 }}>
            <div>
            <p className="ml-crumb"><Link href="/">Home</Link> › <Link href="/pricing">Pricing</Link> › Features</p>
            <h1 style={{ margin: "0 0 12px" }}>Every Millingo feature, plan by plan</h1>
            <p className="ml-lead" style={{ marginBottom: 22 }}>You pay for the size of the mill, not for a feature.</p>
            <nav aria-label="Departments" className="ml-row" style={{ gap: 8 }}>
              {MILLINGO_FEATURES.map((d) => <a key={d.id} href={`#${d.id}`} className="ml-jump">{d.name}</a>)}
            </nav>
            </div>
            <Spot id="production" />
          </div>
        </section>
        <section className="ml-sec" style={{ paddingTop: 44 }}>
          <div className="sv-wrap">
            <table className="ml-tb ml-ft">
              <thead>
                <tr><th scope="col"><strong>Feature</strong></th>{MILLINGO_PLANS.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr>
              </thead>
              <tbody>
                <tr><th scope="row"><strong>Rice in a day, tonnes</strong></th>{MILLINGO_PLANS.map((p) => <td key={p.name}><strong>{p.rice}</strong></td>)}</tr>
                <tr><th scope="row"><strong>WhatsApp messages a month</strong> (from version 0.18.0)</th>{MILLINGO_PLANS.map((p) => <td key={p.name}><strong>{p.whatsapp}</strong></td>)}</tr>
                <tr><th scope="row"><strong>Emails</strong></th><td colSpan={4}><strong>Unlimited in every plan</strong></td></tr>
                {MILLINGO_FEATURES.map((d) => (
                  <Fragment key={d.id}>
                    <tr className="ml-dep"><th id={d.id} colSpan={5} scope="colgroup" style={DEP[d.id] && { background: DEPT[DEP[d.id]].color }}>{DEP[d.id] && <img src={`/art/${DEP[d.id]}.svg`} alt="" width={300} height={292} loading="lazy" />}{d.name}</th></tr>
                    {d.items.map((x) => (
                      <tr key={x}>
                        <th scope="row">{x}</th>
                        {MILLINGO_PLANS.map((p) => <td key={p.name}><Icon name="ph-check" size={18} weight="bold" /><span className="sr-only">Included</span></td>)}
                      </tr>
                    ))}
                    {d.note && <tr><td colSpan={5} className="ml-ftnote">{d.note}</td></tr>}
                  </Fragment>
                ))}
              </tbody>
            </table>
            <div className="ml-more">
              <span><strong>Want to see one of these working?</strong> Ask us to open it in the walkthrough.</span>
              <Link href="/pages/contact.html?solution=millingo" className="sv-btn sv-btn-primary">Book a walkthrough</Link>
              <Link href="/pricing" className="sv-btn sv-btn-secondary">Back to prices</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
