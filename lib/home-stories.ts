import type { SpotName } from "./iso";
// "One thing happens. The rest follows." Each story crosses departments and each step is what the software does:
// credit hold (books/book/credithold.go), quality deduction (modules/quality), batch costs (production/batchexpense.go),
// reorder level (materials/buying.go), three-way match, job work (materials 0069). Read in platform v0.17.2, 31 Dec 2026.
// ⛔ Check the code before adding a step.
export const STORIES: { when: string; steps: [string, string][] }[] = [
  { when: "A customer has not paid for 60 days", steps: [["Accounts", "The bill crosses the days you allow"], ["Sales", "The next sale on credit is stopped"], ["Your credit controller", "Lets it through with a reason, or not"]] },
  { when: "Part of a delivery is not good", steps: [["Quality", "The checks work out how much to take off"], ["Stores", "Only the accepted quantity comes in"], ["Accounts", "You pay for what you accepted"]] },
  { when: "A material is running low", steps: [["Stores", "It falls below the level you set"], ["Purchase", "An order is made ready for approval"], ["Accounts", "The bill is checked against the order and the goods"]] },
  { when: "A batch is made", steps: [["Stores", "Material goes out at what it cost"], ["Production", "Power, labour and other bills are added"], ["Accounts", "You see what the goods really cost"]] },
  { when: "Work goes to another workshop", steps: [["Stores", "Goods leave on a job work challan"], ["The workshop", "Still your stock, at their place"], ["Stores", "What came back, and what was lost"]] },
];

export const TRADES: { name: string; body: string; href: string; art: SpotName; c: string }[] = [
  { name: "Food and drinks", body: "Batches, quality checks and what each batch cost.", href: "/pages/erp-for-food-industry.html", art: "stores", c: "#ffc21a" },
  { name: "Steel and metals", body: "Goods sent out for job work, and what came back.", href: "/manufacturing-erp-software#steel-and-metals-rolling-fabrication-and-foundries", art: "dispatch", c: "#ff9a80" },
  { name: "Factories and workshops", body: "Materials, production, people and accounts together.", href: "/pages/erp-for-manufacturing.html", art: "production", c: "#6fe3c2" },
];
