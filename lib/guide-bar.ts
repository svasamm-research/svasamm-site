import type { Product } from "@/lib/types";

// The guide bar (components/GuideBar.tsx) on a product page: the Svasamm One and India product pages,
// the worldwide product pages, the industry pages and the country pages (Mithun, 2 Dec 2026).
// Not on Svasamm Digital or DMS pages. `product` is the contact form's ?solution= value.
// Returns null where the page carries no bar.

const NAMES: Record<string, string> = {
  millingo: "Millingo",
  hrms: "Svasamm People",
  erp: "Svasamm ERP",
  crm: "Svasamm CRM",
  "service-desk": "Svasamm After-sales Service",
  "erp-software": "Svasamm ERP",
  "hrms-software": "Svasamm People",
  "crm-software": "Svasamm CRM",
  "helpdesk-software": "Svasamm After-sales Service",
  "project-management-software": "Svasamm Projects",
};
const INDUSTRY: Record<string, string> = {
  "food-manufacturing-software": "food manufacturing",
  "construction-erp-software": "construction",
  "transport-management-software": "transport",
  "manufacturing-erp-software": "manufacturing",
  "steel-industry-erp-software": "steel",
  "automotive-erp-software": "auto parts",
  "chemical-erp-software": "chemical",
  "textile-erp-software": "textile",
  "plastics-packaging-erp-software": "plastics and packaging",
  "rice-mill-software": "rice mill",
  "retail-erp-software": "retail",
  "distribution-management-software": "distribution",
  "consulting-erp-software": "professional services",
  "healthcare-erp-software": "healthcare",
};
const COUNTRY: Record<string, string> = {
  ae: "the United Arab Emirates",
  sa: "Saudi Arabia",
  sg: "Singapore",
  uk: "the United Kingdom",
};

const AUTOMATION: Record<string, string> = {
  "plant-automation": "plant automation",
  "truck-gate-weighbridge-automation": "truck gate and weighbridge automation",
  "factory-energy-monitoring": "energy monitoring",
  "machine-monitoring": "machine monitoring",
};

export type GuideBarProps = { product: string; label: string; question: string; waText: string };

export function guideBarFor(d: Product): GuideBarProps | null {
  const product = d.solution ?? d.id;
  const page = (label: string, question: string): GuideBarProps => ({
    product,
    label,
    question,
    waText: `Hi Svasamm, I was looking at your ${label} page and would like to know how it can help my business.`,
  });
  const inside = COUNTRY[d.id.slice(0, 2)];
  if (inside && d.id[2] === "-") return page(`${d.name} in ${inside}`, `Ask us how this works in ${inside}.`);
  if (AUTOMATION[d.id]) return page(AUTOMATION[d.id], "Tell us where the typing hurts. We say what we would connect first.");
  if (COUNTRY[d.id]) return page(`Svasamm in ${COUNTRY[d.id]}`, `Ask us how Svasamm works in ${COUNTRY[d.id]}.`);
  if (INDUSTRY[d.id]) return page(`Svasamm for ${INDUSTRY[d.id]}`, `Ask us how Svasamm runs ${/^[aeiou]/.test(INDUSTRY[d.id]) ? "an" : "a"} ${INDUSTRY[d.id]} business.`);
  const name = NAMES[d.id];
  return name ? page(name, `Ask us how ${name} handles it.`) : null;
}
