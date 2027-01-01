export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { PRODUCT_BY_SLUG } from "@/lib/products";
import { ARTICLE_BY_SLUG } from "@/lib/article-registry";
import { CORE_BY_SLUG } from "@/lib/pages";
import { JOURNEY_BY_SLUG } from "@/lib/journeys";
import { SITE_URL } from "@/lib/site";
import { isIndexed } from "@/lib/indexing";
import { PRODUCT_MOMENTS, MOMENTS_CHANGED } from "@/lib/product-moments";
import { ARTICLE_DEPTH } from "@/lib/article-depth";
import { GLOBAL_PRODUCT_BY_SLUG } from "@/lib/global-pages";
import { COUNTRY_PAGES } from "@/lib/countries/pages";
import { MILL_PAGE_BY_SLUG, MILL_PAGES_CHANGED } from "@/lib/mill-pages";
import { LAST_RELEASE_CHANGED, LAST_RELEASE_DAY, RELEASE_CHANGED, RELEASE_DAY } from "@/lib/release-changed";

// All indexable routes: home + legal + every /pages/*.html (products, articles, Solutions,
// Contact). Canonicals come straight from each record's SEO, so the sitemap can't drift
// from the pages themselves.
//
// lastmod is what makes a re-submitted sitemap mean anything: Google recrawls pages whose date
// moved. It was one fixed "2026-07-16" for every page until 13 Oct 2026, so resubmitting after
// a release told Google nothing had changed. A page's date is the later of its own
// dateModified (articles carry one in their JSON-LD) and SITE_CHANGED.
//
// ⛔ BUMP SITE_CHANGED when a release changes what EVERY page shows — the header, the footer,
// the shared closing box. Do not bump it for a change to one page: that page's own date moves.
const SITE_CHANGED = "2026-10-15"; // v0.9: Resources hub, contents list and related cards on every guide

const later = (a: string, b?: string) => (b && b > a ? b : a);
const modifiedOf = (jsonLd: object[]) =>
  (jsonLd.find((b) => "dateModified" in b) as { dateModified?: string } | undefined)?.dateModified;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...Object.values(PRODUCT_BY_SLUG).map((p) => ({ url: p.seo.canonical, lastModified: later(SITE_CHANGED, p.changed) })),
    ...Object.values(ARTICLE_BY_SLUG).map((a) => ({
      url: a.seo.canonical,
      lastModified: later(
        later(later(SITE_CHANGED, modifiedOf(a.jsonLd)), PRODUCT_MOMENTS[a.slug] ? MOMENTS_CHANGED : undefined),
        later(ARTICLE_DEPTH[a.slug]?.changed ?? SITE_CHANGED, a.changed),
      ),
    })),
    // The worldwide pages (2 Dec 2026): new urls beside the India pages.
    ...Object.values(GLOBAL_PRODUCT_BY_SLUG).map((g) => ({ url: g.seo.canonical, lastModified: "2026-12-02" })),
    ...COUNTRY_PAGES.map((url) => ({ url, lastModified: "2026-12-31" })), // svasamm#164
    ...Object.values(MILL_PAGE_BY_SLUG).map((m) => ({ url: m.seo.canonical, lastModified: MILL_PAGES_CHANGED })),
    ...Object.values(CORE_BY_SLUG).map((c) => ({ url: c.seo.canonical, lastModified: SITE_CHANGED })),
    ...Object.values(JOURNEY_BY_SLUG).map((j) => ({ url: j.seo.canonical, lastModified: later(SITE_CHANGED, j.changed) })),
  ];

  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: "2026-12-18", changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/resources`, lastModified: SITE_CHANGED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/team`, lastModified: SITE_CHANGED, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/jobs`, lastModified: SITE_CHANGED, changeFrequency: "weekly", priority: 0.6 },
    // A noindex page is never listed: lib/indexing.ts is the one list both read.
    ...pages.filter((p) => isIndexed(p.url)).map((p) => ({ ...p, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/privacy`, lastModified: "2026-10-01", changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: "2026-10-01", changeFrequency: "yearly", priority: 0.3 },
    // Billing pages the payment provider (Cashfree) reviews before approving the account.
    { url: `${SITE_URL}/pricing`, lastModified: "2026-10-01", changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/pricing/features`, lastModified: MILL_PAGES_CHANGED, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/refund-policy`, lastModified: "2026-10-01", changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/shipping-policy`, lastModified: "2026-10-01", changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/delete-account`, lastModified: "2026-10-01", changeFrequency: "yearly", priority: 0.2 },
  ];
  // What this release changed carries its day, whatever kind of page it is.
  return entries.map((e) => {
    const path = e.url.replace(SITE_URL, "") || "/";
    const day = RELEASE_CHANGED.has(path) ? RELEASE_DAY : LAST_RELEASE_CHANGED.has(path) ? LAST_RELEASE_DAY : undefined;
    return day ? { ...e, lastModified: later(String(e.lastModified), day) } : e;
  });
}
