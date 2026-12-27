// Millingo's plans, by the tonnes of RICE the mill makes in a day (Mithun, 25 Dec 2026, 22:59; replaces the flat
// Rs 5,500 and the tiers by feature). Every page that states the price reads this file. The figures' home is
// svasamm-platform/docs/console/pricing.md: change both together.
// ⛔ Every feature is in every plan; only capacity differs. Enterprise shows no figure: it is priced after a
// discussion and a visit. The one-time configuration is never given a figure on the site. The WhatsApp allowance is
// shown on /pricing and /pricing/features ONLY, and always with WHATSAPP_FROM: Millingo sends none until v0.18.0
// (Mithun, 26 Dec 2026: "Show, with one line"). `paddy` is the rice at 67% out-turn, the government's CMR ratio.
export type MillingoPlan = { name: string; rice: string; paddy: string; whatsapp: string; month?: number; year?: number };
export const WHATSAPP_FROM = "WhatsApp sending starts with version 0.18.0.";

export const MILLINGO_PLANS: MillingoPlan[] = [
  { name: "Starter", rice: "Up to 16", paddy: "About 24 tonnes", whatsapp: "1,000", month: 2499, year: 24990 },
  { name: "Growth", rice: "Up to 40", paddy: "About 60 tonnes", whatsapp: "3,000", month: 5999, year: 59990 },
  { name: "Scale", rice: "Up to 80", paddy: "About 120 tonnes", whatsapp: "6,000", month: 11999, year: 119990 },
  { name: "Enterprise", rice: "Over 80", paddy: "More than that", whatsapp: "As needed" },
];

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const capacityOf = (p: MillingoPlan) => `${p.rice} tonnes of rice a day`;
export const monthOf = (p: MillingoPlan) => (p.month ? rs(p.month) : "After a visit");
export const yearOf = (p: MillingoPlan) => (p.year ? rs(p.year) : "After a visit");
export const priceNoteOf = (p: MillingoPlan) =>
  p.year ? ["per mill, per month", `or ${rs(p.year)} a year`] : ["priced after a discussion", "and a visit to your factory"];

export const IN_EVERY_PLAN = ["Every Millingo feature, CMR included", "No charge per user", "Hosting, backups and updates", "Help for your staff"];

const [S, G, C] = MILLINGO_PLANS;
export const MILLINGO_FROM = `From ${rs(S.month!)} a month per mill`;
export const MILLINGO_PRICE_LINE =
  `${rs(S.month!)} a month per mill for up to 16 tonnes of rice a day, ${rs(G.month!)} for up to 40 and ${rs(C.month!)} for up to 80; a larger mill is priced after a discussion and a visit`;

// Tables carry the unit in the heading, so the yearly figure is never cut off on a phone.
export const MILLINGO_ROWS = MILLINGO_PLANS.map((p) => [p.name, p.rice, monthOf(p), yearOf(p)]);

const PRICE_URL = "https://svasamm.com/pages/rice-mill-software-price.html";
const PRICED = MILLINGO_PLANS.filter((p) => p.month);
export const MILLINGO_OFFERS = {
  "@type": "AggregateOffer", url: PRICE_URL, priceCurrency: "INR", lowPrice: String(S.month), offerCount: PRICED.length,
  description: `${MILLINGO_PRICE_LINE}. Plus a one-time configuration charge quoted after a visit. GST at 18% is extra.`,
  offers: PRICED.map((p) => ({
    "@type": "Offer", name: `Millingo ${p.name}`, description: `${capacityOf(p)}, per mill`, url: PRICE_URL, price: String(p.month), priceCurrency: "INR",
    priceSpecification: { "@type": "UnitPriceSpecification", price: String(p.month), priceCurrency: "INR", unitText: "month", valueAddedTaxIncluded: false },
  })),
};
