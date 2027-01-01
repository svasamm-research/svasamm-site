// Dal and oil mill owner guides, and the software page the four mill guides lead to (25 Dec 2026, svasamm#128).
// Hand-authored, merged in lib/article-registry.ts. Why: India searches "dal mill" 2,900 times a month, "dal mill
// machine" 1,000, "mustard oil mill" 590 (DataForSEO, 25 Dec 2026). Nobody searches "dal mill software" yet, so the
// guides bring the owner and /pages/flour-dal-oil-mill-software.html is where they ask.
//
// ⛔ EVERY FIGURE was read on the page it links to, 25 Dec 2026 (notes: _runs/logs/2026-12-25/*-mill-facts.md). A
// project profile is shown with what it leaves out; a maker's price is called an asking price; a price we chose to
// show a sum is called an example.
// PRODUCT CLAIMS are the food hub's own (lib/food-articles.ts): purchase, stores, people and books from day one; the
// mill's own steps, yield and batch costing SET UP FOR THE MILL AT ONBOARDING. Gate weighing is Millingo's, for rice.
import type { Article, Block, Faq } from "./types";

const DATE = "2026-12-25";
const BYLINE = "By Mithun K. Singh, Co-Founder, Svasamm Research · 25 December 2026";
const HUB = "/pages/erp-for-food-industry.html";
export const MILL_SOFTWARE = "/pages/flour-dal-oil-mill-software.html";

type Spec = {
  slug: string;
  eyebrow: string;
  title: string;
  crumb: string;
  metaTitle: string;
  meta: string;
  intro: string;
  sections: Block[];
  faqs: Faq[];
  related: { title: string; href: string }[];
  cta: { title: string; body: string };
  softwareHref?: string; // a guide's own mill page (lib/mill-pages.ts, 26 Dec 2026)
  software?: boolean; // the software page: a Service in the page data, and its closing card leads to the hub
};

