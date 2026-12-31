import type { SpotName } from "./iso";
import type { Machine } from "./plant";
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

/** The paper that travels past five departments on the home page (components/OnePaper.tsx, svasamm#155). The sums must hold:
    1,000 came, 20 taken off, 980 accepted, 400 drawn, 580 left, 980 paid for. */
export const PAPER: { d: SpotName; m: Machine; kg: number; h: string; p: string; row: [string, string] }[] = [
  { d: "purchase", m: "desk", kg: 1000, h: "A lorry comes in with 1,000 kg", p: "It is weighed against the order. This is the only time anybody types the weight.", row: ["Came in", "1,000 kg"] },
  { d: "quality", m: "weigh", kg: 980, h: "Quality takes 20 kg off", p: "A sample is wet and dusty. The checks work out how much to take off, and everybody sees why.", row: ["Good", "980 kg"] },
  { d: "stores", m: "racks", kg: 980, h: "Stores takes in 980 kg", p: "Not 1,000. The stock is right the moment the bags are down.", row: ["In stock", "980 kg"] },
  { d: "production", m: "stir", kg: 400, h: "Production draws 400 kg", p: "It goes out at what it cost, and the batch takes on its power and labour. Stores now shows 580 kg left.", row: ["Sent to production", "400 kg"] },
  { d: "accounts", m: "sheet", kg: 980, h: "Accounts pays for 980 kg", p: "The supplier's bill says 1,000. It is marked before anybody pays it.", row: ["To pay for", "980 kg"] },
];

export const TRADES: { name: string; body: string; href: string; art: string; c: string }[] = [
  { name: "Food and drinks", body: "Batches, quality checks and what each batch cost.", href: "/pages/erp-for-food-industry.html", art: "food-manufacturing-software", c: "#ffc21a" },
  { name: "Steel and metals", body: "Heats, bars, castings and jobs, with the scrap counted.", href: "/steel-industry-erp-software", art: "steel-industry-erp-software", c: "#ff9a80" },
  { name: "Factories and workshops", body: "Materials, production, people and accounts together.", href: "/manufacturing-erp-software", art: "manufacturing-erp-software", c: "#6fe3c2" },
];
