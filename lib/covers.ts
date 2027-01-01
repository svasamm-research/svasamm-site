// Which drawing covers which guide (Mithun, 31 Dec 2026, svasamm#154: "a drawing for every topic"). The drawings are ours:
// COVERS in lib/machines.ts, written to public/art/covers by scripts/iso-art.mjs. First match wins; a new guide needs no
// line here unless its subject is new.
const RULES: [RegExp, string][] = [
  [/school/, "school"], [/clinic|hospital|nursing|healthcare/, "clinic"],
  [/setup-cost/, "factory"], [/gunny/, "gunny"], [/weighbridge/, "weighbridge"], [/flour-mill/, "flour"], [/dal-mill/, "dal"], [/flour-dal-oil|oil-mill/, "oil"], [/poha/, "poha"],
  [/professional-tax|payroll/, "payday"], [/gst|compliance|price|three-way/, "tax"], [/accounting|byproduct/, "money"],
  [/moisture|broken-rice|vendor-rating|best-rice/, "lab"], [/yield|machines/, "cleaner"], [/frk|food-industry|jaggery/, "packing"],
  [/cmr|punjab|procurement/, "cmr"], [/rice-mill|millingo/, "paddy"], [/stock|reorder/, "stock"],
  [/desk-for-internal/, "stock"], [/desk-for-msps/, "money"], [/desk-for-customer/, "factory"], // spare parts, contracts, the first call (svasamm#167)
  [/api|hosting|configured|customized/, "connect"], [/service-desk|itsm/, "desk"], [/hrms/, "team"], [/crm|sales/, "shop"], [/dms|distributor/, "dealer"],
];
const GROUND = ["#ffc21a", "#ff9a80", "#6fe3c2", "#bcd4ff"];
export const coverOf = (slug: string) => RULES.find(([r]) => r.test(slug))?.[1] ?? "factory";
/** The drawing and its ground colour; two guides with the same drawing mostly differ in colour. */
export function cover(slug: string): { src: string; ground: string } {
  const sum = [...slug].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  return { src: `/art/covers/${coverOf(slug)}.svg`, ground: GROUND[sum % GROUND.length] };
}
/** The two that stand large at the top of the guides. */
export const FEATURED = ["rice-mill-setup-cost", "custom-milled-rice-cmr-process"];
