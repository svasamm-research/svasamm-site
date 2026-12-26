import { MILLINGO_NEXT } from "./millingo-next";
import { CMR_COVER, CMR_HOW } from "./cmr-states";

// Every Millingo feature by department, for /pricing/features (Mithun, 26 Dec 2026: a separate page, plan by plan).
// Every plan has every one of them: only the mill's size and the WhatsApp allowance differ (lib/millingo-plans.ts).
// ⛔ Only what the software does TODAY (read in svasamm-platform, 26 Dec 2026): nothing unbuilt beside a price,
// except lib/millingo-next.ts, each with its version. Brokers,
// stacks, labour gangs and the daily report join when v0.17.0 is live.
export const MILLINGO_FEATURES: { id: string; name: string; items: string[]; note?: string }[] = [
  { id: "gate", name: "Gate and purchase", items: ["Gate passes and lorries waiting", "Weighing slips, one weight on one entry only", "Purchase orders and receipts against them", "Moisture and dust deductions", "Vendor bills, charges and returns"] },
  { id: "production", name: "Production and quality", items: ["Batches with yield against expected", "By-products into stock", "Cost of each batch, shared across by-products", "Packing and pack labels", "Your own quality tests"] },
  { id: "stock", name: "Stock and stores", items: ["Godowns, daily stock and physical count", "Gunny bag account", "Spares: indent, quotation, order, receipt", "Reorder levels"] },
  { id: "cmr", name: "Government rice (CMR)", items: ["All 20 paddy-buying states, each season's figures set", "Rice still owed, to the day", "Fortified rice blending", "Delivery, acceptance and CMR bills"], note: `${CMR_COVER} ${CMR_HOW}` },
  { id: "sales", name: "Sales", items: ["Orders, challans and GST invoices", "Credit limit and credit hold", "E-way bill file for the portal"] },
  { id: "accounts", name: "Accounts and GST", items: ["Full books, trial balance to balance sheet", "GSTR-1, GSTR-3B figures and GSTR-2B check", "TDS, bank reconciliation, loans, assets", "Cost and profit by the quintal"] },
  { id: "connected", name: "Phone, WhatsApp, e-invoice and Tally", items: MILLINGO_NEXT.map((x) => (x.from ? `${x.feature} (from version ${x.from})` : x.feature)) },
  { id: "setup", name: "Setting up", items: ["Unlimited users, each with a role", "Approvals you set yourself", "Hosting, backups and updates"] },
];
