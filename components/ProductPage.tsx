import Link from "next/link";
import { Icon } from "./Icon";
import FaqAccordion from "./FaqAccordion";
import { BlockView } from "./Article";
import { toRoute } from "@/lib/routes";
import type { Product } from "@/lib/types";
import { ONE } from "@/lib/site";
import ProductLogo from "./ProductLogo";
import { DEPT, deptsOf } from "@/lib/departments";
import ScreenImage from "./ScreenImage";
import ScreenWalk from "./ScreenWalk";
import { WALKS } from "@/lib/screen-walks";
import type { End } from "./Ending";
import type { ScreenCurrency } from "@/lib/screen-currency";
import GuideBar from "./GuideBar";
import { heroAlt } from "@/lib/hero-alts";
import { HERO_SLUGS } from "@/lib/heroes";
import { guideBarFor } from "@/lib/guide-bar";
import { BUSINESS } from "@/lib/site";

const CONTACT = toRoute("Contact.dc.html");
const SOLUTIONS = toRoute("Solutions.dc.html");
// Product-page contact CTAs carry the product id so the contact form pre-selects "Which solution?".
const CONTACT_FOR = (id: string) =>
  `${CONTACT}?solution=${encodeURIComponent(id)}`;

// Mono figcaption under the framed hero photo (ports ProductPage.dc.html capMap).
const HERO_CAPTION: Record<string, string> = {
  dms: "Across the distributor & OEM channel",
  erp: "One connected system",
  crm: "Relationships that close",
  "service-desk": "Support, on time",
};

// Reusable product-page body. Ports prototypes/ProductPage.dc.html onto the --sv-*
// design system (real .sv-card surfaces, framed hero photo on a brand-50 wash, navy
// CTA band). Server-rendered except the FAQ accordion. SEO/JSON-LD live on the route.
// `pin` fixes the screen's currency: an India page passes "inr", a country page its own; a worldwide page
// passes none and follows the visitor (USD in the HTML).
/** The page's last word, for components/Ending.tsx: the route puts it after everything else. */
export const endOf = (d: Product): End => ({ h: d.cta.title, p: d.cta.body, cta: d.cta.primary, href: CONTACT_FOR(d.solution ?? d.id) });

