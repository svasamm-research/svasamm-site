// One software page a mill: flour, dal, oil and poha (Mithun, 26 Dec 2026: "A page for each mill"). Rice is Millingo's
// page. /pages/flour-dal-oil-mill-software.html stays and links to all four. Rendered by components/MillPage.tsx.
// ⛔ FIGURES are the owner guides' (lib/mill-articles.ts, lib/food-articles.ts), where each one's source is linked: change
// both together. ⛔ CLAIMS: purchase, stock, sales and GST, and the books run from day one; the mill's own steps, yield and
// cost per kg are SET UP at onboarding, never said to be ready. No figure here:
// prices stand on /pricing only (Mithun, 1 Jan 2027, svasamm#181).
import type { Faq } from "./types";

export type MillPage = {
  id: "flour" | "dal" | "oil" | "poha";
  name: string;
  ink: string;
  wash: string;
  h1: [string, string]; // the second part is in the brand colour
  intro: string;
  metaTitle: string;
  meta: string;
  lot: { title: string; note: string; input: [string, string]; out: [string, string]; gone: [string, string] };
  steps: [string, string][];
  /** The lot's slip: at which stop a line appears (0 = the lorry, then the four steps), label, value. Same figures as `lot`. */
  slip: [at: number, label: string, value: string, kind?: "out" | "gone"][];
  yours: { steps: string; yield: string; cost: string };
  watch: { h: string; p: string };
  gst: { rows: string[][]; note: string };
  faqs: Faq[];
  guide: { href: string; text: string };
};

const PACKED = "Pre-packed means packed for retail sale, in a pack of 25 kg or less, that must carry the Legal Metrology declarations. These rates have applied since 22 September 2025.";
const PRICE: Faq = { q: "How much does it cost?", a: "You pay by the tonnes you mill in a day, with any number of users. The plans are on the Pricing page, in the menu at the top. Setting up your own milling steps is quoted once, after we see your mill." };
const TALLY: Faq = { q: "Do I have to stop using Tally?", a: "Svasamm One has its own full books, so you will not need a second set. We bring in your opening balances and run both for a month, until you are satisfied that they agree." };

