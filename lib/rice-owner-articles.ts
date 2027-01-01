// Guides for the person who owns or is about to own a rice mill (25 Dec 2026, svasamm#127). Hand-authored,
// merged in lib/article-registry.ts. Why: India searches "rice mill machine" 8,100 times a month, "mini rice
// mill" 4,400, "rice mill setup cost" 390, "weighbridge software" 390 (DataForSEO, 25 Dec 2026), against 110
// for "rice mill software". The owner is on these searches a year before looking for software.
//
// ⛔ EVERY FIGURE was read on the page it links to, 25 Dec 2026 (notes: _runs/logs/2026-12-25). An old project
// profile is shown with its year; a maker's price is called an asking price. Schemes whose end date has passed
// (PMFME, the Agriculture Infrastructure Fund) are never called open.
// PRODUCT CLAIMS are the Millingo page's own: weight typed at the gate (no cable to the indicator), one
// weighment used once, recovery per batch, CMR position. The price is lib/millingo-plans.ts's.
import type { Article, Block, Faq } from "./types";

const DATE = "2026-12-25";
const BYLINE = "By Mithun K. Singh, Co-Founder, Svasamm Research · 25 December 2026";

type Spec = {
  slug: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  meta: string;
  intro: string;
  sections: Block[];
  faqs: Faq[];
  related: { title: string; href: string }[];
  cta: { title: string; body: string };
};

