import type { Block, Faq, Feature, Product } from "../types";
import type { Machine } from "../plant";
import { FOLDERS, type CountryCode } from "../country-nav";
import { SITE_URL } from "../site";
import { faqPageLd } from "../products";
import ae from "./law/ae.json";
import sa from "./law/sa.json";
import sg from "./law/sg.json";
import uk from "./law/uk.json";

// The pages inside a country's folder (Mithun, 31 Dec 2026, svasamm#164): four selling pages (the country page itself is the
// first) and four guides, for the UAE, Saudi Arabia, Singapore and the UK. The text is lib/countries/<cc>.ts.
// ⛔ Every figure of law comes from lib/countries/law/<cc>.json: official page, exact words, the day it was read. A page names the
// facts it uses, and its table of sources is built from them. web-dev tools/law_watch.py re-reads them every Monday.
// ⛔ E-invoicing and salary files abroad are done by us and PLANNED with the client. Never "included", "ready", "compatible" or
// "approved": svasamm-platform has none of them, and HMRC's terms forbid the words. No prices, no client, no local office claimed.
export type CC = "ae" | "sa" | "sg" | "uk";
export type Law = { id: string; guide: string; fact: string; value: string; law: string; url: string; quote: string; effective: string; read: boolean; note: string; checked: string };
export const LAW: Record<CC, Law[]> = { ae, sa, sg, uk } as Record<CC, Law[]>;
export const CC_OF: Record<CountryCode, CC> = { AE: "ae", SA: "sa", SG: "sg", GB: "uk" };
export const LANG: Record<CC, string> = { ae: "en-AE", sa: "en-SA", sg: "en-SG", uk: "en-GB" };
export const MONEY: Record<CC, string> = { ae: "AED", sa: "SAR", sg: "SGD", uk: "GBP" };
export const folder = (cc: CC) => FOLDERS.find((f) => f.base === `/${cc}`)!;

export const p = (h: string, text: string): Block => ({ type: "p", h, text });
export const note = (h: string, text: string): Block => ({ type: "note", h, text });
export const table = (h: string, cols: string[], rows: string[][]): Block => ({ type: "table", h, cols, rows });
export const list = (h: string, items: [string, string][]): Block => ({ type: "list", h, items: items.map(([b, t]) => ({ b, t })) });
export const f = (icon: string, title: string, body: string): Feature => ({ icon, title, body });

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };

/** The official pages behind this page. A wrong id stops the build. */
export function sources(cc: CC, ids: string[]): Block {
  return table("Official sources for this page", ["What it says", "Official page", "Read on"], ids.map((id) => {
    const l = LAW[cc].find((x) => x.id === id);
    if (!l || !l.read) throw new Error(`lib/countries: no read fact ${id}`);
    return [l.fact, `[${l.law.replace(/[[\]]/g, "")}](${l.url.replace(/\(/g, "%28").replace(/\)/g, "%29")})`, day(l.checked)];
  }));
}

// What Svasamm One does, the same in every country. Checked against svasamm-platform on 31 Dec 2026 with the worldwide pages.
export const PEOPLE = table("What Svasamm People does", ["Part", "What it does"], [
  ["Staff records", "Joining date, pay, bank details and documents. A list can be imported from a spreadsheet."],
  ["Shifts and attendance", "Punches from a biometric machine, a phone inside the workplace or a supervisor's entry, each judged against the shift. A night shift belongs to the day it started."],
  ["Leave and holidays", "Balances for each type of leave. A supervisor decides each request."],
  ["Pay run", "The month's pay from the days worked, leave and overtime, with each payslip open to the days behind it."],
  ["Final settlement", "When somebody leaves, the last pay is worked out from the same records and paid once."],
  ["Books", "The pay run posts its entry to the accounts, so salary cost reaches the right cost centre."],
]);
export const MAKING = table("What the factory side does", ["Part", "What it does"], [
  ["Purchase", "Indent, order, goods received and the supplier's bill, matched before anyone pays."],
  ["Stores", "Stock by warehouse at moving-average cost, with transfers, counts and reorder levels."],
  ["Batches and jobs", "Material issued, labour and power added, output and scrap recorded, and the cost of each batch."],
  ["Quality", "Checks on goods received and on output, with the result kept beside the batch."],
  ["Sales and dues", "Orders, dispatch, invoices, credit limits and what each customer owes, by age."],
  ["Accounts", "Ledgers, cost centres, budgets, fixed assets and a month that can be locked."],
]);
export const FOOD = table("What the food side does", ["Part", "What it does"], [
  ["Materials in", "Raw material and packing received against the order, weighed, checked and paid for on what was accepted."],
  ["Recipe and batch", "What a batch should use, what it did use, and the difference in quantity and money."],
  ["Yield and by-products", "Good output, waste and what can be sold, each weighed and valued."],
  ["Packing", "Bulk into packs of each size, with packing material taken from stock."],
  ["Dispatch and dues", "What left, for whom, on which invoice, and what is still owed."],
  ["Cost", "Material, power and labour on each batch, so a price increase is seen on the product it hits."],
]);

