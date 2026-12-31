import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ProductPage, { endOf } from "./ProductPage";
import Ending from "./Ending";
import JsonLd from "./JsonLd";
import Crumbs from "./Crumbs";
import FaqAccordion from "./FaqAccordion";
import GuideBar from "./GuideBar";
import { Reading } from "./Article";
import { Icon } from "./Icon";
import { guideOf, sellOf, slugsOf } from "@/lib/countries/pages";
import { LANG, folder, type CC, type Guide } from "@/lib/countries/kit";
import { hreflangFor } from "@/lib/global-pages";
import { pickArt } from "@/lib/picks";
import { fitTitle, fitDescription } from "@/lib/seo-fit";
import { toRoute } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";
import type { ScreenCurrency } from "@/lib/screen-currency";

// A page inside a country's folder (svasamm#164): a selling page in the shared product body, or a guide to that country's law.
// app/<cc>/[slug]/page.tsx is three lines; the text is lib/countries/<cc>.ts.
type Params = { params: Promise<{ slug: string }> };
const PIN: Record<CC, ScreenCurrency> = { ae: "aed", sa: "sar", sg: "sgd", uk: "gbp" };
const CONTACT = toRoute("Contact.dc.html");

export const paramsFor = (cc: CC) => () => slugsOf(cc).map((slug) => ({ slug }));

export const metadataFor = (cc: CC) => async ({ params }: Params): Promise<Metadata> => {
  const { slug } = await params, s = sellOf(cc, slug), g = guideOf(cc, slug);
  const url = `${SITE_URL}/${cc}/${slug}`, title = fitTitle(s?.seo.metaTitle ?? g!.metaTitle), description = fitDescription(s?.seo.metaDescription ?? g!.metaDescription);
  return {
    title: { absolute: title }, description,
    // A selling page has equals in the other countries; a guide is about one country's law and has none.
    alternates: { canonical: url, languages: s ? hreflangFor(`${cc}/${slug}`) : { [LANG[cc]]: url } },
    robots: { index: true, follow: true },
    openGraph: { type: s ? "website" : "article", title, description, url, images: [{ url: "/og.png", width: 1200, height: 630, alt: "Svasamm One: one system for the whole factory" }] },
  };
};

export const pageFor = (cc: CC) => async function CountryPage({ params }: Params) {
  const { slug } = await params, s = sellOf(cc, slug), g = guideOf(cc, slug);
  return (
    <>
      <JsonLd data={s?.jsonLd ?? g!.jsonLd} />
      <SiteHeader active="products" />
      <main id="main" className="flex-1">
        {s && <><ProductPage product={s} pin={PIN[cc]} /><Ending {...endOf(s)} /></>}
        {g && <CountryGuide g={g} />}
      </main>
      <SiteFooter end={s ? "none" : "lorry"} />
    </>
  );
};

function CountryGuide({ g }: { g: Guide }) {
  const f = folder(g.cc), solution = g.next.href.endsWith("hr-payroll-software") ? "hrms" : "erp";
  const more = [...f.guides.filter((x) => x.href !== g.path), ...f.sell.filter((x) => x.href !== g.next.href)];
  const top = pickArt(g.path);
  return (
    <div>
      <section data-section="hero" className="pp-hero-wash" style={{ borderBottom: "1px solid var(--sv-line)" }}>
        <div className="sv-wrap" style={{ padding: "22px 24px 0" }}><Crumbs name={g.name} /></div>
        <div className="sv-wrap sv-top" style={{ padding: "44px 24px 60px" }}>
          <div style={{ maxWidth: 860 }}>
            <h1 style={{ fontSize: "clamp(34px, 4.6vw, 62px)", maxWidth: "24ch", margin: "0 0 16px" }}>{g.title}</h1>
            <p style={{ fontSize: 16, color: "var(--sv-ink-3)", margin: 0 }}>
              By <Link href="/team" style={{ color: "inherit", textDecoration: "underline" }}>Mithun K. Singh</Link> · Official pages last read on {g.checked}
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
          <span className="cv cv-top" style={{ background: top.ground }}><img src={top.src} alt={`Drawing for the guide “${g.name}”`} width={400} height={345} /></span>
        </div>
      </section>
      <section data-read data-solution={solution} style={{ padding: "56px 0 40px" }}>
        <Reading title="In this post" sections={g.sections} lead={<p className="gd-lead">{g.intro}</p>}>
          <div className="sv-card" data-guide-cta style={{ padding: 34, margin: "56px 0 8px", background: "#dbe8ff", boxShadow: "var(--sv-hard)" }}>
            <h3 style={{ fontSize: 32, lineHeight: 1.05, margin: "0 0 12px" }}>Do this in your own business</h3>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--sv-ink-2)", margin: "0 0 22px" }}>
              Tell us how you do it today and how many people work with you. We show you the same work in Svasamm One, set up for {f.name}.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href={`${CONTACT}?solution=${solution}`} className="sv-btn sv-btn-primary">Talk to us <Icon name="ph-arrow-right" size={16} /></Link>
              <Link href={g.next.href} className="sv-btn sv-btn-secondary">{g.next.title}</Link>
            </div>
          </div>
        </Reading>
      </section>
      <section style={{ padding: "8px 0 72px" }}>
        <div className="sv-wrap">
          <h2 style={{ margin: "0 0 26px" }}>Frequently asked questions</h2>
          <div style={{ marginBottom: 48 }}><FaqAccordion faqs={g.faqs} /></div>
          <h2 style={{ margin: "0 0 26px" }}>More for {f.name}</h2>
          <div className="gp-row" data-count={3}>
            {more.slice(0, 6).map((l) => {
              const a = pickArt(l.href);
              return (
                <Link key={l.href} href={l.href} className="gp-card" data-evt="Related Click" data-evt-loc={l.href}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
                  <span className="gp-art" style={{ background: a.ground }}><img src={a.src} alt="" width={400} height={345} loading="lazy" /></span>
                  <span className="gp-title">{l.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <GuideBar product={solution} label="Svasamm One" contact={CONTACT} />
    </div>
  );
}