export default function ProductPage({ product: d, pin }: { product: Product; pin?: ScreenCurrency }) {
  // A Svasamm One product shows its own screen, in its own colour; the rest keep a photo.
  const one = ONE[d.id];
  const screen = one?.page ?? d.heroScreen;
  const depts = deptsOf(d.features.map((f) => f.title));
  const caption = screen?.caption ?? HERO_CAPTION[d.id] ?? "";
  const bar = guideBarFor(d);
  // No screen and no photo (a removed or not-yet-made image): the page keeps its gradient hero
  // and the text takes the full width, rather than a broken picture.
  const img = screen?.src ?? d.heroImage ?? (HERO_SLUGS.has(d.id) ? `/hero/${d.id}.webp` : null);
  return (
    <div data-read data-solution={d.solution ?? d.id}>
      {/* Hero — brand-50 wash + framed photo */}
      <section data-section="hero"
        className="pp-hero-wash"
        style={{ borderBottom: "1px solid var(--sv-line)" }}
      >
        <div className="sv-wrap" style={{ padding: "22px 24px 0" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "var(--sv-mono)",
              fontSize: 12,
              color: "var(--sv-ink-3)",
            }}
          >
            <Link href="/" style={{ color: "var(--sv-ink-3)" }}>
              Home
            </Link>
            <Icon name="ph-caret-right" size={11} />
            <Link href={SOLUTIONS} style={{ color: "var(--sv-ink-3)" }}>
              Solutions
            </Link>
            <Icon name="ph-caret-right" size={11} />
            <span style={{ color: "var(--sv-ink-2)" }}>{d.name}</span>
          </div>
        </div>
        <div className="sv-wrap pp-hero" style={{ padding: "52px 24px 72px", ...(img ? {} : { gridTemplateColumns: "1fr" }) }}>
          <div>
            {one && (
              <div className="sv-light" style={{ display: "inline-block", marginBottom: 20, padding: "9px 14px", background: "#fff", border: "2px solid #0b1b2b", borderRadius: 10 }}>
                <ProductLogo id={d.id} size={20} />
              </div>
            )}
            <h1 style={{ maxWidth: d.buyer ? "20ch" : "15ch", margin: "0 0 18px" }}>
              {d.tagline}
            </h1>
            {d.buyer && (
              <p style={{ fontSize: 18, lineHeight: 1.6, maxWidth: "46ch", margin: "0 0 14px", color: "var(--sv-ink)" }}>
                {d.buyer.definition}
              </p>
            )}
            {!d.buyer && (
            <p
              className="sv-muted"
              style={{
                fontSize: 18,
                lineHeight: 1.6,
                maxWidth: "38ch",
                margin: "0 0 30px",
              }}
            >
              {d.blurb}
            </p>
            )}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link
                href={CONTACT_FOR(d.solution ?? d.id)}
                className="sv-btn sv-btn-primary sv-btn-lg"
              >
                {d.ctaPrimary}
              </Link>
              {/* A buyer page offers the phone beside the demo (25 Dec 2026, WS-22): mill owners call. */}
              {d.buyer ? (
                <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`} className="sv-btn sv-btn-secondary sv-btn-lg">
                  <Icon name="ph-phone" size={17} /> Call us
                </a>
              ) : (
                <a
                  href="#pp-features"
                  className="sv-btn sv-btn-secondary sv-btn-lg"
                >
                  See capabilities
                </a>
              )}
            </div>
            {d.buyer?.tour && (
              <Link
                href={d.buyer.tour.href}
                data-evt="Tour Click"
                data-evt-loc="product page"
                style={{
                  display: "flex", alignItems: "center", gap: 12, marginTop: 16, padding: "12px 14px", maxWidth: 460,
                  border: "1px solid var(--sv-brand-300)", borderRadius: 10, background: "var(--sv-brand-50)",
                  color: "var(--sv-ink)", fontSize: 15, lineHeight: 1.4,
                }}
              >
                <span style={{ flex: "none", width: 34, height: 34, borderRadius: "50%", background: "var(--sv-brand)", color: "var(--sv-on-brand, #fff)", display: "grid", placeItems: "center" }}>
                  <Icon name="ph-play" size={16} />
                </span>
                <span>
                  <strong style={{ display: "block", fontWeight: 600 }}>{d.buyer.tour.title}</strong>
                  {d.buyer.tour.body}
                </span>
              </Link>
            )}
            {d.buyer && (
              <p className="sv-muted" style={{ fontSize: 14, margin: "18px 0 0", lineHeight: 1.7 }}>
                <span style={{ display: "block", fontSize: 16, color: "var(--sv-ink)" }}>
                  <strong style={{ fontWeight: 600 }}>{d.buyer.price.short}</strong>, plus one-time configuration
                </span>
                <a
                  href={`https://wa.me/${BUSINESS.phone.replace(/\D/g, "")}?text=${encodeURIComponent(d.buyer.whatsappText)}`}
                  data-evt="WhatsApp Click"
                  data-evt-loc="product page"
                  style={{ fontWeight: 600, color: "var(--sv-brand)" }}
                >
                  Ask on WhatsApp
                </a>
                {" · "}
                {d.buyer.updated}
              </p>
            )}
            {d.buyer && (
              <p className="sv-muted" style={{ fontSize: 16, lineHeight: 1.6, maxWidth: "46ch", margin: "18px 0 0" }}>
                {d.blurb}
              </p>
            )}
          </div>
          {img && (
          <div style={{ position: "relative", paddingRight: one?.phone ? 40 : 0 }}>
          <figure
            className="sv-card"
            style={{
              padding: 10,
              boxShadow: "var(--sv-sh-3)",
              overflow: "hidden",
              ...(one && { borderTop: `4px solid ${one.fill}` }),
            }}
          >
            {/* A real screen keeps its own shape; a licensed photo is cropped to 4:3. */}
            {screen ? (
              <ScreenImage
                screen={screen}
                pin={pin}
                alt={caption}
                loading="eager"
                style={{ width: "100%", border: "1px solid var(--sv-line)", borderRadius: "var(--sv-r)" }}
              />
            ) : (
              <img
                src={img}
                alt={heroAlt(d.id)}
                loading="eager"
                style={{
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectFit: "cover" as const,
                  borderRadius: "var(--sv-r)",
                }}
              />
            )}
            <figcaption
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 8px 4px",
                fontFamily: "var(--sv-mono)",
                fontSize: 12,
                color: "var(--sv-ink-3)",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: one?.fill ?? "var(--sv-teal)",
                  flex: "none",
                }}
              />
              {caption}
            </figcaption>
          </figure>
          {one?.phone && (
            <img
              src={one.phone.src}
              alt={one.phone.caption}
              style={{
                position: "absolute",
                right: 0,
                bottom: -24,
                width: "26%",
                borderRadius: 18,
                border: "5px solid var(--sv-ink)",
                boxShadow: "var(--sv-sh-3)",
                background: "#fff",
              }}
            />
          )}
          </div>
          )}
        </div>
      </section>

      {/* The product itself, on a laptop that stays while the story scrolls (lib/screen-walks.ts). */}
      {WALKS[d.id] && <ScreenWalk walk={WALKS[d.id]} pin={pin} />}

      {/* Capabilities */}
      <section data-section="capabilities" id="pp-features" style={{ padding: "88px 0" }}>
        <div className="sv-wrap">
          <h2 style={{ margin: "0 0 32px" }}>{d.featuresTitle}</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: 18,
            }}
          >
            {d.features.map((f, i) => {
              const Card = f.href ? Link : "div";
              const dept = depts?.[i];
              return (
              <Card
                key={i}
                href={f.href as string}
                className={`sv-card${f.href ? " sv-card-i" : ""}${depts ? " dp-card" : ""}`}
                style={depts ? ({ color: "var(--sv-ink)", "--c": dept ? DEPT[dept].color : "#fff" } as React.CSSProperties) : { display: "flex", gap: 16, padding: 24, color: "var(--sv-ink)" }}
                {...(f.href ? { "data-evt": "Capability Click", "data-evt-loc": f.href.split("#")[1] } : {})}
              >
                {dept ? (
                  // eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file
                  <span className="dp-sign"><img src={`/art/${dept}.svg`} alt="" width={300} height={292} loading="lazy" /><b>{DEPT[dept].name}</b></span>
                ) : depts ? (
                  <span className="dp-sign"><Icon name={f.icon} size={44} /></span>
                ) : (
                  <span className="sv-chip sv-chip-sm"><Icon name={f.icon} size={19} /></span>
                )}
                <div>
                  <h3 style={{ fontSize: 17, margin: "0 0 5px" }}>{f.title}</h3>
                  <p
                    className="sv-muted"
                    style={{ fontSize: 14, lineHeight: 1.55, margin: 0 }}
                  >
                    {f.body}
                  </p>
                  {f.href && (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 10, fontSize: 13.5, fontWeight: 500, color: "var(--sv-brand)" }}>
                      See it, step by step <Icon name="ph-arrow-right" size={13} />
                    </span>
                  )}
                </div>
              </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tiers (optional) */}
      {d.tiers && d.tiers.length > 0 && (
        <section data-section="tiers"
          style={{
            padding: "88px 0",
            background: "var(--sv-bg-subtle)",
            borderTop: "1px solid var(--sv-line)",
            borderBottom: "1px solid var(--sv-line)",
          }}
        >
          <div className="sv-wrap">
            <div style={{ marginBottom: 38 }}>
              <h2 style={{ margin: 0 }}>{d.tiersTitle}</h2>
            </div>
            <div
              className="pp-two"
              style={{
                display: "grid",
                gridTemplateColumns: d.tiers.length > 3 ? "repeat(auto-fit, minmax(240px, 1fr))" : "1fr 1fr 1fr",
                gap: 18,
              }}
            >
              {d.tiers.map((t, i) => (
                <div
                  key={i}
                  className="sv-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: 30,
                    position: "relative",
                    borderColor: t.featured
                      ? "var(--sv-brand-300)"
                      : "var(--sv-line)",
                    boxShadow: t.featured ? "var(--sv-sh-2)" : "var(--sv-sh-1)",
                  }}
                >
                  {t.featured && (
                    <span
                      className="sv-tag sv-tag-brand"
                      style={{ position: "absolute", top: -11, left: 30 }}
                    >
                      {t.featuredLabel ?? "Most popular"}
                    </span>
                  )}
                  <h3 style={{ fontSize: 21, margin: "0 0 6px" }}>{t.name}</h3>
                  <p
                    className="sv-muted"
                    style={{ fontSize: 14, margin: t.price ? "0 0 12px" : "0 0 20px", minHeight: t.price ? 0 : 42 }}
                  >
                    {t.for}
                  </p>
                  {t.price && (
                    <p style={{ margin: "0 0 20px" }}>
                      <strong style={{ display: "block", fontSize: 27, fontWeight: 600, lineHeight: 1.2 }}>{t.price}</strong>
                      {t.priceNote?.map((n) => <span key={n} className="sv-muted" style={{ display: "block", fontSize: 13 }}>{n}</span>)}
                    </p>
                  )}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 11,
                      flex: 1,
                    }}
                  >
                    {t.items.map((it, j) => (
                      <div
                        key={j}
                        style={{
                          display: "flex",
                          gap: 10,
                          fontSize: 14,
                          color: "var(--sv-ink-2)",
                          lineHeight: 1.45,
                        }}
                      >
                        <Icon
                          name="ph-check"
                          size={15}
                          style={{
                            color: "var(--sv-brand)",
                            flex: "none",
                            marginTop: 2,
                          }}
                        />
                        {it}
                      </div>
                    ))}
                  </div>
                  <Link
                    href={CONTACT_FOR(d.solution ?? d.id)}
                    className={`sv-btn ${t.featured ? "sv-btn-primary" : "sv-btn-secondary"} sv-btn-block`}
                    style={{ marginTop: 28 }}
                  >
                    {t.cta}
                  </Link>
                </div>
              ))}
            </div>
            {d.buyer && (
              <p style={{ fontSize: 15.5, margin: "26px 0 0" }}>
                {d.buyer.price.text}{" "}
                <Link href={d.buyer.price.href} style={{ fontWeight: 600, color: "var(--sv-brand)" }}>
                  {d.buyer.price.linkText}
                </Link>
              </p>
            )}
          </div>
        </section>
      )}

      {/* The long-form part (17 Nov 2026): what a buyer reads before booking a walkthrough. */}
      {d.guide && (
        <section data-section="detail" style={{ padding: "56px 0 0" }}>
          <div className="sv-wrap" style={{ maxWidth: 760 }}>
            <h2 style={{ margin: "0 0 8px" }}>{d.guide.title}</h2>
            {d.guide.sections.map((b, i) => (
              <BlockView key={i} b={b} />
            ))}
          </div>
        </section>
      )}

      {/* Built for and the guides sit just above the FAQ (Mithun, 2 Dec 2026): the page sells first. */}
      {/* Built for */}
      <section data-section="built-for" style={{ padding: "64px 0 48px" }}>
        <div className="sv-wrap">
          <h2 style={{ fontSize: 24, margin: "0 0 18px" }}>Built for</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {d.builtFor.map((b, i) => (
              <span
                key={i}
                className="sv-tag sv-tag-outline"
                style={{
                  fontSize: 13,
                  padding: "7px 14px",
                  textTransform: "none",
                  letterSpacing: 0,
                  fontFamily: "var(--sv-font)",
                }}
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Resources (optional) */}
      {d.resources && (
        <section data-section="guides" style={{ padding: "16px 0 0" }}>
          <div className="sv-wrap">
            <div className="sv-card" style={{ padding: 36 }}>
              <h2 style={{ fontSize: 28, margin: "0 0 8px" }}>
                {d.resources.title}
              </h2>
              <p
                className="sv-muted"
                style={{ fontSize: 15, margin: "0 0 30px", maxWidth: "44em" }}
              >
                {d.resources.intro}
              </p>
              <div
                className="pp-two"
                style={{
                  display: "grid",
                  gridTemplateColumns: d.resources.grid,
                  gap: 26,
                }}
              >
                {d.resources.columns.map((col, i) => (
                  <div key={i}>
                    <div
                      style={{
                        fontFamily: "var(--sv-mono)",
                        fontSize: 11,
                        letterSpacing: ".08em",
                        textTransform: "uppercase",
                        color: "var(--sv-ink-3)",
                        marginBottom: 14,
                      }}
                    >
                      {col.heading}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 11,
                      }}
                    >
                      {col.links.map((g, j) => (
                        <Link
                          key={j}
                          href={toRoute(g.href)}
                          className="pp-reslink"
                        >
                          <Icon
                            name={col.icon}
                            size={17}
                            style={{
                              color: "var(--sv-brand)",
                              flex: "none",
                              marginTop: 2,
                            }}
                          />
                          {g.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section data-section="faq" style={{ padding: "88px 0 72px" }}>
        <div className="sv-wrap" style={{ maxWidth: 880 }}>
          <h2 style={{ fontSize: 28, margin: "0 0 22px" }}>
            Frequently asked questions
          </h2>
          <FaqAccordion faqs={d.faqs} />
        </div>
      </section>

      {/* The guide bar (components/GuideBar.tsx), 2 Dec 2026: slides up after 45 s or halfway
          through the page, hides over the closing card above. See lib/guide-bar.ts for where. */}
      {bar && <GuideBar {...bar} contact={CONTACT} />}
    </div>
  );
}