type Kind = "hr" | "make" | "food";
export const KIND: Record<Kind, { slug: string; service: string; solution: string; worldwide: string }> = {
  hr: { slug: "hr-payroll-software", service: "Human Resource Management Software", solution: "hrms", worldwide: "/hrms-software" },
  make: { slug: "manufacturing-erp-software", service: "Manufacturing ERP Software", solution: "erp", worldwide: "/manufacturing-erp-software" },
  food: { slug: "food-erp-software", service: "Food Manufacturing Software", solution: "erp", worldwide: "/food-manufacturing-software" },
};
type SellText = {
  title: string; description: string; name: string; tagline: string; blurb: string; featuresTitle: string; features: Feature[]; builtFor: string[];
  guideTitle: string; sections: Block[]; law: string[]; faqs: Faq[]; cta: { title: string; body: string };
};
const crumbs = (cc: CC, name: string, url: string) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: folder(cc).name.replace(/^the /, ""), item: `${SITE_URL}/${cc}` },
    { "@type": "ListItem", position: 3, name, item: url },
  ],
});
const AREA: Record<CC, string> = { ae: "United Arab Emirates", sa: "Saudi Arabia", sg: "Singapore", uk: "United Kingdom" };

/** One heading of links, the folder's own pages first, for "Where to go next". */
const near = (cc: CC, self: string) => ({
  title: "Related pages", intro: "", grid: "1fr",
  columns: [{ heading: folder(cc).name, icon: "ph-map-pin", links: [...folder(cc).guides, ...folder(cc).sell].filter((l) => l.href !== self).map((l) => ({ title: l.name, href: l.href })) }],
});
export const nearCountry = (cc: CC) => near(cc, `/${cc}`);

export function sell(cc: CC, kind: Kind, t: SellText): Product {
  const k = KIND[kind], path = `/${cc}/${k.slug}`, url = SITE_URL + path;
  const guide = { title: t.guideTitle, sections: [...t.sections, sources(cc, t.law)] };
  return {
    id: `${cc}-${k.slug}`, solution: k.solution, name: t.name, badge: AREA[cc], tagline: t.tagline, blurb: t.blurb, ctaPrimary: "Talk to us",
    featuresTitle: t.featuresTitle, features: t.features, builtFor: t.builtFor, resources: near(cc, path), guide, faqs: t.faqs,
    cta: { ...t.cta, primary: "Talk to us" },
    seo: { metaTitle: t.title, metaDescription: t.description, canonical: url, ogType: "website", ogTitle: t.title, ogDescription: t.description },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: t.name, serviceType: k.service, description: t.description,
        provider: { "@type": "Organization", name: "Svasamm Research Pvt Ltd", url: SITE_URL }, areaServed: { "@type": "Country", name: AREA[cc] }, url },
      crumbs(cc, t.name, url), faqPageLd(t.faqs),
    ],
  };
}

export type Guide = {
  cc: CC; slug: string; path: string; id: string; art: string; title: string; name: string; intro: string; sections: Block[]; faqs: Faq[]; law: string[];
  metaTitle: string; metaDescription: string; checked: string; jsonLd: object[]; next: { title: string; href: string };
};
type GuideText = Pick<Guide, "slug" | "title" | "metaTitle" | "metaDescription" | "intro" | "sections" | "faqs" | "law"> & { sell: Kind | "erp" };
const WRITTEN = "2026-12-31";

export function guide(cc: CC, t: GuideText): Guide {
  const path = `/${cc}/${t.slug}`, url = SITE_URL + path, nav = folder(cc).guides.find((g) => g.href === path);
  if (!nav) throw new Error(`lib/countries: ${path} is not in lib/country-nav.ts`);
  const src = sources(cc, t.law);
  const checked = t.law.map((id) => LAW[cc].find((l) => l.id === id)!.checked).sort()[0]; // the oldest reading, so the page never says better than it is
  const to = t.sell === "erp" ? folder(cc).sell[0] : folder(cc).sell.find((s) => s.href.endsWith(KIND[t.sell as Kind].slug))!;
  return {
    ...t, cc, path, id: `${cc}-${t.slug}`, art: nav.art, name: nav.name, sections: [...t.sections, src], checked: day(checked), next: { title: `${to.name} for ${folder(cc).name}`, href: to.href },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Article", headline: t.title, description: t.metaDescription,
        author: { "@type": "Person", name: "Mithun K. Singh", jobTitle: "Co-Founder", worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" } },
        publisher: { "@type": "Organization", name: "Svasamm" }, datePublished: WRITTEN, dateModified: checked > WRITTEN ? checked : WRITTEN, mainEntityOfPage: url },
      crumbs(cc, nav.name, url), faqPageLd(t.faqs),
    ],
  };
}

/** The drawing at the top and the processes under it, one set for each page (lib/processes.ts PLANT). */
export type Hero = [Machine, Machine, Machine, Machine];
