// Millingo's plans, by the tonnes of RICE the mill makes in a day (Mithun, 25 Dec 2026, 22:59; replaces the flat
// Rs 5,500 and the tiers by feature). ⛔ A price of ours stands on /pricing and NOWHERE else on the site
// (Mithun, 1 Jan 2027, svasamm#181; a test reads every built page). The figures' home is
// svasamm-platform/docs/console/pricing.md: change both together.
// ⛔ Every feature is in every plan; size, messages and OUR SERVICE differ (Mithun, 1 Jan 2027, svasamm#181: "all plans look
// similar"). `help` is what this plan ADDS to the one
// before it, and a promise the team keeps: the cost of each is in business/finance/pricing. Flour, dal, oil and poha
// mills pay the same, by what they mill in a day (`to`, tonnes); other factories: lib/pricing.ts. Enterprise shows no figure: it is priced after a
// discussion and a visit. The one-time configuration is never given a figure on the site. The WhatsApp allowance is
// shown on /pricing and /pricing/features ONLY, always with WHATSAPP_FROM: Millingo sends none until v0.18.0
// (Mithun, 26 Dec 2026: "Show, with one line"). `paddy` is the rice at 67% out-turn, the government's CMR ratio.
export type MillingoPlan = { name: string; rice: string; paddy: string; whatsapp: string; to: number; who: string; help: string[]; month?: number; year?: number };
export const WHATSAPP_FROM = "WhatsApp sending starts with version 0.18.0.";

export const MILLINGO_PLANS: MillingoPlan[] = [
  { name: "Starter", rice: "Up to 16", paddy: "About 24 tonnes", whatsapp: "1,000", to: 24, who: "A small mill that wants its registers and its books in one place.", help: ["Help by phone and WhatsApp"], month: 2499, year: 24990 },
  { name: "Growth", rice: "Up to 40", paddy: "About 60 tonnes", whatsapp: "3,000", to: 60, who: "A busy mill, with several people entering the day's work.", help: ["A review call with you every month"], month: 5999, year: 59990 },
  { name: "Scale", rice: "Up to 80", paddy: "About 120 tonnes", whatsapp: "6,000", to: 120, who: "A large mill, with lorries in and out all day.", help: ["One named person for your mill", "A visit to your mill once a year"], month: 11999, year: 119990 },
  { name: "Enterprise", rice: "Over 80", paddy: "More than that", whatsapp: "As needed", to: Infinity, who: "Several mills, or one very large one.", help: ["Service terms agreed with you"] },
];

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const capacityOf = (p: MillingoPlan) => `${p.rice} tonnes of rice a day`;
export const monthOf = (p: MillingoPlan) => (p.month ? rs(p.month) : "After a visit");
export const yearOf = (p: MillingoPlan) => (p.year ? rs(p.year) : "After a visit");
const [S, G, C] = MILLINGO_PLANS;
const MILLINGO_PRICE_LINE =
  `${rs(S.month!)} a month per mill for up to 16 tonnes of rice a day, ${rs(G.month!)} for up to 40 and ${rs(C.month!)} for up to 80; a larger mill is priced after a discussion and a visit`;
export const messagesOf = (p: MillingoPlan) => (p.month ? `${p.whatsapp} WhatsApp messages a month` : "WhatsApp messages as needed");

const PRICE_URL = "https://svasamm.com/pricing";
const PRICED = MILLINGO_PLANS.filter((p) => p.month);
export const MILLINGO_OFFERS = {
  "@type": "AggregateOffer", url: PRICE_URL, priceCurrency: "INR", lowPrice: String(S.month), offerCount: PRICED.length,
  description: `${MILLINGO_PRICE_LINE}. Plus a one-time configuration charge quoted after a visit. GST at 18% is extra.`,
  offers: PRICED.map((p) => ({
    "@type": "Offer", name: `Millingo ${p.name}`, description: `${capacityOf(p)}, per mill`, url: PRICE_URL, price: String(p.month), priceCurrency: "INR",
    priceSpecification: { "@type": "UnitPriceSpecification", price: String(p.month), priceCurrency: "INR", unitText: "month", valueAddedTaxIncluded: false },
  })),
};
