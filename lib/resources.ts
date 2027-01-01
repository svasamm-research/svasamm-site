// What the Resources hub and an article's "related" cards know about every article
// (15 Oct 2026, ported from lucoze-website's blog pattern). One place derives the
// category, the read time and the date, so the hub and the article never disagree.
import { ARTICLE_BY_SLUG } from "./article-registry";
import type { Article, Block } from "./types";
import { toRoute } from "./routes";

// A category is the product an article serves. Order = the order of the chips.
export const CATEGORIES: { key: string; label: string; products: string[] }[] = [
  { key: "rice-mills", label: "Rice mills & CMR", products: ["millingo"] },
  { key: "payroll", label: "Attendance & payroll", products: ["hrms"] },
  { key: "factory", label: "Factory, stores & purchase", products: ["erp"] },
  { key: "business", label: "Sales, dealers & service", products: ["dms", "crm", "service-desk"] },
  { key: "healthcare", label: "Healthcare marketing", products: ["digital-healthcare"] },
  { key: "schools", label: "School marketing", products: ["digital-schools"] },
  { key: "why", label: "Why Svasamm", products: ["platform"] },
];
const CATEGORY_OF = Object.fromEntries(CATEGORIES.flatMap((c) => c.products.map((p) => [p, c])));

// Articles from the first, generated set carry no date; they went live with the site.
const SITE_LAUNCH = "2026-07-16";

const text = (b: Block): string => {
  const parts: string[] = [];
  const any = b as Record<string, unknown>;
  for (const k of ["h", "text"]) if (typeof any[k] === "string") parts.push(any[k] as string);
  if (Array.isArray(any.items)) for (const i of any.items as { b?: string; t?: string }[]) parts.push(`${i.b ?? ""} ${i.t ?? ""}`);
  if (Array.isArray(any.rows)) for (const r of any.rows as string[][]) parts.push(r.join(" "));
  return parts.join(" ");
};

export type Card = { slug: string; href: string; title: string; excerpt: string; category: string; categoryLabel: string; minutes: number; date: string };

export function cardOf(a: Article): Card {
  const words = [a.intro, ...a.sections.map(text), ...a.faqs.map((f) => `${f.q} ${f.a}`)].join(" ").split(/\s+/).length;
  const ld = a.jsonLd.find((b) => "datePublished" in b) as { datePublished?: string } | undefined;
  const cat = CATEGORY_OF[a.parentProduct] ?? CATEGORIES.find((c) => c.key === "business")!;
  const intro = a.intro.replace(/\*\*/g, ""); // a card shows plain text
  const excerpt = intro.length > 190 ? intro.slice(0, intro.lastIndexOf(" ", 185)) + "…" : intro;
  return {
    slug: a.slug, href: `/pages/${a.slug}.html`, title: a.title, excerpt, category: cat.key, categoryLabel: cat.label,
    minutes: Math.max(2, Math.round(words / 200)), date: ld?.datePublished ?? SITE_LAUNCH,
  };
}

export const ALL_CARDS: Card[] = Object.values(ARTICLE_BY_SLUG).map(cardOf)
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

/** Six cards to read next (three until 31 Dec 2026: new guides pushed older ones off every page, svasamm#159): the article's own related links first, then its category, newest first. */
export function relatedCards(a: Article, n = 6): Card[] {
  const own = a.related.map((r) => toRoute(r.href).match(/\/pages\/([^/]+)\.html$/)?.[1]).filter((s): s is string => !!s && s !== a.slug);
  const picked = own.map((s) => ALL_CARDS.find((c) => c.slug === s)).filter((c): c is Card => !!c);
  // The factory and the sales guides were one group until 31 Dec 2026 and still lead to each other.
  const cat = cardOf(a).category, near = cat === "factory" || cat === "business" ? ["factory", "business"] : [cat];
  for (const c of ALL_CARDS) if (picked.length < n && c.slug !== a.slug && near.includes(c.category) && !picked.includes(c)) picked.push(c);
  return picked.slice(0, n);
}

/** A heading's anchor, for the "In this post" list. */
export const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** What /resources and its chips show: guides for people who make things (Mithun, 31 Dec 2026). The clinic and school
 *  marketing guides keep their addresses for anyone sent a link; they were already kept out of Google (lib/indexing.ts). */
const OFF_HUB = new Set(["healthcare", "schools"]);
export const HUB_CARDS = ALL_CARDS.filter((c) => !OFF_HUB.has(c.category));
export const HUB_CATEGORIES = CATEGORIES.filter((c) => !OFF_HUB.has(c.key));
