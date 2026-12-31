import { Fragment } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import ProcessLine from "./ProcessLine";
import { GUIDE_PLANT } from "@/lib/processes";
import GuideToc from "./GuideToc";
import FaqAccordion from "./FaqAccordion";
import { toRoute } from "@/lib/routes";
import Cover from "./Cover";
import type { Article, Block, ListItem } from "@/lib/types";
import { MILLINGO_TOUR, BUSINESS, ONE, GUIDE_SCREEN } from "@/lib/site";
import { FOOD_GUIDE_SLUGS } from "@/lib/food-articles";
import { anchor, relatedCards } from "@/lib/resources";
import ProductLogo from "./ProductLogo";
import GuideBar from "./GuideBar";
import ScreenImage from "./ScreenImage";
import { PRODUCT_MOMENTS, DEMO_LABEL, SEE_DEFAULT } from "@/lib/product-moments";
import { withLinks } from "./inline-links";

const CONTACT = toRoute("Contact.dc.html");
const AUTHOR = "Mithun K. Singh";
// Products with no Svasamm One entry that still carry the guide bar, and the name it says.
const BAR_LABEL: Record<string, string> = { erp: "Svasamm ERP", platform: "Svasamm One" };

// **words** in an article's text render bold, so the point of a paragraph is seen at a glance.
// Body text only — titles, meta descriptions and the JSON-LD/FAQ markup stay plain.
// A [label](/path) link draws as a link (components/inline-links.tsx).
function rich(text: string): React.ReactNode {
  return withLinks(text, bold);
}

function bold(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.length === 1
    ? text
    : parts.map((part, i) => (i % 2 ? <strong key={i} style={{ fontWeight: 600, color: "var(--sv-ink)" }}>{part}</strong> : part));
}

function ListRow({ it }: { it: ListItem }) {
  const b = typeof it === "string" ? "" : (it.b ?? "");
  const t = typeof it === "string" ? it : (it.t ?? "");
  return (
    <li>
      <Icon name="ph-check" size={18} />
      <span>{b && <b>{b} </b>}{rich(t)}</span>
    </li>
  );
}

