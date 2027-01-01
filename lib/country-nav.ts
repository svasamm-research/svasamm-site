import type { Machine } from "./plant";

// Inside a country (Mithun, 31 Dec 2026, svasamm#163): once a visitor has chosen a country, or opened one of its pages, the logo,
// the menus, the footer, the picks and the form stay in that country until they switch. How SAP and Zoho do it, at our size:
// a small folder of pages true only there, and the worldwide pages for the rest. This file is the list of the folder's pages;
// their text is lib/countries/<cc>.ts. A page added there needs its line here (a test checks both ways).
export type CountryCode = "AE" | "SA" | "SG" | "GB";
export type NavLink = { name: string; href: string; art: string };
export type Folder = { code: CountryCode; base: "/ae" | "/sa" | "/sg" | "/uk"; name: string; short: string; sell: NavLink[]; guides: NavLink[] };

const sell = (base: string, erp: string, hr: string, make: string, food: string): NavLink[] => [
  { name: erp, href: base, art: "stock" },
  { name: hr, href: `${base}/hr-payroll-software`, art: "team" },
  { name: make, href: `${base}/manufacturing-erp-software`, art: "factory" },
  { name: food, href: `${base}/food-erp-software`, art: "packing" },
];
const guides = (base: string, g: [string, string, string][]): NavLink[] => g.map(([slug, name, art]) => ({ name, href: `${base}/${slug}`, art }));

export const FOLDERS: Folder[] = [
  { code: "AE", base: "/ae", name: "the UAE", short: "UAE", sell: sell("/ae", "ERP software", "HR and payroll software", "Manufacturing ERP", "Food factory ERP"),
    guides: guides("/ae", [["vat-for-factories", "VAT for a UAE factory", "tax"], ["e-invoicing", "UAE e-invoicing: dates and steps", "connect"], ["wps-salary-payment", "Paying salaries through WPS", "payday"], ["end-of-service-gratuity", "End-of-service gratuity", "money"]]) },
  { code: "SA", base: "/sa", name: "Saudi Arabia", short: "Saudi", sell: sell("/sa", "ERP software", "HR and payroll software", "Manufacturing ERP", "Food factory ERP"),
    guides: guides("/sa", [["vat-for-factories", "VAT for a Saudi factory", "tax"], ["zatca-e-invoicing", "ZATCA e-invoicing: phase 2", "connect"], ["gosi-and-wage-protection", "GOSI and wage protection", "payday"], ["end-of-service-award", "End-of-service award", "money"]]) },
  { code: "SG", base: "/sg", name: "Singapore", short: "Singapore", sell: sell("/sg", "ERP software", "HR and payroll software", "Manufacturing ERP", "Food factory ERP"),
    guides: guides("/sg", [["gst-for-manufacturers", "GST for a manufacturer", "tax"], ["invoicenow", "InvoiceNow: who and when", "connect"], ["cpf-and-payslips", "CPF, payslips and overtime", "payday"], ["final-pay-and-notice", "Final pay and notice", "money"]]) },
  { code: "GB", base: "/uk", name: "the UK", short: "UK", sell: sell("/uk", "ERP software", "HR and payroll software", "Manufacturing ERP", "Food factory ERP"),
    guides: guides("/uk", [["vat-for-manufacturers", "VAT for a manufacturer", "tax"], ["making-tax-digital", "Making Tax Digital and e-invoicing", "connect"], ["paye-and-pensions", "PAYE, National Insurance and pensions", "payday"], ["redundancy-and-final-pay", "Final pay, notice and redundancy", "money"]]) },
];

export const folderOf = (path: string): Folder | undefined => FOLDERS.find((f) => path === f.base || path.startsWith(`${f.base}/`));
export const folderFor = (code: string | null): Folder | undefined => FOLDERS.find((f) => f.code === code);

// The same page inside the country, or the worldwide page where the usual one speaks of India.
const WORLD: Record<string, string> = {
  "/pages/millingo.html": "/rice-mill-software", "/pages/crm.html": "/crm-software", "/pages/service-desk.html": "/helpdesk-software",
};
export function toFolder(href: string, f: Folder): string {
  switch (href) {
    case "/": case "/erp-software": case "/pages/erp.html": case "/pages/services.html": return f.base;
    case "/hrms-software": case "/pages/hrms.html": case "/pages/hrms-for-manufacturing.html": return `${f.base}/hr-payroll-software`;
    case "/manufacturing-erp-software": case "/pages/erp-for-manufacturing.html": return `${f.base}/manufacturing-erp-software`;
    case "/food-manufacturing-software": case "/pages/erp-for-food-industry.html": return `${f.base}/food-erp-software`;
  }
  return WORLD[href] ?? href;
}

/** Industries as a visitor abroad sees them: factories first; the same three groups as the menu. */
export const ABROAD_INDUSTRY: { group: "make" | "move" | "serve"; name: string; href: string; art: Machine }[] = [
  { group: "make", name: "Manufacturing", href: "/manufacturing-erp-software", art: "lathe" },
  { group: "make", name: "Food factories", href: "/food-manufacturing-software", art: "oven" },
  { group: "make", name: "Steel and metals", href: "/steel-industry-erp-software", art: "furnace" },
  { group: "make", name: "Rice and grain mills", href: "/rice-mill-software", art: "husk" },
  { group: "move", name: "Distribution and trading", href: "/distribution-management-software", art: "racks" },
  { group: "move", name: "Construction", href: "/construction-erp-software", art: "digger" },
  { group: "move", name: "Transport", href: "/transport-management-software", art: "truckR" },
  { group: "serve", name: "Healthcare", href: "/healthcare-erp-software", art: "clinic" },
  { group: "serve", name: "Professional services", href: "/consulting-erp-software", art: "desk" },
  { group: "serve", name: "Retail", href: "/retail-erp-software", art: "shelves" },
];

export const AUTOMATION_NAV: NavLink[] = [
  { name: "Plant automation beside your ERP", href: "/plant-automation", art: "connect" },
  { name: "Truck gate and weighbridge", href: "/truck-gate-weighbridge-automation", art: "weighbridge" },
  { name: "Energy monitoring", href: "/factory-energy-monitoring", art: "factory" },
  { name: "Machine monitoring", href: "/machine-monitoring", art: "factory" },
];
