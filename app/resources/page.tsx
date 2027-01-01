import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";
import Cover from "@/components/Cover";
import { FEATURED } from "@/lib/covers";
import Spot from "@/components/Spot";
import ResourcesGrid from "@/components/ResourcesGrid";
import { HUB_CARDS, HUB_CATEGORIES } from "@/lib/resources";

// Every guide on the site in one place (15 Oct 2026) — svasamm.com had 57 articles and no
// index; they were reachable only from the Resources menu and product pages.
export const metadata: Metadata = {
  title: { absolute: "Factory, Rice Mill, Stock and Payroll Guides | Svasamm" },
  description:
    "Guides for factory and mill owners: custom milled rice, yield, stock checks, purchase, GST, attendance and payroll. Every figure dated and sourced.",
  alternates: { canonical: "/resources" },
  robots: { index: true, follow: true },
};

// Journeys are not articles, so the grid below cannot list them. The T4Suite one lives on its own site.
const WALKTHROUGHS = [
  { href: "/pages/millingo-paddy-in-rice-out.html", title: "Paddy in, rice out", body: "One load through Millingo, from the mill gate to the depot." },
  { href: "https://t4suite.com/how-it-works", title: "New client to paid bill", body: "One engagement through T4Suite, stage by stage." },
];

export default function Resources() {
  return (
    <>
      <SiteHeader active="resources" />
      <main id="main" className="flex-1">
        <section className="pp-hero-wash" style={{ borderBottom: "1px solid var(--sv-line)" }}>
          <div className="sv-wrap sv-top" style={{ padding: "64px 24px 48px" }}>
            <div>
            <h1 style={{ margin: "0 0 14px", maxWidth: "20ch" }}>Guides for the people who run factories and mills</h1>
            <p className="sv-muted" style={{ fontSize: 19.5, lineHeight: 1.6, maxWidth: "52ch", margin: 0 }}>
              Custom milled rice, yield, stock, purchase, attendance and payroll, and how our software is built. Every figure
              is dated and sourced.
            </p>
            </div>
            <Spot id="stores" />
          </div>
        </section>
        <section style={{ padding: "40px 0 88px" }}>
          <div className="sv-wrap">
            <div className="cv-two">
              {FEATURED.map((slug) => HUB_CARDS.find((c) => c.slug === slug)!).map((c) => (
                <Link key={c.slug} href={c.href} className="sv-card sv-card-i" data-evt="Featured Click" data-evt-loc={c.slug}>
                  <Cover slug={c.slug} />
                  <span><h2>{c.title}</h2><p>{c.excerpt}</p></span>
                </Link>
              ))}
            </div>
            <h2 className="rs-h">Walk-throughs</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 16, marginBottom: 40 }}>
              {WALKTHROUGHS.map((w) => (
                <a key={w.href} href={w.href} className="sv-card sv-card-i rs-walk" data-evt="Walkthrough Click" data-evt-loc={w.href}>
                  <strong>{w.title}</strong>
                  <span>{w.body}</span>
                </a>
              ))}
            </div>
            <ResourcesGrid cards={HUB_CARDS} categories={HUB_CATEGORIES.map(({ key, label }) => ({ key, label }))} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
