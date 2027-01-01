// The drawing at the top of every product page (Mithun, 31 Dec 2026, svasamm#154): four places where the product is used,
// drawn like the industry pages, in place of small screenshots and stock photographs. The product's screens come lower on
// the page, large enough to read. scripts/iso-art.mjs writes them to public/art/plant-<id>.svg.
import type { Machine } from "./plant.ts";

export const HERO_ART: Record<string, { hero: [Machine, Machine, Machine, Machine]; alt: string }> = {
  millingo: { hero: ["lorry", "bridge", "husk", "bagline"], alt: "Drawing of a rice mill: a paddy lorry, the weighbridge, the rubber-roll husker and the bagging line" },
  erp: { hero: ["desk", "racks", "factory", "coins"], alt: "Drawing of a business on one ERP: the office, the store, the factory and the money" },
  hrms: { hero: ["people", "factory", "calendar", "coins"], alt: "Drawing of a month of payroll: the staff, the factory they work in, the attendance calendar and the salary" },
  crm: { hero: ["desk", "sheet", "truckG", "coins"], alt: "Drawing of a sale: a salesperson's desk, the quotation, the delivery and the payment" },
  dms: { hero: ["factory", "load", "shop", "garage"], alt: "Drawing of a dealer network: the maker's factory, goods being loaded, a dealer's shop and the service workshop" },
  "service-desk": { hero: ["desk", "parts", "truckG", "garage"], alt: "Drawing of after-sales service: the call at the desk, the spare parts, the engineer's van and the repair bay" },
  "erp-software": { hero: ["factory", "shelves", "load", "sheet"], alt: "Drawing of a company on one ERP: the factory, the warehouse, a lorry being loaded and the accounts" },
  "hrms-software": { hero: ["people", "shop", "calendar", "sheet"], alt: "Drawing of a payroll month: the team, the workplace, the attendance calendar and the payslip" },
  "crm-software": { hero: ["shop", "desk", "sheet", "coins"], alt: "Drawing of a sale: the customer's shop, the salesperson's desk, the quotation and the payment" },
  "helpdesk-software": { hero: ["factory", "desk", "parts", "garage"], alt: "Drawing of after-sales service: the customer's factory, the service desk, the spare parts and the workshop" },
  "project-management-software": { hero: ["calendar", "finish", "people", "sheet"], alt: "Drawing of a project: the calendar, the work on site, the team and the bill" },
  "digital-healthcare": { hero: ["clinic", "ward", "desk", "calendar"], alt: "Drawing of a clinic: the building, a ward, the reception desk and the appointment calendar" },
  "digital-schools": { hero: ["school", "desk", "people", "calendar"], alt: "Drawing of a school: the building, the office, the people and the admissions calendar" },
};