function build(s: Spec): Article {
  const url = `https://svasamm.com/pages/${s.slug}.html`;
  return {
    slug: s.slug,
    type: s.software ? "industry" : "guide",
    parentProduct: "erp",
    eyebrow: s.eyebrow,
    title: s.title,
    byline: BYLINE,
    intro: s.intro,
    sections: s.sections,
    faqs: s.faqs,
    related: s.related,
    cta: s.software
      ? { ...s.cta, productHref: HUB, productLabel: "Explore Svasamm One for food" }
      : { ...s.cta, productHref: s.softwareHref ?? MILL_SOFTWARE, productLabel: "Explore Svasamm One for your mill" },
    changed: DATE,
    seo: { metaTitle: s.metaTitle, metaDescription: s.meta, canonical: url, ogType: s.software ? "website" : "article", ogTitle: s.title, ogDescription: s.meta },
    jsonLd: [
      s.software
        ? {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            serviceType: "Mill management software",
            description: s.meta,
            provider: { "@type": "Organization", name: "Svasamm", url: "https://svasamm.com" },
            areaServed: "IN",
            audience: { "@type": "BusinessAudience", name: "Flour, dal, oil and poha mills" },
          }
        : {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: s.title,
            description: s.meta,
            author: { "@type": "Person", name: "Mithun K. Singh", jobTitle: "Co-Founder", worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" } },
            publisher: { "@type": "Organization", name: "Svasamm" },
            datePublished: DATE,
            dateModified: DATE,
            mainEntityOfPage: url,
          },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
          { "@type": "ListItem", position: 2, name: "ERP for the Food Industry", item: `https://svasamm.com${HUB}` },
          { "@type": "ListItem", position: 3, name: s.crumb, item: url },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

const NIFTEM = "https://niftem.ac.in/newsite/pmfme/wp-content/uploads/2022/07";
const GRAM_DPR = `${NIFTEM}/daldpr.pdf`;
const TUR_DPR = `${NIFTEM}/redgramdpr.pdf`;
const DAL_BOOK = `${NIFTEM}/dalprocessing.pdf`;
const DAL_NOTE = `${NIFTEM}/dalwriteup.pdf`;
const ICRISAT = "https://oar.icrisat.org/2423/1/Nutritive-Value-Uses-Pigeonpea-Groundnut.pdf";
const AADITYA = "https://www.aadityaagrimachineries.com/dal-mill-plant.html";
const SKE = "https://www.skengineeringworksakola.com/dal-mill-plant.html";
const DAL_MART = "https://m.indiamart.com/impcat/dal-mill-plant.html";
const GST_CHART = "https://comtax.wb.gov.in/GST/GST_PPU/CONSOLIDATED%20GST%20RATE%20CHART%20OF%20GOODS_20260416.pdf";
const PULSE_PORTAL = "https://fcainfoweb.nic.in/psp/";
const TN_PULSES = "https://eng.ruralvoice.in/state/tur-urad-prices-surge-tamil-nadu-imposes-three-month-stock-limits.html";
const CPCB = "https://www.pcbassam.org/Report_on_Classification_of_Sectors_2025_1737901761.pdf";
const FSSAI = "https://www.fssai.gov.in/upload/advisories/2026/03/69b4054bb6cd6Order%20dated%2013thMarch2026_Revised%20Turnover%20threshold.pdf";

const OIL_DPR = "https://niftem.ac.in/newsite/pmfme/wp-content/uploads/2022/08/oilseedsdpr.pdf";
const OIL_MSME = "https://www.dcmsme.gov.in/publications/pmryprof/food/ch15.pdf";
const OIL_ICAR = "https://epubs.icar.org.in/index.php/IJAgS/article/download/179488/68399/564263";
const OIL_MART = "https://m.indiamart.com/tinytechplants";
const REFUND_BAR = "https://gstcouncil.gov.in/sites/default/files/2024-05/09_2022-ctr-eng_1.pdf";
const VOPPA = "https://www.newsonair.gov.in/govt-amends-voppa-order-to-tighten-edible-oil-regulations";
const FSSAI_BANS = "https://fssai.gov.in/docs/food-law/regulations/Comp_Prohibition_Restriction_Sales_Version_XII_04_12_2026.pdf";
const NET_QTY = "https://taxguru.in/corporate-law/edible-oil-producers-declare-net-quantity-volume-temperature-addition-declaring-weight.html";
const CPCB_OIL = "https://jspcb.org.in/wp-content/uploads/2025/11/CPCB-directions-Classification.pdf";

const SPECS: Spec[] = [
  {
    slug: "dal-mill-business",
    softwareHref: "/pages/dal-mill-software.html",
    eyebrow: "Owner's guide · Dal mills",
    title: "Dal Mill Business in India: Plant Cost, Process, Yield and GST",
    crumb: "Dal mill business",
    metaTitle: "Dal Mill Business in India: Plant Cost, Yield, GST",
    meta: "What a dal mill costs to set up in India, how tur and chana become dal, the 65 to 75% yield to expect from tur, GST on loose and packed dal, and the licences.",
    intro:
      "A dal mill buys whole pulses and sells split dal. In between, a quarter to a third of a tur lot can leave as husk, powder and brokens. So two things decide the business: how much dal you get from each lot, and how much of your money is sitting in pulses. This guide covers what a plant costs, how the process works, the yield to expect, GST, the stock rules and the records that protect your margin.",
    sections: [
      {
        type: "table",
        h: "Dal mill plant cost: two published project reports",
        cols: ["Part of the cost (₹ lakh)", "Chana dal mill", "Tur dal mill"],
        rows: [
          ["Capacity", "200 kg an hour", "200 kg an hour"],
          ["Machinery", "5.78", "11.82"],
          ["Other fixed assets", "2.50", "1.20"],
          ["Working capital", "9.44", "9.44"],
          ["Total", "17.72", "22.46"],
          ["Land and building", "Not included: rented", "Not included: rented"],
        ],
      },
      {
        type: "p",
        text: `Both are model reports by NIFTEM, the government's food technology institute, for the PMFME scheme: one for [chana](${GRAM_DPR}) and one for [tur](${TUR_DPR}). Neither prints a date; the files sit in a 2022 folder, so prices have moved since. Tur costs more because its husk holds on harder and needs more machines to remove.`,
      },
      {
        type: "table",
        h: "Dal mill machine prices: what makers ask today",
        cols: ["Size", "Asking price", "Where we saw it"],
        rows: [
          ["1 tonne an hour", "₹25 lakh and ₹44 lakh, two models", `[Aaditya Agri Machineries, Akola](${AADITYA})`],
          ["1 tonne an hour", "₹28.5 lakh", `[A listing on IndiaMART](${DAL_MART})`],
          ["2 tonnes an hour", "₹50 lakh", `[S K Engineering Works, Akola](${SKE})`],
          ["5 tonnes an hour", "₹2.83 crore", `[A listing on IndiaMART](${DAL_MART})`],
        ],
      },
      {
        type: "p",
        text: "We read these on 25 December 2026. They are asking prices, not quotations, and the same size can cost almost double from one model to the next. **Give every maker the same written list**: cleaner, destoner, dehusking rolls, oil and water mixing, dryer, splitter, grader, polisher, elevators, dust collection, motors and panel. Then ask what is left out, and which pulse the stated capacity is for.",
      },
      {
        type: "p",
        h: "The money in pulses is bigger than it looks",
        text: "At 200 kg an hour, one 8-hour shift uses 1,600 kg a day, or 40 tonnes in a 25-day month. At an example price of ₹80 a kg, that is **₹32 lakh of pulses in one month**. The project reports above allow ₹9.44 lakh of working capital, which would buy about a week of it. If your buyers pay after 30 days, plan for much more than the report does. Do this sum with your own price before you sign for machines.",
      },
      {
        type: "list",
        h: "How a dal mill works, step by step",
        items: [
          { b: "Cleaning —", t: "dust, stones and other seeds are taken out, and the pulses are graded by size." },
          { b: "Scratching the husk (pitting) —", t: "the pulses pass through rough rollers, so that oil and water can get under the husk." },
          { b: "Oil and rest —", t: "150 to 250 g of oil is mixed into each 100 kg, and the lot rests for two to three days. This loosens the husk." },
          { b: "Water and drying —", t: "a little water is added, then the lot is dried and cooled." },
          { b: "Removing the husk and splitting —", t: "the rollers take off the husk and the grain is split in two. Fans draw off husk and powder." },
          { b: "Grading, polishing and packing —", t: "whole, split and broken are separated, and the dal is polished if your market wants it." },
        ],
      },
      {
        type: "p",
        text: `This is the dry method from [NIFTEM's dal handbook](${DAL_BOOK}). The wet method soaks pulses that are easy to dehusk for 2 to 8 hours, then dries and splits them. The two or three days of rest matter to your books too: that stock is no longer raw pulses and not yet dal, and it is often the stock nobody counts.`,
      },
      {
        type: "table",
        h: "Yield: how much dal comes from 100 kg of tur",
        cols: ["What comes out", "From 100 kg of tur"],
        rows: [
          ["Dal", "65 to 75 kg"],
          ["Powder", "About 15 kg"],
          ["Husk", "About 10 kg"],
          ["Broken pieces", "3 to 8 kg"],
        ],
      },
      {
        type: "p",
        text: `These are [ICRISAT's figures for tur](${ICRISAT}). [NIFTEM](${DAL_NOTE}) gives 77 to 80% for an improved mini dal mill, without naming the pulse. On 10 tonnes of tur, the gap between 65% and 75% is **one tonne of dal**. At an example price of ₹100 a kg for tur, the pulses in each kg of dal cost ₹154 at 65% and ₹133 at 75%, before you count what the by-products bring.`,
      },
      {
        type: "note",
        h: "Check the yield in your project report",
        text: `The two model reports above assume only 10% loss for tur and 5% for chana. For tur that is far better than the 65 to 75% ICRISAT reports, so **the profit those reports show may be too high**. If a consultant gives you a bank report, look for this one line first, and ask for a trial run on your own pulses.`,
      },
      {
        type: "table",
        h: "GST on dal and by-products",
        cols: ["What you sell", "Loose, or over 25 kg", "Pre-packaged and labelled, 25 kg or less"],
        rows: [
          ["Dal and whole pulses (HSN 0713)", "Nil", "5%"],
          ["Besan and other pulse flour (HSN 1106)", "Nil", "5%"],
          ["Husk, chilka, chuni and khanda (HSN 2302)", "Nil", "Nil"],
        ],
      },
      {
        type: "p",
        text: `These rates have applied since 22 September 2025, as set out in the [West Bengal tax department's rate chart](${GST_CHART}), amended to 31 March 2026. **Pre-packaged and labelled** means packed for retail sale, in a pack of 25 kg or less, that must carry the Legal Metrology declarations. If you sell both 50 kg bags and 1 kg packs, each invoice must say which it is, and you can claim input tax only for the taxable share.`,
      },
      {
        type: "list",
        h: "Stock limits and weekly stock reports",
        items: [
          { b: "Weekly report —", t: `the central government runs a [pulses stock portal](${PULSE_PORTAL}) where millers, importers and dealers register and enter their Friday stock each week.` },
          { b: "Tamil Nadu —", t: `a limit on tur and urad stocks runs for three months from 13 November 2026, [according to Rural Voice](${TN_PULSES}). Millers may hold the last three months' production or 25% of yearly capacity, whichever is higher.` },
          { b: "Everywhere else —", t: "limits come and go with prices. We found no central limit on the day we wrote this, but that is not proof there is none. Ask your district food office before you buy for the season." },
        ],
      },
      {
        type: "list",
        h: "Licences and registrations",
        items: [
          { b: "FSSAI —", t: `by turnover since 1 April 2026: registration up to ₹1.5 crore, a state licence up to ₹50 crore, a central licence above that ([FSSAI order](${FSSAI})).` },
          { b: "Pollution board —", t: `the Central Pollution Control Board lists dal mills as [Green, entry 129](${CPCB}). Your state board gives the consent, so check its own list.` },
          { b: "GST and Udyam —", t: "GST registration once you cross your state's limit for goods. Udyam registration is free and online, and banks ask for it." },
          { b: "Local —", t: "factory, trade and mandi licences depend on your state. Ask the district industries centre." },
        ],
      },
      {
        type: "list",
        h: "The records a dal mill should keep",
        items: [
          { b: "Pulses in, by lot —", t: "supplier, pulse, weight, moisture if you test it, price and bill." },
          { b: "Lots at rest —", t: "which lots have been oiled, on what date, and how many kg." },
          { b: "Yield per lot —", t: "dal by grade, brokens, powder and husk, against the pulses that went in." },
          { b: "By-product sales —", t: "chuni and husk go to cattle feed buyers and are real money, so give each its own stock and sale." },
          { b: "Loose and packed, apart —", t: "every sale marked nil or 5%." },
          { b: "Friday stock —", t: "one figure per pulse, taken from the same book you run the mill on." },
        ],
      },
    ],
    faqs: [
      { q: "How much does it cost to set up a dal mill?", a: "NIFTEM's model reports put a 200 kg an hour plant at ₹17.72 lakh for chana and ₹22.46 lakh for tur, in rented premises and with ₹9.44 lakh of working capital. For about 1 tonne an hour, makers were asking ₹25 to 44 lakh for the plant alone in December 2026. The money for pulses comes on top and is often larger." },
      { q: "How much dal comes from 100 kg of tur?", a: "ICRISAT gives 65 to 75 kg of dal. The rest is about 15 kg of powder, 10 kg of husk and 3 to 8 kg of broken pieces. NIFTEM gives 77 to 80% for an improved mini dal mill, without naming the pulse." },
      { q: "Is there GST on dal?", a: "Not when it is sold loose or in packs over 25 kg. Dal that is pre-packaged and labelled for retail sale, 25 kg or less, is 5%. Husk and chuni are nil. These rates have applied since 22 September 2025." },
      { q: "Which FSSAI licence does a dal mill need?", a: "Since 1 April 2026 it depends on turnover: registration up to ₹1.5 crore a year, a state licence up to ₹50 crore, and a central licence above that." },
      { q: "Can I run a dal mill on Svasamm One?", a: "Yes. Purchase, stores, payroll, sales bills and the books run from day one. Your oiling, resting, splitting and grading steps, and the yield for each lot, are set up for your mill during onboarding." },
    ],
    related: [
      { title: "Dal mill software", href: "/pages/dal-mill-software.html" },
      { title: "Flour mill business in India", href: "/pages/flour-mill-business.html" },
      { title: "Oil mill business in India", href: "/pages/oil-mill-business.html" },
      { title: "ERP for the food industry", href: HUB },
    ],
    cta: {
      title: "Know the yield on every lot of pulses",
      body: "Show us a month of pulse bills, stock and sales. We will walk them through Svasamm One with you, and show how your own milling steps are set up. Free, no obligation.",
    },
  },
  {
    slug: "oil-mill-business",
    softwareHref: "/pages/oil-mill-software.html",
    eyebrow: "Owner's guide · Oil mills",
    title: "Oil Mill Business in India: Mustard Oil Plant Cost, Yield and GST",
    crumb: "Oil mill business",
    metaTitle: "Oil Mill Business in India: Mustard Oil Plant Cost, GST",
    meta: "What a mustard oil mill costs to set up in India, how much oil and cake 100 kg of seed gives, GST on seed, oil, cake and tins, and the rules for selling oil.",
    intro:
      "An oil mill sells two things: oil and cake. About a third of the mustard seed becomes oil and most of the rest becomes cake, so the cake can decide whether a month makes money. This guide covers what a mustard oil plant costs, the oil and cake to expect, a GST trap that is easy to miss, the rules for selling edible oil, and the records to keep.",
    sections: [
      {
        type: "table",
        h: "Mustard oil mill cost: a published project report",
        cols: ["Part of the cost", "₹ lakh"],
        rows: [
          ["Machinery for 150 kg of seed an hour", "7.84"],
          ["Other fixed assets", "3.50"],
          ["Working capital", "6.53"],
          ["Total", "17.87"],
          ["Land and building", "Not included: owned or rented"],
        ],
      },
      {
        type: "p",
        text: `This is [NIFTEM's model report](${OIL_DPR}) for the PMFME scheme. The machinery is one expeller, a kettle to heat the seed, a filter press, a 20 HP motor and handling equipment, without GST or transport. The report prints no date, and it prices seed at ₹30 a kg, so **use it for the list of machines, not for today's total**.`,
      },
      {
        type: "table",
        h: "Oil mill machine prices: what one maker asks today",
        cols: ["Machine or plant", "Asking price"],
        rows: [
          ["Mustard expeller with kettle and motor, 100 kg an hour", "₹3.30 lakh"],
          ["Small groundnut oil plant", "₹6.45 lakh"],
          ["Automatic oil mill plant, 12 tonnes a day", "₹25.75 lakh"],
        ],
      },
      {
        type: "p",
        text: `These are [Tinytech Plants' listings on IndiaMART](${OIL_MART}), read on 25 December 2026. They are asking prices from one maker, not quotations. Get at least three quotations on the same written list: seed cleaner, kettle, expeller, filter press, tanks, filling machine, motors and panel. Ask each maker how much oil is left in the cake after pressing, and to show it on your own seed.`,
      },
      {
        type: "p",
        h: "The money in seed",
        text: "At 150 kg an hour, one 8-hour shift presses 1,200 kg a day, or 30 tonnes in a 25-day month. At an example price of ₹60 a kg, that is **₹18 lakh of seed in one month**, almost three times the working capital in the report above. Mustard comes to market in one season, so a mill that buys for the year needs far more. Do the sum with your own price first.",
      },
      {
        type: "list",
        h: "How mustard oil is made",
        items: [
          { b: "Drying and cleaning —", t: "the seed is dried, and dust and stones are removed." },
          { b: "Heating —", t: "an expeller mill warms the seed in a kettle, because warm seed gives more oil." },
          { b: "Pressing —", t: "the expeller squeezes out the oil. The cake goes through again until little more comes out." },
          { b: "Filtering and settling —", t: "a filter press takes out fine solids, and the oil rests in tanks." },
          { b: "Filling —", t: "tins, bottles or pouches, with the label the law asks for." },
        ],
      },
      {
        type: "table",
        h: "Yield: oil and cake from 100 kg of mustard seed",
        cols: ["Source", "Oil", "What it says"],
        rows: [
          [`[Government project profile, 2003](${OIL_MSME})`, "33 to 35 kg", "On average. Its own figures leave about 63 kg of cake and 2 kg lost"],
          [`[Indian Journal of Agricultural Sciences, 2026](${OIL_ICAR})`, "37 to 38 kg", "Assumed by the authors for an expeller mill, not measured"],
        ],
      },
      {
        type: "p",
        text: "Your own figure depends on the seed's oil content, its moisture and how well the expeller is set. On 10 tonnes of seed, **each extra 1% is 100 kg of oil**. That oil does not vanish when you miss it: it leaves in the cake, and you sell it at the price of cake. So weigh the seed, the oil and the cake for every lot. If the three do not add up to within a few kilos of what you expect, find out why the same day.",
      },
      {
        type: "table",
        h: "GST for an oil mill",
        cols: ["Item", "GST"],
        rows: [
          ["Mustard, sesame and groundnut for crushing", "5%"],
          ["Mustard, groundnut and sesame oil, loose or packed", "5%"],
          ["Mustard and sesame cake (HSN 2306), groundnut cake (HSN 2305)", "5%"],
          ["Plastic bottles, glass bottles and tins", "18%"],
        ],
      },
      {
        type: "p",
        text: `These rates have applied since 22 September 2025, as set out in the [West Bengal tax department's rate chart](${GST_CHART}). Unlike atta or dal, **loose oil is not exempt**.`,
      },
      {
        type: "note",
        h: "The GST trap: tax on tins that you cannot get back",
        text: `You pay 18% on tins and bottles and collect 5% on oil, so tax credit can pile up. For most goods you could ask for a refund. For edible oils, [a 2022 notification](${REFUND_BAR}) stopped that refund from 18 July 2022, and we found no later order bringing it back. You can still use the credit against the GST you owe, but not as cash. **Ask your accountant how much credit you are holding**, and count it in the price of each tin.`,
      },
      {
        type: "list",
        h: "Rules for selling edible oil",
        items: [
          { b: "No mustard blends —", t: `blended edible oil containing mustard oil made on or after 8 June 2021 cannot be sold ([FSSAI](${FSSAI_BANS})). Sell mustard oil pure.` },
          { b: "Blended oils are never sold loose —", t: "the same rules allow them only in sealed packs." },
          { b: "Weight on the label —", t: `if you declare the pack in litres, you must also declare its weight ([Department of Consumer Affairs advice](${NET_QTY})).` },
          { b: "Register and report each month —", t: `the central vegetable oil order, amended in 2025, asks edible oil producers to register and file monthly returns ([News On AIR](${VOPPA})). We could not confirm how it treats very small expeller mills, so ask the Directorate of Sugar and Vegetable Oils.` },
        ],
      },
      {
        type: "list",
        h: "Licences and registrations",
        items: [
          { b: "FSSAI —", t: `by turnover since 1 April 2026: registration up to ₹1.5 crore, a state licence up to ₹50 crore, a central licence above that ([FSSAI order](${FSSAI})).` },
          { b: "Pollution board —", t: `the central list puts ghani and expeller mills without a boiler or refining in [Green, entry 113.2](${CPCB_OIL}). Oil making with solvent extraction and refining is Orange. If you use a boiler, ask your state board.` },
          { b: "GST and Udyam —", t: "GST registration once you cross your state's limit for goods. Udyam registration is free and online." },
          { b: "Local —", t: "factory, trade, fire and mandi licences depend on your state. Ask the district industries centre." },
        ],
      },
      {
        type: "list",
        h: "The records an oil mill should keep",
        items: [
          { b: "Seed in, by lot —", t: "supplier, weight, moisture or oil test if you take one, price and bill." },
          { b: "Oil, cake and loss per lot —", t: "all three by weight, because litres hide the loss." },
          { b: "Oil in each tank —", t: "a daily dip, turned into kg, against the book." },
          { b: "Cake —", t: "its own stock, its own sales and its own buyers' dues." },
          { b: "Tins, bottles and labels —", t: "counted like goods, because they carry 18% tax." },
        ],
      },
    ],
    faqs: [
      { q: "How much does a mustard oil mill cost to set up?", a: "NIFTEM's model report puts a 150 kg an hour unit at ₹17.87 lakh: ₹7.84 lakh of machinery, ₹3.50 lakh of other fixed assets and ₹6.53 lakh of working capital, with no land or building. It is undated and uses old seed prices. In December 2026 one maker was asking ₹3.30 lakh for a 100 kg an hour expeller with kettle and motor, and ₹25.75 lakh for a 12 tonnes a day plant." },
      { q: "How much oil comes from 100 kg of mustard seed?", a: "A government project profile gives 33 to 35 kg of oil on average, with about 63 kg of cake. A 2026 paper in the Indian Journal of Agricultural Sciences assumes 37 to 38% for an expeller mill. Your seed and your expeller decide your own figure." },
      { q: "What is the GST on mustard oil and mustard cake?", a: "Both are 5%, and so is mustard seed for crushing. Tins and bottles are 18%. These rates have applied since 22 September 2025. Loose oil is taxed the same as packed oil." },
      { q: "Can an oil mill get a refund of extra GST credit?", a: "Not for edible oils. A notification of July 2022 stopped the refund of credit that builds up because inputs are taxed at a higher rate, and we found no later order bringing it back. The credit can still be used against GST you owe. Check with your accountant." },
      { q: "Can I run an oil mill on Svasamm One?", a: "Yes. Purchase, stores, payroll, sales bills and the books run from day one. Your pressing and filtering steps, and the oil and cake yield for each lot, are set up for your mill during onboarding." },
    ],
    related: [
      { title: "Oil mill software", href: "/pages/oil-mill-software.html" },
      { title: "Dal mill business in India", href: "/pages/dal-mill-business.html" },
      { title: "Flour mill business in India", href: "/pages/flour-mill-business.html" },
      { title: "ERP for the food industry", href: HUB },
    ],
    cta: {
      title: "See where every kilo of seed went",
      body: "Show us a month of seed bills, oil and cake sales and stock. We will walk them through Svasamm One with you, and show how your own pressing steps are set up. Free, no obligation.",
    },
  },
  {
    slug: "flour-dal-oil-mill-software",
    software: true,
    eyebrow: "Svasamm One · Flour, dal, oil and poha mills",
    title: "Flour, Dal, Oil and Poha Mill Software",
    crumb: "Flour, dal, oil and poha mill software",
    metaTitle: "Flour, Dal, Oil and Poha Mill Software in India | Svasamm",
    meta: "Software for flour, dal, oil and poha mills in India: purchase, stock, payroll, GST bills and books in one place, with your yield steps set up for you.",
    intro:
      "Every mill asks the same question each evening: we put in so much grain, so where did it all go? Svasamm One keeps your purchase, stock, workers, GST bills and accounts in one place, and we set up your mill's own steps so that each lot shows what went in, what came out and what was lost. It comes from the team behind Millingo, our rice mill software.",
    sections: [
      {
        type: "table",
        h: "What your mill needs to follow",
        cols: ["Mill", "Goes in", "Comes out", "The loss to watch"],
        rows: [
          ["Flour", "Wheat", "Atta, maida, suji, bran", "Cleaning waste, moisture, and how the wheat splits between products"],
          ["Dal", "Tur, chana, urad, moong, masoor", "Dal by grade, brokens, powder, husk", "Yield per lot, and lots resting between oiling and splitting"],
          ["Oil", "Mustard, groundnut, sesame", "Oil and oil cake", "Oil left behind in the cake, and what settles in the tanks"],
          ["Poha", "Paddy", "Poha by thickness, brokens, bran, husk", "Yield per lot, and stock that keeps for less time"],
        ],
      },
      {
        type: "p",
        text: "Each mill has its own page, with one lot worked out and the GST on what you sell: [flour mill software](/pages/flour-mill-software.html), [dal mill software](/pages/dal-mill-software.html), [oil mill software](/pages/oil-mill-software.html) and [poha mill software](/pages/poha-mill-software.html).",
      },
      {
        type: "list",
        h: "What runs from day one",
        items: [
          { b: "Purchase —", t: "orders, goods received and the supplier's bill, checked against each other before you pay." },
          { b: "Stock in every godown —", t: "grain, finished goods, by-products, bags and spares, each with its quantity and value, and a stock count you can check against." },
          { b: "Sales and GST —", t: "a bill with the right GST on every line, so a loose sale at nil and a packed sale at 5% stay apart." },
          { b: "Workers and wages —", t: "attendance by machine or phone, shifts, overtime, contract labour, PF and ESI." },
          { b: "The books —", t: "ledgers, who owes you and for how long, GSTR-1 and GSTR-3B, all from the same entries." },
        ],
      },
      {
        type: "list",
        h: "What we set up for your mill",
        items: [
          { b: "Your steps —", t: "cleaning, tempering, oiling, resting, roasting, pressing or grinding, in your order and with your names." },
          { b: "Your yield —", t: "what one lot should give, and what it did give, by product and by-product." },
          { b: "Your cost per kg —", t: "the grain, power, labour and packing in a lot, less what the by-products bring." },
          { b: "Your reports —", t: "the daily sheet you already read each evening, filled from the day's entries." },
        ],
      },
      {
        type: "p",
        text: "We do this during onboarding, after walking your floor. No two mills run the same way, so we do not hand you a fixed set of steps and ask you to fit it. Before you decide, we tell you what is ready for your mill and what we will set up.",
      },
      {
        type: "p",
        h: "One lot, start to finish",
        text: "Take 10 tonnes of tur. The purchase brings it into stock at its weight and price. After milling, say 7 tonnes of dal, 2 tonnes of powder and brokens and 900 kg of husk come out. That adds up to 9.9 tonnes, so **100 kg is unaccounted for**, and you can ask about it the same day. The dal goes out on a GST bill, the husk and chuni are sold on their own, and the lot shows what a kg of dal cost you. The figures here are an example.",
      },
      {
        type: "list",
        h: "When registers and Tally are no longer enough",
        items: [
          { b: "You know the month's profit, but not the lot's —", t: "so a poor supplier or a badly set machine hides inside an average." },
          { b: "The same weight is written three times —", t: "in the gate book, the stock book and Tally, and the three do not agree." },
          { b: "By-products are sold for cash and forgotten —", t: "bran, husk, chuni and cake are part of your margin." },
          { b: "GST takes a week —", t: "because nil and 5% sales are separated by hand at month end." },
        ],
      },
      {
        type: "list",
        h: "How you start",
        items: [
          { b: "Show us one month —", t: "purchase bills, the stock register, sales and wages." },
          { b: "We bring in your opening figures —", t: "stock by godown, unpaid bills and your trial balance, from Tally or your registers." },
          { b: "One month side by side —", t: "your registers and Svasamm One, until both agree." },
          { b: "Then your milling steps —", t: "set up and tried on real lots before you rely on them." },
        ],
      },
      {
        type: "p",
        h: "Do you run a rice mill?",
        text: "Then look at [Millingo](/pages/millingo.html). It is made for rice mills, with lorry weights at the gate, paddy to rice, by-products and government custom milling (CMR) already in it.",
      },
    ],
    faqs: [
      { q: "Is there software for a flour mill or a dal mill in India?", a: "Yes. Svasamm One runs a flour, dal, oil or poha mill's purchase, stock, payroll, GST bills and books from day one. Your milling steps, yield and cost per lot are set up for your mill during onboarding." },
      { q: "Can it show the yield for each lot?", a: "Yes, as part of the set-up for your mill. We agree with you what counts as a lot, what comes out of it and what loss is normal, and set that up during onboarding." },
      { q: "Does it handle both loose and packed goods for GST?", a: "Yes. GST is set on every line of a bill, so loose atta or dal at nil and retail packs at 5% can be sold on the same day and stay apart in GSTR-1." },
      { q: "Do I have to stop using Tally?", a: "Svasamm One has its own full books, so you will not need a second set. We bring in your opening balances and run both for a month, until you are satisfied that they agree." },
      { q: "How much does it cost?", a: "You pay by the tonnes you mill in a day, with any number of users. The plans are on the Pricing page, in the menu at the top. Setting up your own milling steps is quoted once, after we see your mill." },
    ],
    related: [
      { title: "Flour mill software", href: "/pages/flour-mill-software.html" },
      { title: "Dal mill software", href: "/pages/dal-mill-software.html" },
      { title: "Oil mill software", href: "/pages/oil-mill-software.html" },
      { title: "Poha mill software", href: "/pages/poha-mill-software.html" },
      { title: "Dal mill business in India", href: "/pages/dal-mill-business.html" },
      { title: "Oil mill business in India", href: "/pages/oil-mill-business.html" },
      { title: "Flour mill business in India", href: "/pages/flour-mill-business.html" },
      { title: "Poha mill business", href: "/pages/poha-mill-business.html" },
      { title: "Millingo, rice mill software", href: "/pages/millingo.html" },
    ],
    cta: {
      title: "Show us one month of your mill",
      body: "Bring your purchase bills, stock register and sales for a month. We will walk them through Svasamm One and tell you what is ready for your mill and what we would set up. Free, no obligation.",
    },
  },
];

export const MILL_ARTICLE_BY_SLUG: Record<string, Article> = Object.fromEntries(SPECS.map((s) => [s.slug, build(s)]));
