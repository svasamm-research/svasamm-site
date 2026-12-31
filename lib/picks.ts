import { cover } from "./covers";

// "Where to go next" (Mithun, 31 Dec 2026, svasamm#162: up to 26 links in one box was "too much and confusing. Can it become
// intelligent?"). Three picks, not a list. The rule is plain, so it can be tested: a page already read is out, a page on the
// same subject as this page or as what was read before comes first, and a visitor abroad gets their own country's page.
export type Pick = { href: string; title: string };
export type Place = { path: string; read: string[]; country: string | null };
export const MAX = 3;
const COUNTRY_PAGE: Record<string, string> = { AE: "/ae", SA: "/sa", SG: "/sg", GB: "/uk" };
const SUBJECTS: [string, RegExp][] = [
  ["mill", /mill|paddy|cmr|gunny|grain|byproduct/], ["stores", /stock|reorder|three-way|vendor|erp|distribution|purchase|dms/],
  ["people", /hrms|payroll|attendance|professional-tax/], ["sell", /crm|sales|retail|service-desk|helpdesk|itsm|distributor/],
  ["make", /manufactur|food|steel|construct|transport|flour|dal|oil|poha/], ["office", /project|consult|gst|accounting/],
];
const subjects = (path: string) => SUBJECTS.filter(([, r]) => r.test(path)).map(([s]) => s);

export function pickThree(pool: Pick[], at: Place): Pick[] {
  const here = subjects(at.path), before = at.read.flatMap(subjects), own = at.country ? COUNTRY_PAGE[at.country] : undefined;
  const lands = Object.values(COUNTRY_PAGE);
  return pool
    .filter((p, i) => p.href.startsWith("/") && p.href !== at.path && pool.findIndex((q) => q.href === p.href) === i)
    .map((p, i) => {
      const s = subjects(p.href);
      let n = -i / 100;
      if (at.read.includes(p.href)) n -= 100;
      n += 2 * s.filter((x) => here.includes(x)).length + s.reduce((m, x) => m + Math.min(2, before.filter((y) => y === x).length), 0);
      if (p.href === own) n += 50;
      else if (lands.includes(p.href)) n -= 10; // another country's page helps nobody
      if (at.country && at.country !== "IN" && p.href.startsWith("/pages/")) n -= 5; // the /pages/ ones speak of India's law and prices
      return { p, n };
    })
    .sort((a, b) => b.n - a.n)
    .slice(0, MAX)
    .map((x) => x.p);
}

/** The drawing on a pick: a page's own, or the guide's cover. */
export function pickArt(href: string): { src: string; ground: string } {
  const slug = href.replace(/^\/(pages\/)?/, "").replace(/\.html$/, "");
  return href.startsWith("/pages/") ? cover(slug) : { src: `/art/plant-${slug}.svg`, ground: cover(slug).ground };
}
