// The home hero's modules (Mithun, 26 Dec 2026): every module is shown, released or not, with no "Coming" label.
// Pictures: photographs of v0.18.0 (scripts/app-screens.py); gate, daily, stacks, planning and brokers from the boards (scripts/module-screens.py). Daily report, Stacks, Brokers and Labour gangs come with v0.17.0; they are
// NOT on the pricing page's feature list until it is live, because nothing unbuilt is listed beside a price.
import { screenUrl } from "./screen-currency";

export type HomeModule = { id: string; name: string; line: string; desk: string; phone: string };

const m = (id: string, name: string, line: string): HomeModule => ({ id, name, line, desk: screenUrl(`mod-${id}`), phone: screenUrl(`mod-${id}-phone`) });

export const HOME_MODULES: HomeModule[] = [
  m("gate", "Gate", "Every lorry in the yard, its weight, and how long it has waited."),
  m("purchase", "Purchase", "What you bought this month, from whom, and what is left to pay."),
  m("quality", "Quality", "Moisture and dust are read once at the bench. The deduction is worked out for you."),
  m("production", "Production", "What went in must come out, batch by batch, with the yield against what was expected."),
  m("daily", "Daily report", "What was used, what was made and the yield for the day, on one page."),
  m("stacks", "Stacks", "What is in each stack, in bags and in quintals."),
  m("bags", "Bags", "Your bags and the corporation's, counted apart."),
  m("cmr", "Government rice", "The rice you still owe, to the quintal and the day."),
  m("planning", "Planning", "What to make next, for each order and each deadline."),
  m("sales", "Sales", "Orders, challans and GST invoices, and who still owes you."),
  m("brokers", "Brokers", "Each broker's rate, commission and what you owe."),
  m("gangs", "Labour gangs", "Loading, stacking and bag cutting, paid by the bag."),
  m("stores", "Stores", "What each warehouse holds, and what is about to run out."),
  m("accounts", "Accounts", "Cash, dues, GST and TDS, from the same entries."),
  m("cost", "Cost and profit", "What a quintal cost you, and what it earned."),
];
// The first picture: the one that means the same thing in any mill.
export const HOME_FIRST = HOME_MODULES.findIndex((x) => x.id === "production");
