// What /pricing offers to choose (Mithun, 1 Jan 2027, svasamm#181). Mills pay Millingo's plans (lib/millingo-plans.ts) by
// the tonnes they mill in a day. Other factories pay FROM one figure, then a quotation: people, sites, modules and machines
// raise it. Why these figures and what each leaves: business/finance/pricing (internal). Home of the figures:
// svasamm-platform/docs/console/pricing.md. ⛔ Set-up never has a figure here. ⛔ India only: no page for another country shows it.
import { MILLS } from "./mills";

export type MillKind = { id: string; name: string; raw: string; ink: string };
const RAW: Record<string, string> = { rice: "paddy", flour: "wheat", dal: "pulses", oil: "seed", poha: "paddy" };
export const MILL_KINDS: MillKind[] = MILLS.map((m) => ({ id: m.id, name: m.name, raw: RAW[m.id], ink: m.ink }));

export const FACTORY = { month: "₹9,999", year: "₹99,990" };
export const FACTORY_RAISES: [string, string][] = [
  ["People", "How many work there, and how many will enter data."],
  ["Places", "One site, or several factories and godowns."],
  ["Departments", "Purchase, stores and accounts only, or production, quality and payroll too."],
  ["Machines", "A weighbridge, a gate or machines we have to connect."],
];
export const FACTORY_HAS = ["Any number of users", "Hosting, backups and updates", "Help by phone and WhatsApp", "A review call with you every month"];
export const FACTORY_TRADES: [string, string][] = [
  ["ERP", "/pages/erp.html"], ["Manufacturing", "/manufacturing-erp-software"], ["Food and drinks", "/food-manufacturing-software"], ["Steel and metals", "/steel-industry-erp-software"],
  ["Auto parts", "/automotive-erp-software"], ["Chemicals and paints", "/chemical-erp-software"], ["Textiles", "/textile-erp-software"], ["Plastics and packaging", "/plastics-packaging-erp-software"],
];
