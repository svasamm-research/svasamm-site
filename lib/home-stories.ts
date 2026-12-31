import type { SpotName } from "./iso";
// "One thing happens. The rest follows." Each story crosses departments and each step is what the software does:
// credit hold (books/book/credithold.go), quality deduction (modules/quality), batch costs (production/batchexpense.go),
// reorder level (materials/buying.go), three-way match; a sale takes the stock out and adds to the customer's dues, and
// overtime follows the punches into payroll (the distribution, HRMS and ERP pages say the same). Read 31 Dec 2026.
// ⛔ Check the code before adding a step. A department comes once in a story: it has one place on the street.
export const STORIES: { when: string; steps: [SpotName, string][] }[] = [
  { when: "A material is running low", steps: [["stores", "It falls below the level you set"], ["purchase", "An order is made ready for approval"], ["accounts", "The bill is checked against the order and the goods"]] },
  { when: "A customer has not paid", steps: [["accounts", "The bill crosses the days you allow"], ["sales", "The next credit sale stops until your credit controller lets it through"]] },
  { when: "Part of a delivery is bad", steps: [["quality", "The checks work out how much to take off"], ["stores", "Only the accepted quantity comes in"], ["accounts", "You pay for what you accepted"]] },
  { when: "A batch is made", steps: [["stores", "Material goes out at what it cost"], ["production", "Power, labour and other bills are added"], ["accounts", "You see what the goods really cost"]] },
  { when: "An order goes out", steps: [["dispatch", "One challan, one invoice"], ["stores", "The stock goes down"], ["accounts", "The customer's dues go up"]] },
  { when: "A shift runs late", steps: [["people", "The punches show the overtime, and payroll pays it"], ["accounts", "The salaries are in the books"]] },
];

export const TRADES: { name: string; body: string; href: string; art: SpotName; c: string }[] = [
  { name: "Food and drinks", body: "Batches, quality checks and what each batch cost.", href: "/pages/erp-for-food-industry.html", art: "stores", c: "#ffc21a" },
  { name: "Steel and metals", body: "Goods sent out for job work, and what came back.", href: "/manufacturing-erp-software#steel-and-metals-rolling-fabrication-and-foundries", art: "dispatch", c: "#ff9a80" },
  { name: "Factories and workshops", body: "Materials, production, people and accounts together.", href: "/pages/erp-for-manufacturing.html", art: "production", c: "#6fe3c2" },
];
