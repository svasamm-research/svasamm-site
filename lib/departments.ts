import { DEPT_COLOR, type SpotName } from "./iso.ts";
// One look for each department, everywhere on the site (Mithun, 31 Dec 2026: "departments are clearly identified on the
// home page as well as across pages", svasamm#154): one name, one colour, one building. Home page, the factory road,
// ERP and industry feature cards, mill pages, the laptop's road and /pricing/features all read this.
export const DEPT: Record<SpotName, { name: string; color: string }> = {
  sales: { name: "Sales", color: DEPT_COLOR.sales },
  purchase: { name: "Purchase", color: DEPT_COLOR.purchase },
  quality: { name: "Quality", color: DEPT_COLOR.quality },
  stores: { name: "Stores", color: DEPT_COLOR.stores },
  production: { name: "Production", color: DEPT_COLOR.production },
  dispatch: { name: "Dispatch", color: DEPT_COLOR.dispatch },
  accounts: { name: "Accounts", color: DEPT_COLOR.accounts },
  people: { name: "People", color: DEPT_COLOR.people },
};

// Whose work a feature card is, read from its title; the first line that fits wins.
const WORDS: [RegExp, SpotName][] = [
  [/quality|grading/i, "quality"],
  [/credit limit|invoices|sales|billing/i, "sales"],
  [/dispatch|levy/i, "dispatch"],
  [/purchase|vendor|procurement|at the gate/i, "purchase"],
  [/payroll|attendance|shift|leave|employee|people|staff|timesheet/i, "people"],
  [/batch|yield|industry processes/i, "production"],
  [/store|stock|warehouse|godown|transfer|raw material|gunny/i, "stores"],
  [/book|finance|accounting|receivable|cost |asset|vat|gst|tax/i, "accounts"],
];
export const deptOf = (title: string): SpotName | undefined => WORDS.find(([w]) => w.test(title))?.[1];

/** The departments of a page's feature cards, when the page is about the whole firm; none for a page about one job. */
export function deptsOf(titles: string[]): (SpotName | undefined)[] | undefined {
  const d = titles.map(deptOf);
  return new Set(d.filter(Boolean)).size >= 3 && d.filter((x) => !x).length <= 1 ? d : undefined;
}