const PAGES: MillPage[] = [
  {
    id: "flour", name: "Flour mill", ink: "#8a5100", wash: "#fdf3e2",
    h1: ["Flour mill software that", "follows every bag of wheat."],
    intro: "Wheat in; atta, maida, suji and bran out. See what each lot gave, what it cost and what was lost, beside your stock, GST bills and accounts.",
    metaTitle: "Flour Mill Software in India: Yield, Stock, GST | Svasamm",
    meta: "Software for flour and atta mills in India: wheat purchase, atta, maida, suji and bran stock, GST at nil and 5%, and accounts, with yield set up for you.",
    lot: { title: "One lot of wheat, start to finish", note: "An example, with a tenth of the wheat leaving as bran.", input: ["10,000 kg", "of wheat, at its weight and price"], out: ["8,850 kg flour", "atta, maida and suji, and 1,000 kg of bran, each into stock"], gone: ["150 kg", "and you ask the same day"] },
    steps: [["Cleaning", "Stones, dust and other seeds come out. Weigh them: this is the first loss."], ["Tempering", "Water is added until the wheat holds about 16% moisture, and it rests for 8 to 24 hours."], ["Grinding and sieving", "The wheat is opened and sieved into flour, suji and bran."], ["Packing", "Loose bags for bakeries, small packs for shops, each its own item in stock."]],
    slip: [[0, "Wheat in", "10,000 kg"], [1, "Stones and dust", "weighed"], [2, "Water added", "written down"], [3, "Bran", "1,000 kg", "out"], [4, "Atta, maida, suji", "8,850 kg", "out"], [4, "Not accounted for", "150 kg", "gone"]],
    yours: { steps: "Cleaning, tempering, grinding, sieving and packing, in your order.", yield: "The atta, maida, suji and bran a lot should give, beside what it gave.", cost: "Wheat, power, labour and packing, less what the bran brings." },
    watch: { h: "The water you add can hide a loss", p: "Tempering makes the lot heavier, so flour and bran together can weigh more than the dry wheat did. Write down the water with the lot, or your yield will look better than it is." },
    gst: { rows: [["Atta, maida (HSN 1101)", "Nil", "5%"], ["Suji, rawa, dalia (HSN 1103)", "Nil", "5%"], ["Wheat bran sold as cattle feed", "Nil", "Nil"]], note: PACKED },
    faqs: [
      { q: "Is there software for a flour mill in India?", a: "Yes. Svasamm One runs a flour mill's purchase, stock, sales, GST bills and books from day one. Your milling steps, the yield of each lot and the cost of a kg are set up for your mill during onboarding." },
      { q: "How much atta, maida and suji should 100 kg of wheat give?", a: "A government project profile for a roller mill takes 30 kg of maida, 20 kg of suji, 40 kg of atta and 10 kg of bran. Your wheat and your machines decide your own split, so we set the expected yield with you." },
      { q: "Can I bill loose atta at nil and packed atta at 5% on the same day?", a: "Yes. GST is set on every line of a bill, so loose sales and packed sales stay apart in GSTR-1." },
      TALLY, PRICE,
    ],
    guide: { href: "/pages/flour-mill-business.html", text: "plant cost, yield, GST and licences for a flour mill." },
  },
  {
    id: "dal", name: "Dal mill", ink: "#a33a1c", wash: "#fdece6",
    h1: ["Dal mill software that", "shows what each lot gave."],
    intro: "Whole pulses in; dal, powder, brokens and husk out. See the yield of every lot, what a kg of dal cost you and what is still resting, beside your stock, GST bills and accounts.",
    metaTitle: "Dal Mill Software in India: Yield, Stock, GST | Svasamm",
    meta: "Software for dal mills in India: tur, chana, urad and moong purchase, dal, chuni and husk stock, GST at nil and 5%, and accounts, with yield set up for you.",
    lot: { title: "One lot of tur, start to finish", note: "An example, with 70 kg of dal from every 100 kg of tur.", input: ["10,000 kg", "of tur, at its weight and price"], out: ["7,000 kg dal", "with 2,000 kg of powder and brokens and 900 kg of husk, each into stock"], gone: ["100 kg", "and you ask the same day"] },
    steps: [["Cleaning and grading", "Dust, stones and small grains come out, and the pulses are sorted by size."], ["Oiling and resting", "About 150 to 250 g of oil goes on every 100 kg, and the lot rests for two or three days."], ["Dehusking and splitting", "The husk comes off, the grain is split, and brokens and powder are separated."], ["Polishing and packing", "By grade, in 50 kg bags or retail packs, each its own item in stock."]],
    slip: [[0, "Tur in", "10,000 kg"], [1, "Stones and dust", "weighed"], [2, "Resting", "2 to 3 days"], [3, "Husk", "900 kg", "out"], [3, "Powder and brokens", "2,000 kg", "out"], [4, "Dal", "7,000 kg", "out"], [4, "Not accounted for", "100 kg", "gone"]],
    yours: { steps: "Cleaning, oiling, resting, splitting and polishing, in your order.", yield: "The dal, brokens, powder and husk a lot should give, beside what it gave.", cost: "Pulses, power, labour and packing, less what the husk and chuni bring." },
    watch: { h: "The lot that is resting is still your money", p: "For two or three days a lot is no longer raw pulses and not yet dal. It is often the stock nobody counts. Keep it as its own stage, so the month's stock and the bank's stock statement both include it." },
    gst: { rows: [["Dal (HSN 0713)", "Nil", "5%"], ["Besan and other pulse flour (HSN 1106)", "Nil", "5%"], ["Husk, chuni and khanda (HSN 2302)", "Nil", "Nil"]], note: PACKED },
    faqs: [
      { q: "Is there software for a dal mill in India?", a: "Yes. Svasamm One runs a dal mill's purchase, stock, sales, GST bills and books from day one. Your milling steps, the yield of each lot and the cost of a kg are set up for your mill during onboarding." },
      { q: "How much dal comes from 100 kg of tur?", a: "ICRISAT gives 65 to 75 kg. The rest is powder, husk and broken pieces. We set the yield you expect for each pulse with you, so a poor lot shows on the day it is milled." },
      { q: "Can I bill loose dal at nil and packed dal at 5% on the same day?", a: "Yes. GST is set on every line of a bill, so loose sales and packed sales stay apart in GSTR-1." },
      TALLY, PRICE,
    ],
    guide: { href: "/pages/dal-mill-business.html", text: "plant cost, yield, GST and licences for a dal mill." },
  },
  {
    id: "oil", name: "Oil mill", ink: "#6b5600", wash: "#fbf5d9",
    h1: ["Oil mill software that", "counts the cake too."],
    intro: "Seed in, oil and cake out. See what each lot gave, what it cost and what was lost, beside your stock, GST bills and accounts.",
    metaTitle: "Oil Mill Software in India: Oil, Cake, Stock, GST | Svasamm",
    meta: "Software for mustard and other oil mills in India: seed purchase, oil and cake stock, tins, GST at 5% and accounts, with oil and cake yield set up for you.",
    lot: { title: "One lot of mustard, start to finish", note: "An example, with a third of the seed coming out as oil.", input: ["1,200 kg", "of seed, at its weight and price"], out: ["400 kg oil", "and 770 kg of cake, each into stock"], gone: ["30 kg", "and you ask the same day"] },
    steps: [["Cleaning", "Dust and stones come out, and the clean seed is weighed."], ["Heating", "The seed is warmed in a kettle, so the oil runs more easily."], ["Pressing", "The expeller gives oil and cake. Both are weighed, not only the oil."], ["Filtering and filling", "The oil settles, is filtered, and goes into tins, bottles or a tanker."]],
    slip: [[0, "Seed in", "1,200 kg"], [1, "Stones and dust", "weighed"], [2, "Kettle", "warmed"], [3, "Cake", "770 kg", "out"], [4, "Oil", "400 kg", "out"], [4, "Not accounted for", "30 kg", "gone"]],
    yours: { steps: "Cleaning, heating, pressing, filtering and filling, in your order.", yield: "The oil and cake a lot should give, beside what it gave.", cost: "Seed, power, labour and packing, less what the cake brings." },
    watch: { h: "The loss is usually inside the cake", p: "When the oil falls and the cake rises by the same weight, the oil is most likely still in the cake. When both fall, ask where the seed went. You can only tell the two apart if the cake is weighed for each lot." },
    gst: { rows: [["Mustard seed for crushing", "5%", "5%"], ["Mustard oil and oil cake", "5%", "5%"], ["Tins and bottles you buy", "18%", "18%"]], note: "Loose oil is taxed the same as packed oil. You pay 18% on tins and collect 5% on oil, and since 18 July 2022 the credit that piles up on edible oil cannot be refunded. These rates have applied since 22 September 2025." },
    faqs: [
      { q: "Is there software for an oil mill in India?", a: "Yes. Svasamm One runs an oil mill's purchase, stock, sales, GST bills and books from day one. Your pressing steps, the oil and cake of each lot and the cost of a kg are set up for your mill during onboarding." },
      { q: "How much oil comes from 100 kg of mustard seed?", a: "A government project profile gives 33 to 35 kg of oil on average, with about 63 kg of cake. Your seed and your expeller decide your own figure, so we set the expected yield with you." },
      { q: "Does it keep oil, cake and tins as separate stock?", a: "Yes. Seed, oil, cake, tins and spares are each their own item, with a quantity and a value in every godown." },
      TALLY, PRICE,
    ],
    guide: { href: "/pages/oil-mill-business.html", text: "plant cost, yield, GST and licences for a mustard oil mill." },
  },
  {
    id: "poha", name: "Poha mill", ink: "#0d449e", wash: "#eff5ff",
    h1: ["Poha mill software that", "finds the missing third."],
    intro: "Paddy in; poha, bran and husk out. A third of the weight never becomes poha. See where it went, lot by lot, beside your stock, GST bills and accounts.",
    metaTitle: "Poha Mill Software in India: Yield, Stock, GST | Svasamm",
    meta: "Software for poha (chira) mills in India: paddy purchase, poha by grade, bran and husk stock, GST at nil and 5%, and accounts, with yield set up for you.",
    lot: { title: "One lot of paddy, start to finish", note: "An example, with 67 kg of poha from every 100 kg of paddy.", input: ["1,000 kg", "of paddy, at its weight and price"], out: ["670 kg poha", "and 300 kg of husk, bran, brokens and powder, each into stock"], gone: ["30 kg", "and you ask the same day"] },
    steps: [["Soaking", "The paddy sits in water for 24 to 30 hours, until it holds 30 to 32% moisture."], ["Roasting", "Hot sand, at about 172 to 175°C, for 35 to 40 seconds."], ["Flaking", "The hot grain is pressed flat, thin or thick, and the husk and bran come away."], ["Sieving and packing", "Brokens and powder come out, and the poha is packed by grade."]],
    slip: [[0, "Paddy in, dry", "1,000 kg"], [1, "Soaked", "24 to 30 hours"], [2, "Hot sand", "172 to 175°C"], [3, "Husk, bran, brokens", "300 kg", "out"], [4, "Poha", "670 kg", "out"], [4, "Not accounted for", "30 kg", "gone"]],
    yours: { steps: "Soaking, roasting, flaking, sieving and packing, in your order.", yield: "The poha a lot should give by grade, beside what it gave.", cost: "Paddy, fuel, power, labour and packing, less what the bran and husk bring." },
    watch: { h: "Paddy in the tank is not paddy in the godown", p: "Soaked paddy is heavier, and it has to be roasted soon. Keep the dry weight that went into the tank with the lot. Measured against the wet weight, every yield you work out will be wrong." },
    gst: { rows: [["Poha, chira (HSN 1904)", "Nil", "5%"], ["Rice bran", "5%", "5%"]], note: PACKED },
    faqs: [
      { q: "Is there software for a poha mill in India?", a: "Yes. Svasamm One runs a poha mill's purchase, stock, sales, GST bills and books from day one. Your soak, roast and flake steps, the yield of each lot and the cost of a kg are set up for your mill during onboarding." },
      { q: "How much poha comes from 100 kg of paddy?", a: "About 65 to 70 kg, according to NIFTEM's handbook, depending on the variety, the paddy's quality and the grade of flake. We set the expected yield with you, grade by grade." },
      { q: "Can I bill loose poha at nil and packed poha at 5% on the same day?", a: "Yes. GST is set on every line of a bill, so loose sales and packed sales stay apart in GSTR-1." },
      TALLY, PRICE,
    ],
    guide: { href: "/pages/poha-mill-business.html", text: "the process, yield, GST and licence for a poha mill." },
  },
];

