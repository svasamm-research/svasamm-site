// Content types — shaped to the planned Sanity schemas (README §Content model) so the
// in-repo data can be migrated to Sanity later without touching components.

import type { Screen } from "./site";

export type Seo = {
  metaTitle: string;
  metaDescription: string;
  canonical: string; // absolute https://svasamm.com/pages/*.html
  ogType: "website" | "article";
  ogTitle?: string;
  ogDescription?: string;
};

export type Faq = { q: string; a: string };

// href: a capability journey stage, e.g. /pages/millingo-paddy-in-rice-out.html#qc
export type Feature = { icon: string; title: string; body: string; href?: string };

export type Tier = {
  name: string;
  for: string;
  price?: string;       // e.g. "₹2,499", shown large under `for`
  priceNote?: string[]; // one line each
  items: string[];
  cta: string;
  featured?: boolean;
  featuredLabel?: string;   // badge text; defaults to "Recommended" in ProductPage
};

// A single link in a product's Resources block or an article's Related list.
export type ResourceLink = { title: string; href: string; note?: string };

export type ResourceColumn = { heading: string; icon: string; links: ResourceLink[] };
export type ProductResources = {
  title: string;
  intro: string;
  grid: string; // CSS grid-template-columns from the prototype
  columns: ResourceColumn[];
};

export type Product = {
  id: string; // pid, e.g. "millingo"
  name: string;
  badge: string;
  tagline: string;
  blurb: string;
  ctaPrimary: string;
  featuresTitle: string;
  features: Feature[];
  tiers?: Tier[];
  tiersTitle?: string;
  builtFor: string[];
  resources?: ProductResources;
  faqs: Faq[];
  cta: { title: string; body: string; primary: string; secondary?: string };
  seo: Seo;
  jsonLd: object[]; // verbatim schema blocks from the prototype helmet
  // 17 Nov 2026: a long-form part under the resources, in the guides' prose (components/Article BlockView).
  guide?: { title: string; sections: Block[] };
  changed?: string; // the sitemap's lastmod when this page last changed by itself
  // 18 Dec 2026 (svasamm#118): the Millingo page's buyer lead. `definition` is the quotable sentence under the
  // H1; `updated` the visible "Updated ..." line; `price` the line under the tiers; `whatsappText` the chat's
  // first message; `ctaAfterTiers` puts the closing offer right after the tiers.
  buyer?: {
    definition: string;
    updated: string;
    price: { short: string; text: string; linkText: string; href: string }; // `short` is the line in the hero
    screens?: { title: string; note: string; items: { screen: Screen; title: string; body: string }[] };
    whatsappText: string;
    tour?: { title: string; body: string; href: string }; // the strip under the hero's buttons
    ctaAfterTiers?: boolean;
  };
  // 2 Dec 2026: the worldwide pages (lib/global-pages.ts) reuse this record and ProductPage.
  heroImage?: string; // a picture in /public when the id has no /hero/<id>.webp
  heroScreen?: Screen; // a real screen, shown as on the Svasamm One pages
  solution?: string; // the contact form's ?solution= value when it differs from id
};

// Article prose blocks — mirror Article.dc.html norm(): p | note | list | table.
export type ListItem = string | { b?: string; t?: string };
export type Block =
  | { type: "p"; h?: string; text: string }
  | { type: "note"; h?: string; text: string }
  | { type: "list"; h?: string; items: ListItem[] }
  | { type: "table"; h?: string; cols: string[]; rows: string[][] };

export type ArticleType = "guide" | "industry" | "state" | "compare";

export type Article = {
  slug: string; // canonical file key, e.g. "custom-milled-rice-cmr-process"
  type: ArticleType;
  parentProduct: string; // pid, e.g. "millingo"
  eyebrow: string;
  title: string;
  byline: string; // e.g. "Mithun K. Singh, Co-Founder"
  intro: string;
  sections: Block[];
  faqs: Faq[];
  related: ResourceLink[];
  // Article CTA band: heading + body, a primary link to the parent product, and a fixed
  // "Book a free consultation" → Contact (rendered by the component).
  cta: { title: string; body: string; productHref: string; productLabel: string };
  seo: Seo;
  jsonLd: object[];
  changed?: string; // sitemap lastmod when the page changed and its JSON-LD carries no dateModified
};