function build(s: Spec): Article {
  const url = `https://svasamm.com/pages/${s.slug}.html`;
  return {
    slug: s.slug,
    type: "guide",
    parentProduct: "millingo",
    eyebrow: s.eyebrow,
    title: s.title,
    byline: BYLINE,
    intro: s.intro,
    sections: s.sections,
    faqs: s.faqs,
    related: s.related,
    cta: { ...s.cta, productHref: "Millingo.dc.html", productLabel: "Explore Millingo" },
    seo: { metaTitle: s.metaTitle, metaDescription: s.meta, canonical: url, ogType: "article", ogTitle: s.title, ogDescription: s.meta },
    jsonLd: [
      {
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
          { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
          { "@type": "ListItem", position: 3, name: s.title, item: url },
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

const NCDC_1T = "https://www.ncdc.in/documents/downloads/09180405205.Sample-DPR_-Establishment-of-Rice-Mill.pdf";
const NCDC_25T = "https://www.ncdc.in/documents/downloads/4214310519ProjectProfile_raw&boiledrice.doc";
const DCMSME = "https://www.dcmsme.gov.in/schemes/rice_milling.pdf";
const IRRI = "http://www.knowledgebank.irri.org/step-by-step-production/postharvest/milling";
const AGROMACH = "https://agromachengineering.com/rice-mill-project-cost/";
const SKF = "https://skfelixer.com/rice-mill-setup-cost-india/";
const SURI = "https://www.suriengineers.co.in/blog/rice-mill-plant-ton-wise-capacity-equipment-and-prices/";
const FSSAI = "https://www.fssai.gov.in/upload/advisories/2026/03/69b4054bb6cd6Order%20dated%2013thMarch2026_Revised%20Turnover%20threshold.pdf";
const CPCB = "https://www.wbpcb.gov.in/files/Tu-06-2025-06-32-28Final%20Category_CPCB.pdf";
const PMFME = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2264199&reg=3&lang=1";
const AIF = "https://cdnbbsr.s3waas.gov.in/s30fe473396242072e84af286632d3f0ff/uploads/2025/02/202502191615350052.pdf";

const SPECS: Spec[] = [
  {
    slug: "rice-mill-setup-cost",
    eyebrow: "Owner's guide · Starting a rice mill",
    title: "Rice Mill Setup Cost in India: Plant, Building and the Paddy Money",
    metaTitle: "Rice Mill Setup Cost in India (2026): Plant and Paddy",
    meta: "What a rice mill costs to set up in India: government project figures for 1 and 2.5 tonnes an hour, makers' prices today, licences and the paddy money.",
    intro:
      "Ask what a rice mill costs and you will be told the price of the machines. The machines are often the smaller part. In the government's own project profile for a 2.5 tonne an hour raw rice mill, plant and machinery is a fifth of the money. The building and the paddy take more. This guide puts the published figures side by side, says how old each one is, and shows how to work out the figure most quotations leave out: the money that sits in paddy.",
    sections: [
      {
        type: "table",
        h: "Rice mill project cost: the government's published figures",
        cols: ["Part of the cost (₹ lakh)", "1 tonne an hour", "2.5 tonnes an hour, raw rice", "2.5 tonnes an hour, parboiled"],
        rows: [
          ["Land and building", "5.00", "114.50", "114.50"],
          ["Plant and machinery", "55.00", "66.00", "120.00"],
          ["Other fixed assets", "2.50", "50.00", "50.00"],
          ["Before opening", "2.00", "15.00", "15.00"],
          ["Working capital", "15.64", "90.50", "90.50"],
          ["Total", "80.14", "336.00", "390.00"],
        ],
      },
      {
        type: "p",
        text: `Both come from the National Cooperative Development Corporation: a [sample project report for 1 tonne an hour](${NCDC_1T}), whose file dates from 2020, and a [project profile for 2.5 tonnes an hour](${NCDC_25T}) from 2012. The first assumes the co-operative already has its godown, which is why its building figure is so small. **Read them for the shape, not the amount.** Prices have risen since. The shape has not changed: a parboiling plant adds steam, a boiler and drying, which was ₹54 lakh more on the same mill, and the building and the paddy cost more than the milling line.`,
      },
      {
        type: "table",
        h: "What machine makers ask today",
        cols: ["Capacity", "Asking price", "What it covers", "Who says so"],
        rows: [
          ["Up to 1 tonne an hour", "₹3 to 8 lakh", "Machinery", `[SKF Elixer, August 2026](${SKF})`],
          ["1 to 2 tonnes an hour", "₹10 to 25 lakh", "A small commercial unit", `[SKF Elixer, August 2026](${SKF})`],
          ["4 tonnes an hour", "₹40 to 50 lakh", "The rice mill plant", `[Suri Engineers, 2026](${SURI})`],
          ["4 tonnes an hour", "₹65 lakh to ₹1.2 crore", "Machinery; the top figure has a colour sorter", `[Agromach, 2026-27](${AGROMACH})`],
          ["4 tonnes an hour, raw", "₹2 to 3.6 crore", "Turnkey plant, without land or building work", `[Agromach, 2026-27](${AGROMACH})`],
          ["4 tonnes an hour, parboiled", "₹5 to 8.5 crore", "Turnkey plant, without land or building work", `[Agromach, 2026-27](${AGROMACH})`],
        ],
      },
      {
        type: "p",
        text: "These are makers' own published figures, not tested prices. Look at the two answers for 4 tonnes an hour: one is more than double the other. They are not the same mill. One quotation stops at the polisher, another includes the dryer, the sorter, the elevators and the panel. **Ask every maker to quote against one written list**, and to name what is left out. Our guide to [rice mill machines](/pages/rice-mill-machines.html) gives the list to use.",
      },
      {
        type: "p",
        h: "The paddy money: work this out before the machines",
        text: "Take a 2 tonne an hour mill that runs 10 hours a day, 25 days a month. It eats 500 tonnes, or 5,000 quintals, of paddy. At the 2026-27 support price of ₹2,441 a quintal for common paddy, that is **about ₹1.22 crore of paddy in one month**. If your rice is paid for 30 days after it leaves and you hold 15 days of paddy, you have about six weeks of that money out at any time. That can be more than the whole milling line cost. Count it before you fix the budget for machines.",
      },
      {
        type: "p",
        text: "Custom milling changes this sum. When the state gives you paddy to mill, the paddy is the government's, so you do not pay for it. You carry other things instead: the delivery dates, the rice you owe at a fixed out-turn, and whatever security the state asks for. Read [how custom milled rice works](/pages/custom-milled-rice-cmr-process.html) before you count on it to fill the mill.",
      },
      {
        type: "table",
        h: "What 100 tonnes of paddy gives you",
        cols: ["Product", "Share of the paddy", "From 100 tonnes"],
        rows: [
          ["Rice", "67%", "67 tonnes"],
          ["Husk", "21%", "21 tonnes"],
          ["Bran", "8%", "8 tonnes"],
          ["Small broken", "2%", "2 tonnes"],
          ["Dust and loss", "about 2%", "about 2 tonnes"],
        ],
      },
      {
        type: "p",
        text: `The shares are from the Government of India's [study of the Karnal rice mills](${DCMSME}). It is an old study, from 2003, but the grain has not changed: the [International Rice Research Institute](${IRRI}) puts husk at 20%, bran at 8 to 12% and rice at 68 to 72% in a good mill. **One point of recovery on 500 tonnes a month is 5 tonnes of rice.** A plan that assumes 70% and gets 66% is short by 20 tonnes a month, every month. Use 66 or 67% when you plan, and see our guide to [yield and recovery](/pages/rice-mill-yield-recovery.html).`,
      },
      {
        type: "list",
        h: "The licences, and what each depends on",
        items: [
          { b: "Food licence.", t: `From 1 April 2026 it goes by turnover: registration up to ₹1.5 crore, a state licence up to ₹50 crore, a central licence above that ([FSSAI order, 13 March 2026](${FSSAI})). A 2 tonne mill buying ₹1.22 crore of paddy a month needs the state licence.` },
          { b: "Pollution board consent.", t: `A parboiled rice mill is in the Orange category and a raw rice mill in the Green one ([Central Pollution Control Board list, 2025](${CPCB})). Orange means more checks, and soaking water to treat. Your state's board decides, so ask it before you fix the design.` },
          { b: "Factory registration.", t: "The labour code counts a place as a factory at 20 workers with power, or 40 without. Count contract workers too, and ask your state's factory office." },
          { b: "Udyam registration.", t: "Free and online. Banks and schemes ask for it first." },
          { b: "GST.", t: "Loose rice, packed rice and bran are taxed differently. See [GST for rice mills](/pages/gst-for-rice-mills.html)." },
          { b: "The state's miller registration.", t: "Needed only for custom milling. Terms change each season." },
        ],
      },
      {
        type: "list",
        h: "Government help: check the date before you count on it",
        items: [
          { b: "PMFME.", t: `It paid 35% of a small food unit's project cost, up to ₹10 lakh. The government [extended it till September 2026](${PMFME}). We found no later extension on 25 December 2026.` },
          { b: "Agriculture Infrastructure Fund.", t: `It gives 3% a year off the interest on up to ₹2 crore, and rice milling, parboiling and drying are on its list. Its [guidelines](${AIF}) planned new loans only up to the 2025-26 year. Ask your bank if it is still taking applications.` },
          { b: "Your state's food processing policy.", t: "Capital subsidy and power duty differ by state. The district industries centre will tell you what is open and how long payment takes." },
        ],
      },
      {
        type: "note",
        h: "A safe rule",
        text: "Build a plan that works with no subsidy at all. A subsidy can be paid long after you have spent the money, and the bank will want its instalment before then.",
      },
      {
        type: "list",
        h: "Before you sign for the machines",
        items: [
          "Three written quotations against the same list of machines, with the power load of each machine.",
          "The month's paddy at full running, at today's price, and who is lending it.",
          "Three names who will buy your rice, and in how many days they pay. Do the same for bran and husk.",
          "The pollution board's answer in writing, before the foundation.",
          "How you will know the recovery of each batch from the first week. This is when a new line is set wrong and nobody can prove it.",
        ],
      },
      {
        type: "p",
        h: "Where software comes in, and where it does not",
        text: "You do not need software to choose a site or a boiler. You need it from the first lorry. A new mill has no old figures to compare with, so the first season's records are the only way to see if the line gives what the maker promised. Millingo keeps the gate weighment, the paddy purchase, each batch's recovery, by-products, custom milling dues and the books in one place. It costs **from ₹2,499 a month per mill**, [by the mill's capacity](/pages/rice-mill-software-price.html), plus a one-time configuration charge quoted after a visit, and GST.",
      },
    ],
    faqs: [
      { q: "What is the cost of setting up a rice mill in India?", a: "It depends on capacity and on parboiling. Government project reports give ₹80.14 lakh for 1 tonne an hour (file from 2020, with the godown already there) and ₹336 lakh for 2.5 tonnes an hour of raw rice (2012), or ₹390 lakh with parboiling. Prices have risen since. Makers today ask about ₹10 to 25 lakh for the machines of a 1 to 2 tonne unit, before land, building and paddy." },
      { q: "How much working capital does a rice mill need?", a: "Work it from paddy. A 2 tonne an hour mill running 10 hours a day for 25 days uses 500 tonnes a month. At ₹2,441 a quintal that is about ₹1.22 crore. Multiply by the number of weeks between paying for paddy and being paid for rice." },
      { q: "Is a parboiled rice mill costlier than a raw rice mill?", a: "Yes. It adds soaking, steaming, a boiler and drying. In the government's 2.5 tonne profile that was ₹54 lakh more. It also moves the mill from the Green to the Orange pollution category." },
      { q: "Which licences does a rice mill need?", a: "A food licence from FSSAI by turnover, pollution board consent, GST and Udyam registration, and factory registration once you have enough workers. For custom milling you also register with the state's food department." },
      { q: "Is there a subsidy for a rice mill in 2026?", a: "PMFME paid 35%, up to ₹10 lakh, and was extended till September 2026; we found no later extension on 25 December 2026. Ask your district industries centre what is open in your state before you put it in the plan." },
    ],
    related: [
      { title: "Rice mill machines: the full list and what each does", href: "/pages/rice-mill-machines.html" },
      { title: "Weighbridge software: what to ask", href: "/pages/weighbridge-software.html" },
      { title: "Rice mill yield and recovery", href: "/pages/rice-mill-yield-recovery.html" },
      { title: "Custom milled rice: the complete process", href: "/pages/custom-milled-rice-cmr-process.html" },
      { title: "Rice mill software price", href: "/pages/rice-mill-software-price.html" },
    ],
    cta: {
      title: "Planning a mill? Set up its records before the first lorry",
      body: "Tell us the capacity and what you will mill. We will show you the gate, a batch and the month's books in Millingo with a sample mill's figures. Free, no obligation.",
    },
  },
  {
    slug: "rice-mill-machines",
    eyebrow: "Owner's guide · Machines",
    title: "Rice Mill Machines: the Full List, What Each Does and What It Costs",
    metaTitle: "Rice Mill Machine List and Price Guide for India (2026)",
    meta: "Every rice mill machine in order, from pre-cleaner to colour sorter: what it does, how to choose it, asking prices seen in December 2026, and mini rice mills.",
    intro:
      "A rice mill is a line of ten or so machines, and it runs at the speed of the slowest one. This guide walks the line in order: what each machine does, what to ask about it, and the prices sellers were asking in December 2026. We do not make or sell machines. We make the software that tells an owner what the line is giving.",
    sections: [
      {
        type: "table",
        h: "The rice mill machine list, in the order paddy meets them",
        cols: ["Machine", "What it does", "What to ask"],
        rows: [
          ["1. Pre-cleaner", "Takes out straw, dust and large and small dirt", "Is it rated above the sheller, so it never starves the line?"],
          ["2. Destoner", "Takes out stones of the same size as paddy", "How is the air set, and how often does it need setting?"],
          ["3. Soaking and steaming", "Only for parboiled rice: cooks the starch, so fewer grains break", "Batch size, boiler fuel, and where the water goes"],
          ["4. Dryer", "Brings paddy down to milling moisture", "Tonnes a batch, hours a batch, and does it burn husk?"],
          ["5. Sheller", "Takes off the husk", "Rubber rolls, and how many tonnes a pair of rolls lasts"],
          ["6. Husk aspirator", "Blows the loose husk away", "How much good grain goes out with the husk?"],
          ["7. Paddy separator", "Sends unshelled paddy back before whitening", "How much paddy is left in the brown rice?"],
          ["8. Whitener", "Rubs off the bran", "At least two passes, and how hot the rice comes out"],
          ["9. Polisher", "Gives a smooth, shiny grain", "How the water is measured"],
          ["10. Grader", "Takes out broken rice by length", "Which grades can it make?"],
          ["11. Colour sorter", "Throws out discoloured grain by camera", "Good rice lost in the rejects, and who services it near you"],
          ["12. Weighing and bagging", "Fills and weighs the bag", "Is the scale stamped, and for which bag sizes?"],
        ],
      },
      {
        type: "p",
        text: `The order and the main steps follow the [International Rice Research Institute's milling guide](${IRRI}). It makes two points worth carrying into a maker's office. Rubber roll shellers give the best rice, and the old single-pass steel huller is not good enough for selling rice. And whitening should be done in at least two passes, because a single hard pass heats the grain and breaks it.`,
      },
      {
        type: "table",
        h: "Rice mill machine price: what sellers were asking",
        cols: ["Machine", "Asking price", "Where we saw it"],
        rows: [
          ["Pre-cleaner, double deck", "₹4,00,000", "[Seller A](https://www.indiamart.com/bhullarricemachinery/rice-mill-machinery.html)"],
          ["Destoner", "₹1,65,000 to 2,00,000", "[Seller A](https://www.indiamart.com/bhullarricemachinery/rice-mill-machinery.html), [Seller B](https://www.indiamart.com/kisankrishi-yantra-udyog/rice-mill-machine.html)"],
          ["Rubber roll sheller", "₹84,000 (small) to 3,00,000 (pneumatic)", "[Seller B](https://www.indiamart.com/kisankrishi-yantra-udyog/rice-mill-machine.html), [Seller C](https://www.indiamart.com/dharaniengineeringworks/rubber-roll-sheller.html), [Seller A](https://www.indiamart.com/bhullarricemachinery/rice-mill-machinery.html)"],
          ["Paddy separator", "₹3,25,000 to 4,25,000", "[Listing page](https://dir.indiamart.com/impcat/rice-mill-machinery.html), [Seller A](https://www.indiamart.com/bhullarricemachinery/rice-mill-machinery.html)"],
          ["Whitener", "₹3,00,000", "[Seller A](https://www.indiamart.com/bhullarricemachinery/rice-mill-machinery.html)"],
          ["Silky polisher", "₹4,00,000", "[Seller A](https://www.indiamart.com/bhullarricemachinery/rice-mill-machinery.html)"],
          ["Length grader", "₹65,000 to 1,10,000", "[Seller A](https://www.indiamart.com/bhullarricemachinery/rice-mill-machinery.html), [Seller B](https://www.indiamart.com/kisankrishi-yantra-udyog/rice-mill-machine.html)"],
          ["Colour sorter", "About ₹25 to 30 lakh more on a 4 tonne line", `[One maker's prices with and without it](${AGROMACH})`],
        ],
      },
      {
        type: "p",
        text: "These are a few sellers' asking prices on IndiaMART, read on 25 December 2026. Many do not say the capacity, and tax and fitting are extra. We name no seller as good or bad. We found no fair published price for a dryer, a parboiling plant or a bagging machine, so we give none. **Use the table to spot a quotation that is far off, not to fix a budget.**",
      },
      {
        type: "table",
        h: "Mini rice mill or a full line?",
        cols: ["", "Mini rice mill", "Full line, 2 tonnes an hour and up"],
        rows: [
          ["Work it suits", "Milling villagers' own paddy for a charge", "Buying paddy and selling rice, or custom milling for the state"],
          ["Machines", "Often one body that shells and whitens", "Each step in its own machine"],
          ["Asking price", `₹3 to 8 lakh up to 1 tonne an hour ([SKF Elixer](${SKF}))`, `₹40 lakh and up at 4 tonnes an hour ([Suri Engineers](${SURI}))`],
          ["Rice quality", "More broken rice, bran and husk may come out mixed", "Graded rice, clean bran you can sell"],
          ["Who buys", "The family that brought the paddy", "Traders, packers, the state"],
        ],
      },
      {
        type: "p",
        text: "The question is not which is better, but whose paddy you will mill. If families bring their own and pay you a charge, a mini mill earns from the first day and you never buy a grain. If you want to sell rice, broken grain and mixed bran will cost you more in a year than the better line does.",
      },
      {
        type: "p",
        h: "Size the line by its slowest machine",
        text: "Say the sheller takes 4 tonnes an hour, the whitener 4 and the dryer 24 tonnes in a 10-hour batch. The dryer gives 2.4 tonnes an hour. You have bought a 2.4 tonne mill at a 4 tonne price. Ask for the rated tonnes an hour of **every** machine on paddy, not on rice, and at your moisture. Then ask what stops when one machine is opened for repair.",
      },
      {
        type: "list",
        h: "Ask the maker for these in writing",
        items: [
          "Rice, broken, bran and husk from 100 kg of your own paddy, run in front of you, weighed on your scale.",
          "The power load of each machine, and of the whole line.",
          "What wears out, how many tonnes it lasts, and the price of the spare: rolls, screens, brakes, stones.",
          "How many days before a mechanic reaches your town in the season.",
          "The names of two mills near you that run the same line. Go and ask them about recovery, not about the machine.",
        ],
      },
      {
        type: "p",
        h: "After it is fitted: check it by the batch",
        text: `A government study gives normal out-turn as [67% rice, 21% husk, 8% bran and 2% small broken](${DCMSME}). If a batch gives 64%, something is set wrong: the rolls are worn, the paddy was too dry, or the whitener is too hard. The loss is not visible on the floor. It shows only if paddy in and every product out are weighed for each batch. On 20 tonnes a day, three points is 600 kg of rice a day.`,
      },
      {
        type: "p",
        h: "Where Millingo fits",
        text: "Millingo does not run your machines or read them. It records each batch: which paddy went in, by weight, and what came out as rice, broken, bran and husk. It shows the recovery against the figure you expect for that paddy type, so a worn roll shows up as a falling number and not as a bad month. See [how the batch record works](/pages/millingo.html).",
      },
    ],
    faqs: [
      { q: "What is the price of a rice mill machine in India?", a: "Makers ask about ₹3 to 8 lakh for the machinery of a mill up to 1 tonne an hour and ₹10 to 25 lakh for a 1 to 2 tonne unit. At 4 tonnes an hour published figures run from ₹40 lakh to ₹1.2 crore, depending on what is included. These are asking prices seen in December 2026, before building, fitting and tax." },
      { q: "Which machines are needed in a rice mill?", a: "Pre-cleaner, destoner, sheller, husk aspirator, paddy separator, whitener, polisher, grader and a weighing and bagging machine. A parboiled mill adds soaking, steaming, a boiler and a dryer. A colour sorter is added when the buyer asks for clean, even rice." },
      { q: "What is a mini rice mill?", a: "A small mill, often one machine that shells and whitens together, used to mill local families' own paddy for a charge. It costs far less but breaks more grain, and is not suited to selling graded rice." },
      { q: "Do I need a colour sorter?", a: "If your buyer rejects or cuts the price for discoloured grain, yes. One maker's prices put it at about ₹25 to 30 lakh on a 4 tonne line. Start by working out how much you lose to such cuts in a season." },
      { q: "How much rice comes from 100 kg of paddy?", a: "About 67 kg of rice, with 21 kg of husk, 8 kg of bran and 2 kg of small broken, in a government study. The International Rice Research Institute gives 68 to 72% for a good mill." },
    ],
    related: [
      { title: "Rice mill setup cost in India", href: "/pages/rice-mill-setup-cost.html" },
      { title: "Weighbridge software: what to ask", href: "/pages/weighbridge-software.html" },
      { title: "Rice mill yield and recovery", href: "/pages/rice-mill-yield-recovery.html" },
      { title: "By-product accounting: bran, husk and broken rice", href: "/pages/rice-mill-byproduct-accounting.html" },
      { title: "Best rice mill software: how to choose", href: "/pages/best-rice-mill-software.html" },
    ],
    cta: {
      title: "Know what your line gives, batch by batch",
      body: "Bring one day's paddy and rice weights. We will enter them in Millingo with you and show the recovery and the by-products. Free, no obligation.",
    },
  },
  {
    slug: "weighbridge-software",
    eyebrow: "Owner's guide · Weighbridge",
    title: "Weighbridge Software: What It Does, the Slip Format and What to Ask",
    metaTitle: "Weighbridge Software in India: Slip Format and Checks",
    meta: "What weighbridge software does, a filled weighment slip format, prices listed in India, the yearly stamping rule, and how a mill stops weight being cheated.",
    intro:
      "Every rupee a mill pays for grain starts as a number on a weighbridge. Weighbridge software saves that number, prints the slip and stops it being changed later. This guide shows what the software does, a weighment slip you can copy, the prices listed in India, and the checks that catch a wrong weight. It is written for mills and plants that own a weighbridge or pay by someone else's.",
    sections: [
      {
        type: "p",
        h: "What weighbridge software does",
        text: "A lorry is weighed twice: loaded and empty. The first figure is the gross weight, the second is the tare, and the difference is the net. The software keeps both weighings under one vehicle, works out the net, gives the slip a number and prints it. A good one also remembers who weighed, at what time, and whether anyone changed a figure afterwards.",
      },
      {
        type: "table",
        h: "Weighment slip format, filled",
        cols: ["On the slip", "Sample"],
        rows: [
          ["Slip number", "WB/2026-27/004182"],
          ["Vehicle number", "WB 41 X 0000"],
          ["Party", "Supplier's or buyer's name"],
          ["Goods and bags", "Paddy, 300 bags"],
          ["Gross weight, date and time", "24,620 kg, 25 Dec 2026, 9:14 am"],
          ["Tare weight, date and time", "8,340 kg, 25 Dec 2026, 11:02 am"],
          ["Net weight", "16,280 kg"],
          ["Weighed by", "Operator's name"],
          ["Signatures", "Operator and driver"],
          ["Remarks", "Any figure typed by hand, and why"],
        ],
      },
      {
        type: "p",
        text: "We found no single official slip format for grain in India, so treat this as a good working format and not a government form. Two rules should be built in: **the tare can never be more than the gross, and no two slips can carry the same number**. A [government weighment system for minerals](https://cdnbbsr.s3waas.gov.in/s3e139c454239bfde741e893edb46a06cc/uploads/2026/04/202604282079016798.pdf) refuses both.",
      },
      {
        type: "p",
        h: "How the weight reaches the computer",
        text: "The box that shows the weight is called the indicator. Most have a serial port, and a cable from it sends the figure to the computer. Each maker sends it in a slightly different way, so the software must be set to your indicator's manual. Ask for that to be shown on your own indicator before you pay. The other way is to type the weight. It is cheap and works anywhere, but a typed figure can be a wrong figure, so it needs a second check: the printed slip, a camera picture, or a rule that one slip can be used only once.",
      },
      {
        type: "table",
        h: "Weighbridge software price in India",
        cols: ["Product", "Listed price", "Where"],
        rows: [
          ["Codeshilp", "₹7,500", "[Techjockey listing](https://www.techjockey.com/category/weighbridge-software)"],
          ["Ebiz", "₹10,000 a year", "[Techjockey listing](https://www.techjockey.com/category/weighbridge-software)"],
          ["SmartWeigh", "US$99", "[Techjockey listing](https://www.techjockey.com/category/weighbridge-software)"],
          ["Imagic", "On request", "[Maker's site](https://imagicsolution.com/), [Techjockey listing](https://www.techjockey.com/category/weighbridge-software)"],
        ],
      },
      {
        type: "p",
        text: "These are listed prices read on 25 December 2026, in alphabetical order, and we have not tested the products. Tax, cable, cameras and fitting are not stated. Free weighbridge software exists too. It prints a slip. Check if it keeps a record of changed figures, because that is the part that saves money. A system with cameras, number-plate reading and gate barriers is a different purchase and is quoted after a visit.",
      },
      {
        type: "list",
        h: "How weight gets cheated, and what stops it",
        items: [
          { b: "The lorry is not fully on the platform.", t: "A wheel off the edge changes the weight. Mark the lines, light the platform and put a camera on it." },
          { b: "The tare is old or invented.", t: "Weigh every lorry empty, every time. Compare it with the same vehicle's last few tares. If it moves by more than 100 kg, ask why." },
          { b: "One slip is used for two entries.", t: "Each weighment should close one entry and then be locked." },
          { b: "A device is fitted on the wiring.", t: "Makers warn of hidden devices worked by a remote ([Avery Weigh-Tronix](https://secure.averyweigh-tronix.com/en-in/wp-content/uploads/sites/8/2023/05/AWTX_WB_Fraud_Protection_Brochure_V1May23.pdf)). Seal the junction box and look at the seal each week." },
          { b: "The operator and the driver agree.", t: "Change the shifts, and have the net weight checked against the bag count by someone else." },
        ],
      },
      {
        type: "p",
        h: "What 100 kg a lorry costs",
        text: "Take 20 lorries a day and a weight that is wrong by 100 kg on each, always one way. That is 2 tonnes, or 20 quintals, a day. At ₹2,441 a quintal it is **₹48,820 a day**, and about ₹12 lakh in a month of 25 days. The bags look the same. Only the recovery falls, and the mill blames the paddy.",
      },
      {
        type: "p",
        h: "Stamping: once a year",
        text: "A weighbridge used for buying and selling must be verified and stamped by the state's Legal Metrology department. Under [rule 27 of the General Rules, 2011](https://indiankanoon.org/doc/67045693/), most weighing machines are checked again every 12 months, and before use after a repair or a move. [Chhattisgarh's own procedure](https://legalmetrology.cg.nic.in/assets/pdf/InspectionProcedure.pdf) says at least once a year for a weighbridge. Keep the certificate where a driver can see it, and put next year's date in your calendar.",
      },
      {
        type: "list",
        h: "Ask these before you buy",
        items: [
          "Does it read my indicator? Show me, on my platform.",
          "If a weight is typed by hand, is that printed on the slip?",
          "Can a saved weight be changed? Who can, and where do I see the old figure?",
          "Does the net weight go into my purchase bill, or does someone type it again?",
          "What happens when the power or the internet goes?",
          "Can I take out all my old slips if I change software?",
        ],
      },
      {
        type: "p",
        h: "Where Millingo fits",
        text: "Millingo is rice mill software and not weighbridge software. It does not read the indicator by cable. The gate types the weight from the display, and **each weighment can go on one entry only**. What it adds is the part after the slip: the net weight goes into the paddy purchase, the quality cut, the supplier's bill and the batch, so nobody types it a second time. If your need is only to print slips, a small weighbridge program is enough. If the slip is right and the money is still short, look at [what happens after the gate](/pages/millingo.html).",
      },
    ],
    faqs: [
      { q: "What is weighbridge software?", a: "A program that saves the loaded and empty weights of a vehicle, works out the net weight, prints a numbered slip and keeps the record. Better ones take the weight straight from the indicator, save a camera picture and show every change." },
      { q: "What is the price of weighbridge software in India?", a: "Listings on 25 December 2026 showed ₹7,500 for one product and ₹10,000 a year for another. Cable, cameras, fitting and tax are extra. Systems with number-plate reading and barriers are quoted after a visit." },
      { q: "What should a weighment slip show?", a: "Slip number, vehicle number, party, goods, gross and tare weights each with date and time, net weight, the operator's name and signatures." },
      { q: "How often must a weighbridge be stamped?", a: "Once a year, by the state's Legal Metrology department, and again before use after a repair or a move." },
      { q: "Does Millingo connect to a weighbridge?", a: "Not by cable. The gate types the weight from the display, and each weighment can be used on one entry only. The net weight then goes into the purchase, the bill and the batch." },
    ],
    related: [
      { title: "Rice mill setup cost in India", href: "/pages/rice-mill-setup-cost.html" },
      { title: "Rice mill machines: the full list", href: "/pages/rice-mill-machines.html" },
      { title: "Best rice mill software: how to choose", href: "/pages/best-rice-mill-software.html" },
      { title: "ERP for the food industry", href: "/pages/erp-for-food-industry.html" },
    ],
    cta: {
      title: "Follow one lorry from the slip to the bill",
      body: "Bring a day's weighment slips. We will enter them in Millingo with you, up to the supplier's bill and the batch. Free, no obligation.",
    },
  },
];

export const RICE_OWNER_ARTICLE_BY_SLUG: Record<string, Article> = Object.fromEntries(SPECS.map((s) => [s.slug, build(s)]));