export const MILL_PAGES_CHANGED = "2026-12-26";
export const millPageSlug = (id: string) => `${id}-mill-software`;
export const millPageHref = (id: MillPage["id"]) => `/pages/${millPageSlug(id)}.html`;

export type MillEntry = MillPage & {
  seo: { metaTitle: string; metaDescription: string; canonical: string; ogType: "website"; ogTitle?: string; ogDescription?: string };
  jsonLd: object[];
};

const entry = (m: MillPage): MillEntry => {
  const url = `https://svasamm.com${millPageHref(m.id)}`;
  return {
    ...m,
    seo: { metaTitle: m.metaTitle, metaDescription: m.meta, canonical: url, ogType: "website" },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: `${m.name} software`, serviceType: "Mill management software", description: m.meta, url, provider: { "@type": "Organization", name: "Svasamm", url: "https://svasamm.com" }, areaServed: "IN", audience: { "@type": "BusinessAudience", name: `${m.name}s` } },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", "https://svasamm.com/"], ["Mill software", "https://svasamm.com/pages/flour-dal-oil-mill-software.html"], [`${m.name} software`, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: m.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
};

export const MILL_PAGE_BY_SLUG: Record<string, MillEntry> = Object.fromEntries(PAGES.map((m) => [`${millPageSlug(m.id)}.html`, entry(m)]));
