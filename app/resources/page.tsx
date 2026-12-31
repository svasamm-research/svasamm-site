import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";
import Cover from "@/components/Cover";
import { FEATURED } from "@/lib/covers";
import Spot from "@/components/Spot";
import ResourcesGrid from "@/components/ResourcesGrid";
import { ALL_CARDS, CATEGORIES } from "@/lib/resources";

// Every guide on the site in one place (15 Oct 2026) — svasamm.com had 57 articles and no
// index; they were reachable only from the Resources menu and product pages.
export const metadata: Metadata = {
  title: { absolute: "Rice Mill, Payroll and Business Software Guides | Svasamm" },
  description:
    "Svasamm's guides: custom milled rice and state procurement, payroll and statutory compliance, healthcare and school marketing, and how our software is built.",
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
            <h1 style={{ margin: "0 0 14px", maxWidth: "20ch" }}>Guides written for the people who run the work</h1>
            <p className="sv-muted" style={{ fontSize: 18, lineHeight: 1.6, maxWidth: "52ch", margin: 0 }}>
              Custom milled rice and each state&apos;s procurement, payroll and statutory filing, and how our
              software is built — every figure dated and sourced.
            </p>
            </div>
            <Spot id="stores" />
          </div>
        </section>
        <section style={{ padding: "40px 0 88px" }}>
          <div className="sv-wrap">
            <div className="cv-two">
              {FEATURED.map((slug) => ALL_CARDS.find((c) => c.slug === slug)!).map((c) => (
                <Link key={c.slug} href={c.href} className="sv-card sv-card-i" data-evt="Featured Click" data-evt-loc={c.slug}>
                  <Cover slug={c.slug} />
                  <span><h2>{c.title}</h2><p>{c.excerpt}</p></span>
                </Link>
              ))}
            </div>
            <h2 style={{ fontSize: 20, margin: "0 0 12px" }}>Walk-throughs</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 16, marginBottom: 40 }}>
              {WALKTHROUGHS.map((w) => (
                <a key={w.href} href={w.href} className="sv-card" data-evt="Walkthrough Click" data-evt-loc={w.href} style={{ display: "block", padding: 20, color: "inherit", textDecoration: "none" }}>
                  <strong style={{ display: "block", marginBottom: 4 }}>{w.title}</strong>
                  <span className="sv-muted" style={{ fontSize: 15 }}>{w.body}</span>
                </a>
              ))}
            </div>
            <ResourcesGrid cards={ALL_CARDS} categories={CATEGORIES.map(({ key, label }) => ({ key, label }))} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
