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
  "service-desk": "Svasamm Helpdesk",
  "erp-software": "Svasamm ERP",
  "hrms-software": "Svasamm People",
  "crm-software": "Svasamm CRM",
  "helpdesk-software": "Svasamm Helpdesk",
  "project-management-software": "Svasamm Projects",
};
const INDUSTRY: Record<string, string> = {
  "food-manufacturing-software": "food manufacturing",
  "construction-erp-software": "construction",
  "transport-management-software": "transport",
  "manufacturing-erp-software": "manufacturing",
  "steel-industry-erp-software": "steel",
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

export type GuideBarProps = { product: string; label: string; question: string; waText: string };

export function guideBarFor(d: Product): GuideBarProps | null {
  const product = d.solution ?? d.id;
  const page = (label: string, question: string): GuideBarProps => ({
    product,
    label,
    question,
    waText: `Hi Svasamm, I was looking at your ${label} page and would like to know how it can help my business.`,
  });
  if (COUNTRY[d.id]) return page(`Svasamm in ${COUNTRY[d.id]}`, `Ask us how Svasamm works in ${COUNTRY[d.id]}.`);
  if (INDUSTRY[d.id]) return page(`Svasamm for ${INDUSTRY[d.id]}`, `Ask us how Svasamm runs a ${INDUSTRY[d.id]} business.`);
  const name = NAMES[d.id];
  return name ? page(name, `Ask us how ${name} handles it.`) : null;
}