// One block of a guide. The look is .gd-* in app/theme.css.
export function BlockView({ b }: { b: Block }) {
  return (
    <>
      {b.h && <h2 id={anchor(b.h)} className="gd-h">{b.h}</h2>}
      {b.type === "p" && <p>{rich(b.text)}</p>}
      {b.type === "note" && <div className="gd-note">{rich(b.text)}</div>}
      {b.type === "list" && <ul className="gd-list">{b.items.map((it, i) => <ListRow key={i} it={it} />)}</ul>}
      {b.type === "table" && (
        <div className="sv-card gd-table">
          <table className="sv-table">
            <thead><tr>{b.cols.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

/** A guide's text with its contents beside it: the same reading page on a guide, a product and an industry. */
export function Reading({ sections, title, lead, children, after }: { sections: Block[]; title: string; lead?: React.ReactNode; children?: React.ReactNode; after?: (b: Block) => React.ReactNode }) {
  const items = sections.map((b) => b.h).filter((h): h is string => !!h).map((h) => ({ id: anchor(h), h }));
  const toc = items.length >= 3;
  return (
    <div className={`sv-wrap gd${toc ? "" : " gd-one"}`}>
      {toc && <GuideToc items={items} title={title} />}
      <div className="gd-body">
        {lead}
        {sections.map((b, i) => <Fragment key={i}><BlockView b={b} />{after?.(b)}</Fragment>)}
        {children}
      </div>
    </div>
  );
}

type Crumb = { name: string; href: string };
// Visible breadcrumb from the verbatim BreadcrumbList JSON-LD → matches the schema exactly.
function crumbsFrom(jsonLd: object[]): Crumb[] {
  const bc = jsonLd.find(
    (b) => (b as { "@type"?: string })["@type"] === "BreadcrumbList",
  ) as { itemListElement: { name: string; item: string }[] } | undefined;
  return (bc?.itemListElement ?? []).map((el) => ({
    name: el.name,
    href: el.item.replace("https://svasamm.com", ""),
  }));
}


// Reusable long-form article body. Ports Article.dc.html onto the --sv-* design system:
// brand-50 wash hero with a framed photo (when the slug has one, else copy-only), .sv-card
// prose surfaces + note callouts, .sv-table spec tables, a light .sv-card CTA, and the shared
// flat FAQ accordion. Server-rendered except the FAQ island. SEO/JSON-LD live on the route.
export default function ArticleView({ article: a }: { article: Article }) {
  const crumbs = crumbsFrom(a.jsonLd);
  const one = ONE[a.parentProduct];
  const moment = PRODUCT_MOMENTS[a.slug];
  // A Millingo guide asks for the demo first and says what the product page shows (WS-18).
  const demo = DEMO_LABEL[a.parentProduct];
  const seeWords = SEE_DEFAULT[a.parentProduct] ?? "";
  // A guide whose parent is not a Svasamm One tile (the purchase guides sit under the ERP) still
  // shows the screen GUIDE_SCREEN names for it.
  const screen = GUIDE_SCREEN[a.slug] ?? (one && (one.page ?? one.card));
  const next = relatedCards(a);
  return (
    <div>
      {/* Hero — brand-50 wash + (optional) framed photo */}
      <section
        className="pp-hero-wash"
        style={{ borderBottom: "1px solid var(--sv-line)" }}
      >
        <div className="sv-wrap" style={{ padding: "22px 24px 0" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              fontSize: 15.5,
              color: "var(--sv-ink-3)",
              flexWrap: "wrap",
            }}
          >
            {crumbs.map((c, i) => {
              const isLast = i === crumbs.length - 1;
              return (
                <span
                  key={i}
                  style={{ display: "inline-flex", alignItems: "center", gap: 7 }}
                >
                  {isLast ? (
                    <span style={{ color: "var(--sv-ink)" }}>{c.name}</span>
                  ) : (
                    <>
                      <Link href={c.href} style={{ color: "var(--sv-ink-2)" }}>
                        {c.name}
                      </Link>
                      <Icon
                        name="ph-caret-right"
                        size={14}
                        style={{ color: "var(--sv-ink-3)" }}
                      />
                    </>
                  )}
                </span>
              );
            })}
          </div>
        </div>
        <div
          className={"sv-wrap sv-top"}
          style={{ padding: "44px 24px 60px" }}
        >
          {/* No photo: the copy takes the reading width. 40ch with a 20ch title squeezed a
              long title into four lines on the left half of an empty hero (8 Oct 2026). */}
          <div style={{ maxWidth: 860 }}>
            <h1 style={{ fontSize: "clamp(34px, 4.6vw, 62px)", maxWidth: "24ch", margin: "0 0 16px" }}>
              {a.title}
            </h1>
            <p
              style={{
                fontSize: 16,
                color: "var(--sv-ink-3)",
                margin: 0,
              }}
            >
              {/* The author's name leads to the team page: a guide on money and law says who wrote it. */}
              {a.byline.startsWith(`By ${AUTHOR}`) ? (
                <>By <Link href="/team" style={{ color: "inherit", textDecoration: "underline" }}>{AUTHOR}</Link>{a.byline.slice(3 + AUTHOR.length)}</>
              ) : a.byline}
            </p>
            {/* On a rice-mill guide the demo and the phone are on the first screen (25 Dec 2026, WS-24): the
                first demo button used to be 4,000 to 6,700px down a phone. */}
            {a.parentProduct === "millingo" && demo && (
              <div data-guide-top style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
                <Link href={`${CONTACT}?solution=millingo`} className="sv-btn sv-btn-primary">{demo}</Link>
                <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`} className="sv-btn sv-btn-secondary">
                  <Icon name="ph-phone" size={16} /> Call us
                </a>
                <Link href={MILLINGO_TOUR} data-evt="Tour Click" data-evt-loc={a.slug}
                  style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "10px 4px", fontSize: 16.5, fontWeight: 600, color: "var(--sv-brand)" }}>
                  <Icon name="ph-play" size={15} /> Take the guided tour
                </Link>
              </div>
            )}
          </div>
          <Cover slug={a.slug} className="cv-top" alt={`Drawing for the guide “${a.title}”`} />
        </div>
      </section>

      {GUIDE_PLANT[a.slug] && <section data-section="process" aria-label={GUIDE_PLANT[a.slug].h}><ProcessLine title={GUIDE_PLANT[a.slug].h} ids={GUIDE_PLANT[a.slug].ids} /></section>}

      {/* Body — data-read: components/Tracker.tsx measures reading depth against it */}
      <section data-read data-solution={a.parentProduct} style={{ padding: "56px 0 40px" }}>
        <Reading
          title="In this post"
          sections={a.sections}
          lead={<p className="gd-lead">{a.intro}</p>}
          after={(b) => moment && b.h === moment.after && (
                /* The product moment (lib/product-moments.ts): the closing card's look, smaller,
                   where the reader meets the problem. */
                <aside
                  className="sv-card"
                  data-product-moment
                  style={{ padding: "22px 26px", margin: "14px 0 34px", background: "#fff0c4" }}
                >
                  {one && (
                    <div style={{ marginBottom: 8 }}>
                      <ProductLogo id={a.parentProduct} size={15} />
                    </div>
                  )}
                  <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--sv-ink)", margin: "0 0 12px" }}>{moment.text}</p>
                  <div style={{ display: "flex", gap: "8px 18px", flexWrap: "wrap", alignItems: "center", fontSize: 16.5 }}>
                    {demo ? (
                      <>
                        <Link href={`${CONTACT}?solution=${a.parentProduct}`} style={{ fontWeight: 600, color: "var(--sv-brand)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                          {demo} <Icon name="ph-arrow-right" size={14} />
                        </Link>
                        <Link href={toRoute(a.cta.productHref)} style={{ color: "var(--sv-ink-2)" }}>
                          {moment.see ?? seeWords}
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link href={toRoute(a.cta.productHref)} style={{ fontWeight: 600, color: "var(--sv-brand)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                          {moment.see ?? <>See how {a.cta.productLabel.replace(/^Explore /, "")} does it</>} <Icon name="ph-arrow-right" size={14} />
                        </Link>
                        <Link href={`${CONTACT}?solution=${a.parentProduct}`} style={{ color: "var(--sv-ink-2)" }}>
                          or book a free walkthrough
                        </Link>
                      </>
                    )}
                  </div>
                </aside>
              )}
        >
          {/* CTA card. A guide about a Svasamm One product ends on that product: its
              logo, its colour and its real screen — the reader has just read the problem. */}
          <div
            className="sv-card"
            data-guide-cta
            style={{
              padding: 34,
              margin: "56px 0 8px",
              background: "#dbe8ff",
              boxShadow: "var(--sv-hard)",
            }}
          >
            {one && (
              <div style={{ marginBottom: 16 }}>
                <ProductLogo id={a.parentProduct} size={18} />
              </div>
            )}
            <h3 style={{ fontSize: 32, lineHeight: 1.05, margin: "0 0 12px" }}>{a.cta.title}</h3>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.65,
                color: "var(--sv-ink-2)",
                margin: "0 0 22px",
              }}
            >
              {a.cta.body}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {demo ? (
                <>
                  <Link href={`${CONTACT}?solution=${a.parentProduct}`} className="sv-btn sv-btn-primary">
                    {demo} <Icon name="ph-arrow-right" size={16} />
                  </Link>
                  <Link href={toRoute(a.cta.productHref)} className="sv-btn sv-btn-secondary">
                    {moment?.see ?? seeWords}
                  </Link>
                </>
              ) : (
                <>
                  <Link href={toRoute(a.cta.productHref)} className="sv-btn sv-btn-primary">
                    {a.cta.productLabel} <Icon name="ph-arrow-right" size={16} />
                  </Link>
                  <Link href={`${CONTACT}?solution=${a.parentProduct}`} className="sv-btn sv-btn-secondary">
                    Book a free consultation
                  </Link>
                </>
              )}
            </div>
            {screen && (
              <ScreenImage
                screen={screen}
                pin="inr"
                loading="lazy"
                style={{
                  display: "block",
                  width: "100%",
                  marginTop: 24,
                  border: "1px solid var(--sv-line)",
                  borderRadius: "var(--sv-r)",
                }}
              />
            )}
          </div>
        </Reading>
      </section>

      {/* FAQ + Related */}
      <section style={{ padding: "8px 0 72px" }}>
        <div className="sv-wrap">
          <h2 style={{ margin: "0 0 26px" }}>
            Frequently asked questions
          </h2>
          <div style={{ marginBottom: 48 }}>
            <FaqAccordion faqs={a.faqs} />
          </div>
          {next.length > 0 && (
            <div style={{ paddingTop: 20 }}>
              <h2 style={{ margin: "0 0 26px" }}>Read next</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
                {next.map((c) => (
                  <Link key={c.slug} href={c.href} className="sv-card sv-card-i" data-evt="Related Click" data-evt-loc={c.slug}
                    style={{ display: "flex", flexDirection: "column", color: "var(--sv-ink)", overflow: "hidden" }}>
                    <Cover slug={c.slug} />
                    <span style={{ padding: 18, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: "var(--sv-ink-2)" }}>{c.categoryLabel}</span>
                    <span style={{ fontFamily: "var(--sv-display)", fontWeight: 700, fontSize: 21, lineHeight: 1.18, flex: 1 }}>{c.title}</span>
                    <span style={{ fontSize: 14.5, color: "var(--sv-ink-3)" }}>{c.minutes} min read</span>
                    </span>
                  </Link>
                ))}
              </div>
              <Link href="/resources" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 18, fontWeight: 500, fontSize: 16 }}>
                All guides <Icon name="ph-arrow-right" size={14} />
              </Link>
            </div>
          )}
        </div>
      </section>
      {/* The guide bar (components/GuideBar.tsx): a guide about a Svasamm One product, the food
          owner guides (lib/food-articles.ts), and since 18 Nov 2026 (Mithun: "no banner at the
          bottom") the ERP guides, the food ERP hub and the Why Svasamm pages. CRM, DMS, Service
          Desk and Svasamm Digital stay without it (left alone, 17 Nov). */}
      {(one || FOOD_GUIDE_SLUGS.has(a.slug) || a.parentProduct in BAR_LABEL) && (
        <GuideBar
          product={a.parentProduct}
          label={BAR_LABEL[a.parentProduct] ?? a.cta.productLabel.replace(/^Explore /, "")}
          contact={CONTACT}
        />
      )}
    </div>
  );
}
