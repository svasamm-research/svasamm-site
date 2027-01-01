import type { Block, Faq, Feature } from "./types";

// Four trades of their own (Mithun, 1 Jan 2027: "add more pages for industries"; svasamm#172 to #175). Chosen by searches bought that
// day (web-dev docs/seo-focus.md). Worldwide pages, like steel. Processes: lib/processes.ts; registered in lib/global-pages.ts.
// ⛔ Read in the platform's production code on 1 Jan 2027: recipes with versions and by-products, routes, work centres with stoppages,
//    batches costed from material, power, labour and their own bills (modules/production); lots with the supplier's number and a good-until
//    day for items priced by batch, and goods lying with outside processors (modules/materials); inspection templates (modules/quality).
// ⛔ NOT there, and each page says so: size and colour variants, roll numbers, serial numbers, customer schedules by EDI, PPAP or SPC,
//    safety data sheets, drug makers' batch records, machine readings (automation is a separate job), design or CAD.
// ⛔ No INR, no GST outside "In India", no client, no price. Example sums say they are examples and add up.
export type TradeSlug = "automotive-erp-software" | "chemical-erp-software" | "textile-erp-software" | "plastics-packaging-erp-software";
export type TradePage = {
  title: string; description: string; ld: [string, string, string, string]; name: string; badge: string; tagline: string; blurb: string;
  ctaPrimary: string; featuresTitle: string; features: Feature[]; builtFor: string[];
  resources: { title: string; intro: string; grid: string; columns: { heading: string; icon: string; links: { title: string; href: string }[] }[] };
  guide: { title: string; sections: Block[] }; faqs: Faq[]; cta: { title: string; body: string; primary: string; secondary?: string };
};
export const TRADE_LINKS: { title: string; href: string }[] = [
  { title: "ERP for auto parts makers", href: "/automotive-erp-software" },
  { title: "ERP for chemical and paint makers", href: "/chemical-erp-software" },
  { title: "ERP for textile mills", href: "/textile-erp-software" },
  { title: "ERP for plastics and packaging", href: "/plastics-packaging-erp-software" },
];
const p = (h: string, text: string): Block => ({ type: "p", h, text });
const f = (icon: string, title: string, body: string): Feature => ({ icon, title, body });
const resources = (self: TradeSlug, heading: string, icon: string) => ({
  title: "Guides and more pages", intro: "Guides to purchase, stock and attendance, and the other kinds of factory we write about.", grid: "1fr 1fr",
  columns: [
    { heading, icon, links: [
      { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
      { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
      { title: "Physical verification of stock: process and report format", href: "/pages/physical-stock-verification.html" },
      { title: "Payroll and attendance for factories and workshops", href: "/pages/hrms-for-manufacturing.html" },
    ] },
    { heading: "Other kinds of factory", icon: "ph-factory", links: [
      { title: "Manufacturing ERP software for any factory", href: "/manufacturing-erp-software" },
      ...TRADE_LINKS.filter((l) => l.href !== `/${self}`),
      { title: "ERP for the steel industry", href: "/steel-industry-erp-software" },
    ] },
  ],
});
const COST = "Pricing in your currency on request. Tell us your country and your team size, and we send a quotation in your currency.";
const START = "Svasamm One is set up for your country: your currency, your tax, your forms and your working week. It takes three to four weeks, and we do it with you. ";
const INDIA = (unit: string) => `Indian ${unit} get the same system with GST on every invoice and purchase line as standard, job-work challans for goods sent outside, and PF, ESI, professional tax and TDS in payroll. Read the pages on [ERP for manufacturing businesses](/pages/erp-for-manufacturing.html) and [payroll and attendance for factories](/pages/hrms-for-manufacturing.html).`;
const ABROAD: Faq = { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll. Pricing in your currency on request, with a quotation after you tell us your country and team size." };

export const TRADE_PAGES: Record<TradeSlug, TradePage> = {
  "automotive-erp-software": {
    title: "ERP for the Automobile Industry: Auto Parts Makers",
    description: "ERP for the automobile industry's parts makers: follow sheet, bar and bought parts through press, machine and assembly, with rejects, scrap and cost by batch.",
    ld: ["ERP for the automobile industry", "Manufacturing ERP Software", "One system for auto parts makers: purchase, stores, batches through press, machine and assembly, outside processing, rejects and scrap, dispatch, people and the books.", "Automotive ERP software"],
    name: "Automotive ERP software",
    badge: "Auto parts · for any country",
    tagline: "ERP for the automobile industry: pressed, machined and assembled parts",
    blurb: "A vehicle maker pays you for good parts on the right day. Follow each batch from the sheet or bar to the lorry, and see what was rejected, what it cost and what is still lying at the plater's.",
    ctaPrimary: "Talk to us",
    featuresTitle: "Every department of a parts maker",
    features: [
      f("ph-shopping-cart", "Purchase of steel, castings and bought parts", "An order for each load, received against it by weight or by count. The supplier's bill must agree with the order and the goods before it is paid."),
      f("ph-shield-check", "Checks at the gate and on the line", "Set what is measured for each part. Readings stay with the lot or the batch, and only the accepted quantity comes into stock."),
      f("ph-flow-arrow", "Batches through your own steps", "Blank, press, machine, weld, coat, assemble: each part has its route and its work centres. A batch carries its material, hours and power."),
      f("ph-package", "Parts sent out for plating or heat treatment", "What went out, what came back and what is still outside, by processor, on one list."),
      f("ph-warehouse", "Stores, tools and spares", "Each item by place, with a level that tells you when to order. Spares are issued to the machine that used them."),
      f("ph-chart-bar", "Rejects and scrap with a value", "Good parts, rejects and scrap are entered for every batch. Scrap goes back to stock at a value, so the cost of a good part is the real one."),
      f("ph-clock", "Shifts and overtime", "Punches from a machine or a phone. Overtime follows the punches, and payroll reads the same days."),
      f("ph-book-open", "The books underneath", "Receipts, issues, batches, bills and salaries post to the books as they happen."),
    ],
    builtFor: ["Press shops and sheet-metal part makers", "Machined and turned component makers", "Sub-assembly units", "Rubber and plastic part moulders", "Parts makers who sell to workshops and dealers"],
    resources: resources("automotive-erp-software", "For a parts maker", "ph-factory"),
    guide: {
      title: "Choosing ERP for an auto parts factory",
      sections: [
        p("What ERP has to do for a parts maker", "A parts maker lives between two hard sides. The customer fixes the price and the day. The steel price moves on its own. What is left to control is inside the factory: how much sheet becomes scrap, how many parts are rejected, how long the press waits for a tool, and how many parts are forgotten at the plater's. ERP for the automobile industry has to put a figure on each of these, for each batch, while there is still time to act."),
        { type: "table", h: "Press shop, machine shop and assembly: what differs", cols: ["", "Press shop", "Machine shop", "Assembly"], rows: [
          ["Buys", "Sheet and coil", "Bar, castings and forgings", "Parts from many makers"],
          ["Counts", "Strokes and pieces", "Pieces, step by step", "Complete sets"],
          ["Loses material to", "The sheet left round the blank", "Chips and set-up pieces", "Damaged or missing parts"],
          ["Waits for", "A tool change", "The next machine", "One missing part"],
          ["Sends outside", "Plating, painting", "Heat treatment, grinding", "Rarely anything"],
        ] },
        p("The batch is where the money shows", "Take an example. 1,000 kg of sheet goes to the press. 280 kg is left as skeleton scrap, 20 kg of brackets fail the check and 700 kg go out as good parts. If the scrap has no value in your books, the brackets look dearer than they are. If nobody counts the rejects, they look cheaper. Write down all three, and the cost of a good bracket is a fact you can take to a price talk."),
        p("Parts that are somewhere else", "Plating, heat treatment and grinding are often done by another firm. The parts leave with a slip, and come back in two or three lots. Ask any parts maker how many pieces are at the plater's this evening, and you will usually get a phone call and not a number. In Svasamm One, goods sent out stay yours on one list until they return, with the quantity still outside beside each processor's name."),
        { type: "table", h: "The figures to watch every week", cols: ["Figure", "How to work it out", "What a change tells you"], rows: [
          ["Material used", "Weight of good parts ÷ weight of sheet or bar issued × 100", "A fall means a poor layout, a wrong sheet size or more rejects."],
          ["Reject rate", "Rejected parts ÷ parts made × 100", "Read it by step. A part rejected last has cost the most."],
          ["Time lost at a press", "Hours stopped ÷ hours planned × 100", "Write the reason too. Tool change and no material need different answers."],
          ["Parts outside", "Sent − received back, by processor", "Old quantities here are often money nobody is chasing."],
          ["Sent on the day", "Orders sent on time ÷ orders due × 100", "The figure your customer already keeps about you."],
        ] },
        p("What Svasamm One does not do for a parts maker", "It does not receive a vehicle maker's delivery schedule by EDI, prepare PPAP files, draw control charts, give each part a serial number, or read a press or a CNC machine by itself. Hours, counts and stoppages are entered by a person. If your customer asks for these, keep the tool made for them. Reading machines is a separate job we build for a plant: see [machine monitoring](/machine-monitoring)."),
        p("How we start in your country", START + "For a parts maker, we set up your parts and their routes, your presses and machines as work centres, your outside processors, your checks, your shifts, and your opening stock and balances."),
        p("In India", INDIA("parts makers")),
        { type: "list", h: "What to ask in any automotive ERP demo", items: [
          "Issue 1,000 kg of sheet and make one batch. Do good parts, rejects and scrap add up to it?",
          "Send 500 parts for plating and take back 480. Where are the other 20?",
          "Reject parts at the last step. Does the cost of the good ones change?",
          "Stop a press for a tool change. Where is the reason kept?",
          "Ask plainly what the software does not do for a vehicle maker's audit.",
        ] },
        p("What it costs", COST),
      ],
    },
    faqs: [
      { q: "What is ERP for the automobile industry?", a: "For a parts maker it is one system for purchase, stores, batches through press, machine and assembly, outside processing, rejects, dispatch, people and the books. It shows what each batch of parts gave and what it cost." },
      { q: "Does it suit a small auto parts factory?", a: "Yes. It is made for owner-run factories of about ten to a few hundred people. You can begin with purchase and stores, and add batches once those agree with the floor." },
      { q: "Can it follow parts sent for plating or heat treatment?", a: "Yes. Goods sent to an outside processor stay on one list until they come back, with the quantity still outside." },
      { q: "Does it take a car maker's schedule by EDI or prepare PPAP papers?", a: "No. It does neither, and it draws no control charts. Orders are entered by a person, and your quality papers stay in the tool you use for them." },
      { q: "Can it read our presses and CNC machines?", a: "Not by itself. Counts and stoppages are entered by a person. Connecting machines is a separate job, built for each plant, where machines are read and never controlled." },
      { q: "Do you serve parts makers in India?", a: "Yes. GST on every invoice and purchase line, job-work challans, and PF, ESI and TDS in payroll are standard for India." },
      ABROAD,
    ],
    cta: { title: "Show us one part, from sheet to lorry", body: "Send us one part you make and the steps it goes through. We walk it through Svasamm One with you, and reply with a quotation in your currency.", primary: "Talk to us", secondary: "Book a demo" },
  },

  "chemical-erp-software": {
    title: "ERP for the Chemical Industry: Paints and Mixtures",
    description: "ERP for the chemical industry: recipes with versions, batches with their test readings, lots with good-until dates, packing, stock and the real cost of each drum.",
    ld: ["ERP for the chemical industry", "Manufacturing ERP Software", "One system for makers of paints, coatings, cleaners, adhesives and other mixtures: purchase, lots, recipes, batches, tests, packing, dispatch, people and the books.", "Chemical ERP software"],
    name: "Chemical ERP software",
    badge: "Chemicals and paints · for any country",
    tagline: "ERP for the chemical industry: one recipe, one batch, one true cost",
    blurb: "You weigh to a recipe, mix, test, correct and fill. Svasamm One keeps what should have gone in beside what did, and tells you what each drum cost.",
    ctaPrimary: "Talk to us",
    featuresTitle: "Every department of a batch maker",
    features: [
      f("ph-flow-arrow", "Recipes with versions", "What goes in, what should come out, and by-products. Change a recipe and the old version stays with the batches made from it."),
      f("ph-flow-arrow", "Batches as they really ran", "A batch is planned from the recipe. What was truly issued is entered beside it, with the extra that was added to correct a shade or a thickness."),
      f("ph-shield-check", "Tests kept with the batch", "Set your own tests and limits. Readings are entered by a person, and a batch that fails does not go to good stock."),
      f("ph-stack", "Lots and good-until dates", "For materials you keep by lot, the supplier's lot number and the day the goods are good until are written at the gate."),
      f("ph-package", "Filling and packing", "Tins, drums, labels and caps are stock too. They are issued to the batch, so the packed cost is a real cost."),
      f("ph-warehouse", "Stores by place", "Each material by store, in quantity and value, with a level that tells you when to order."),
      f("ph-shopping-cart", "Purchase matched three ways", "Order, goods and supplier's bill must agree before anybody pays."),
      f("ph-book-open", "The books underneath", "Each receipt, batch, sale and salary posts to the books as it happens."),
    ],
    builtFor: ["Paint, ink and coating makers", "Cleaning and home-care product makers", "Adhesive and sealant makers", "Water treatment and construction chemical makers", "Dye and speciality chemical units that work in batches"],
    resources: resources("chemical-erp-software", "For a batch maker", "ph-flow-arrow"),
    guide: {
      title: "Choosing ERP for a chemical business",
      sections: [
        p("What ERP has to do in the chemical industry", "In a chemical plant the product disappears into a vessel and comes out as something else. Nobody can count the pieces afterwards. So everything depends on what is written down before and after: the recipe, the lots that went in, the readings, the correction, the quantity filled. ERP for the chemical industry keeps those together as one batch, and carries the cost from the sack to the drum."),
        { type: "table", h: "Paint, cleaners and adhesives: what differs", cols: ["", "Paints and inks", "Cleaners", "Adhesives"], rows: [
          ["Costs most", "Pigment and resin", "The bottle, often", "Polymer and solvent"],
          ["Corrected for", "Shade and thickness", "Strength and scent", "Thickness and setting time"],
          ["Lost to", "What sticks to the vessel", "Filling and spills", "Solvent that evaporates"],
          ["Goes old", "Some resins and driers", "Scents and enzymes", "Hardeners"],
          ["Sold in", "Many shades, many tins", "Few products, many packs", "Drums and small tubes"],
        ] },
        p("The correction is the hidden cost", "Take an example. A batch is planned at 1,000 kg. The shade is off, so 12 kg of an expensive pigment is added. The drums are filled, and everybody is happy. If the 12 kg is written nowhere, the product seems to earn its usual margin, and the pigment goes missing at the next count. Enter it on the batch, and you see two things: what this batch really cost, and how often this recipe needs a correction."),
        p("Recipes need a history", "A recipe changes when a supplier changes, when a price rises, or when a customer complains. If the new figures are typed over the old ones, you can no longer say what was in the drum you sold in March. In Svasamm One a recipe has versions. Once a batch has used a version, that version is closed to change, and the next idea becomes the next version."),
        { type: "table", h: "The figures to watch for every batch", cols: ["Figure", "How to work it out", "What a change tells you"], rows: [
          ["Yield", "Quantity filled ÷ quantity weighed in × 100", "A fall means more left in the vessel, or a filling scale that is out."],
          ["Recipe difference", "What was issued − what the recipe says", "Always one way? The recipe is wrong, not the operator."],
          ["Batches corrected", "Batches that needed an addition ÷ all batches × 100", "A rise often starts with a new supplier's lot."],
          ["Packing share", "Cost of tin, label and cap ÷ cost of the packed product × 100", "In small packs it can be larger than the liquid."],
          ["Stock near its date", "Value of lots that end in the next 60 days", "Use it, sell it, or stop buying it."],
        ] },
        p("What Svasamm One does not do for a chemical plant", "It does not write safety data sheets or hazard labels, connect to laboratory instruments, control a reactor, or keep the electronic batch records a medicine maker must keep by law. Readings are typed by a person. For those jobs keep the tool made for them. If you make medicines, ask for a system that is validated for it."),
        p("How we start in your country", START + "For a batch maker, we set up your materials and the ones kept by lot, your recipes, your vessels as work centres, your tests and limits, your packs, and your opening stock and balances."),
        p("In India", INDIA("chemical and paint makers")),
        { type: "list", h: "What to ask in any chemical ERP demo", items: [
          "Change a recipe today. Can you still see what went into last month's batch?",
          "Add 12 kg of pigment to correct a shade. Does the cost of the batch change?",
          "Fail a batch on its test. Can it still be sold?",
          "Show every lot of one material, with the day each is good until.",
          "Ask plainly which safety and legal papers the software does not make.",
        ] },
        p("What it costs", COST),
      ],
    },
    faqs: [
      { q: "What is ERP for the chemical industry?", a: "It is one system for a batch maker's purchase, lots, recipes, batches, tests, packing, sales, people and books. It keeps what the recipe says beside what really went in, and shows what each batch cost." },
      { q: "Can it keep recipes and their old versions?", a: "Yes. A recipe has versions. Once a batch has used one, it cannot be changed, so you can always see what went into an old batch." },
      { q: "Does it keep lot numbers and expiry dates?", a: "Yes, for the materials you choose to keep by lot. The supplier's lot number and the good-until day are written when the goods arrive." },
      { q: "Does it make safety data sheets?", a: "No. It does not write safety data sheets or hazard labels. Keep the tool or the adviser you use for those." },
      { q: "Is it suitable for medicine makers?", a: "Not for the batch records a medicine maker must keep by law. It is made for paints, cleaners, adhesives and other mixtures." },
      { q: "Do you serve chemical makers in India?", a: "Yes. GST on every invoice and purchase line, and PF, ESI and TDS in payroll are standard for India." },
      ABROAD,
    ],
    cta: { title: "Show us one batch", body: "Send us one recipe, with the names changed if you like. We walk a batch of it through Svasamm One with you, and reply with a quotation in your currency.", primary: "Talk to us", secondary: "Book a demo" },
  },

  "textile-erp-software": {
    title: "ERP for the Textile Industry: Yarn, Loom and Dyehouse",
    description: "ERP for the textile industry: follow yarn through the loom and the dyehouse, with waste, seconds, cloth at outside processors and the cost of each lot in the books.",
    ld: ["ERP for the textile industry", "Manufacturing ERP Software", "One system for weaving, knitting and processing units: yarn purchase, lots, batches through loom and dyehouse, waste and seconds, outside processing, dispatch, people and the books.", "Textile ERP software"],
    name: "Textile ERP software",
    badge: "Textiles · for any country",
    tagline: "ERP for the textile industry: from the yarn to the folded cloth",
    blurb: "Yarn is dear, cloth is sold thin, and half the work may be done by somebody else. Follow each lot from the yarn store to the folding table, and see what it gave and what it cost.",
    ctaPrimary: "Talk to us",
    featuresTitle: "Every department of a textile mill",
    features: [
      f("ph-shopping-cart", "Yarn bought by weight", "An order for each count and quality, received by weight. The supplier's bill is matched to the order and the goods before it is paid."),
      f("ph-stack", "Yarn kept by lot", "Keep yarn by lot, each with the supplier's own lot number, so two lots are not mixed in one cloth by accident."),
      f("ph-flow-arrow", "Lots through loom and dyehouse", "Warp, weave or knit, dye, finish, check, fold: your own steps and machines. A lot carries its yarn, dyes, power and labour."),
      f("ph-package", "Cloth with outside processors", "Grey cloth sent for dyeing or printing stays on one list until it returns, with what is still outside."),
      f("ph-chart-bar", "Waste and seconds with a value", "Good cloth, seconds and waste are entered for each lot. Seconds and waste go to stock at their own value."),
      f("ph-wrench", "Stoppages with a reason", "Write why a loom stopped: no yarn, a broken beam, no power. The reasons add up to a list worth acting on."),
      f("ph-clock", "Three shifts, one attendance", "Punches from a machine or a phone, night shifts included. Overtime and payroll read the same days."),
      f("ph-receipt", "Sales and customers' credit", "Set how much each buyer may owe. A sale that would cross it waits for somebody you name."),
    ],
    builtFor: ["Weaving and power-loom units", "Knitting units", "Dyeing and finishing houses", "Jute and technical textile makers", "Cloth traders with a warehouse"],
    resources: resources("textile-erp-software", "For a textile mill", "ph-stack"),
    guide: {
      title: "Choosing ERP for a textile business",
      sections: [
        p("What ERP has to do in the textile industry", "Most of the price of a cloth is the yarn in it. So the first question is simple: of the yarn I issued, how much came back as cloth I can sell at full price? The answer is rarely simple, because yarn leaves the store by weight, cloth is often sold by length, and between the two there is waste, seconds and a dyehouse that may belong to somebody else. ERP for the textile industry keeps the weight of each lot together from start to end, so the gap has a place and a size."),
        { type: "table", h: "Weaving, knitting and processing: what differs", cols: ["", "Weaving", "Knitting", "Dyeing and finishing"], rows: [
          ["Takes in", "Warp and weft yarn", "Yarn on cones", "Grey cloth, its own or a customer's"],
          ["Loses to", "Beam ends and selvedge", "Cut ends and holes", "Washing, trimming and re-dyeing"],
          ["Spends most on, after yarn", "Power and labour", "Needles and power", "Dyes, steam and water"],
          ["Stops for", "A broken end, a beam change", "A broken needle", "A shade that does not match"],
          ["Must know every day", "Cloth from each loom", "Cloth from each machine", "Batches right the first time"],
        ] },
        p("Follow the weight, even if you sell by length", "Take an example lot. 1,000 kg of yarn is issued. 30 kg is waste at the loom, 20 kg is lost in washing, 50 kg is seconds and 900 kg is good cloth. The four add up to 1,000. On the day they do not, something was not written down, and it is far easier to find in the same week. Keep the length for the customer, and the weight for yourself."),
        p("Cloth that is at somebody else's place", "A weaver may send grey cloth to three processors. Each returns it in parts, a little shorter than it went. Without one list, the shortage is noticed at the year's end and argued about for a month. In Svasamm One, goods sent out remain yours until they return, and the quantity still outside stands beside the processor's name."),
        { type: "table", h: "The figures to watch for every lot", cols: ["Figure", "How to work it out", "What a change tells you"], rows: [
          ["Yarn to cloth", "Weight of good cloth ÷ weight of yarn issued × 100", "A fall means more waste, more seconds, or yarn that went elsewhere."],
          ["Seconds", "Weight of seconds ÷ all cloth checked × 100", "Read it by loom and by yarn lot. They point to different causes."],
          ["Shrinkage outside", "(Sent − returned) ÷ sent × 100", "Compare processors with each other, for the same cloth."],
          ["Right the first time", "Dye batches with no second dyeing ÷ all dye batches × 100", "A second dyeing costs dyes, steam, water and a day."],
          ["Loom hours lost", "Hours stopped ÷ hours planned × 100", "Sort it by reason before you buy another loom."],
        ] },
        p("What Svasamm One does not do for a textile business", "It does not keep one item in many sizes and colours, number each roll, match shades, design a weave, or read a loom by itself. A shade or a width that you stock apart is its own item. That suits a mill with a steady list of cloths. It does not suit a garment maker with forty sizes and colours of one shirt, and we would rather say so now."),
        p("How we start in your country", START + "For a textile unit, we set up your yarns and cloths, the steps your cloth goes through, your looms and vessels as work centres, your outside processors, your shifts, and your opening stock and balances."),
        p("In India", INDIA("textile units")),
        { type: "list", h: "What to ask in any textile ERP demo", items: [
          "Issue 1,000 kg of yarn. Do good cloth, seconds and waste add up to it?",
          "Send grey cloth to a dyer and take part of it back. How much is still there?",
          "Stop a loom for two hours. Where is the reason, and who reads it?",
          "Keep two lots of the same yarn apart. Can they be mixed by mistake?",
          "Ask plainly how sizes, colours and rolls are handled.",
        ] },
        p("What it costs", COST),
      ],
    },
    faqs: [
      { q: "What is ERP for the textile industry?", a: "It is one system for a textile unit's yarn purchase, stores, lots through the loom and the dyehouse, outside processing, sales, people and books. It shows how much of the yarn became good cloth, and what each lot cost." },
      { q: "Does it work for a power-loom or knitting unit?", a: "Yes. Your machines are set up as work centres and your steps as a route. Each lot carries its yarn, power and labour, with waste and seconds weighed out of it." },
      { q: "Can it follow cloth sent out for dyeing or printing?", a: "Yes. Cloth at an outside processor stays on one list until it comes back, with the quantity still outside." },
      { q: "Does it handle garment sizes and colours?", a: "No. It does not keep one item in many sizes and colours. Each cloth, shade or width you stock apart is its own item. A garment maker with many sizes needs another system." },
      { q: "Does it read looms?", a: "Not by itself. Output and stoppages are entered by a person. Connecting machines is a separate job, built for each plant, where machines are read and never controlled." },
      { q: "Do you serve textile units in India?", a: "Yes. GST on every invoice and purchase line, job-work challans, and PF, ESI and TDS in payroll are standard for India." },
      ABROAD,
    ],
    cta: { title: "Show us one lot of cloth", body: "Tell us the yarn that went in and the cloth that came out. We walk the lot through Svasamm One with you, and reply with a quotation in your currency.", primary: "Talk to us", secondary: "Book a demo" },
  },

  "plastics-packaging-erp-software": {
    title: "ERP for the Plastic and Packaging Industry | Svasamm",
    description: "ERP for the plastic and packaging industry: granules to moulded parts, film and packs, with regrind, rejects, power and the real cost of each batch in the books.",
    ld: ["ERP for the plastic and packaging industry", "Manufacturing ERP Software", "One system for moulders and packaging makers: resin purchase, lots, batches by machine and mould, regrind, rejects, stock, dispatch, people and the books.", "Plastics and packaging ERP software"],
    name: "Plastics and packaging ERP software",
    badge: "Plastics and packaging · for any country",
    tagline: "ERP for the plastic industry and for packaging makers",
    blurb: "Resin is most of your cost, and some of it goes round twice. Follow each batch from the bag to the box, with the regrind, the rejects and the power it took.",
    ctaPrimary: "Talk to us",
    featuresTitle: "Every department of a moulder or a pack maker",
    features: [
      f("ph-shopping-cart", "Resin, colour and film", "An order for each grade, received by weight and matched to the supplier's bill before it is paid."),
      f("ph-recycle", "Regrind as stock", "Runners and rejects are ground and go back to the store at their own value, then into the next batch as a material."),
      f("ph-flow-arrow", "Batches by machine", "Each machine is a work centre with its own shifts. A batch keeps its material, its hours and what it gave."),
      f("ph-wrench", "Stoppages with a reason", "Mould change, no material, no power. Write the reason once, and see at the month's end where the hours went."),
      f("ph-shield-check", "Checks with the batch", "Weight, size and colour, by your own limits. Readings are entered by a person and stay with the batch."),
      f("ph-package", "Boxes, bags and labels", "Your own packing is stock too, and it is issued to the batch that used it."),
      f("ph-chart-bar", "Cost of each batch", "Material, power, labour and the batch's own bills, less what the regrind is worth."),
      f("ph-receipt", "Dispatch and customers' credit", "The invoice goes out with the goods. A sale past a buyer's limit waits for somebody you name."),
    ],
    builtFor: ["Injection and blow moulders", "Film and bag makers", "Carton and corrugated box makers", "Cap, closure and bottle makers", "Pipe and profile makers"],
    resources: resources("plastics-packaging-erp-software", "For a moulder or pack maker", "ph-package"),
    guide: {
      title: "Choosing ERP for plastics and packaging",
      sections: [
        p("What ERP has to do in the plastic industry", "Two moulders buy the same resin, run the same machine and sell the same cap. One earns and one does not. The difference is usually in four places: how heavy each part really is, how much is rejected, how the regrind is used, and how long the machine stands. ERP for the plastic industry has to show these four for every batch, in weight and in money."),
        { type: "table", h: "Moulding, film and cartons: what differs", cols: ["", "Moulding", "Film and bags", "Cartons and boxes"], rows: [
          ["Buys", "Granules and colour", "Granules, ink", "Paper reels or board, ink, glue"],
          ["Loses to", "Runners and rejects", "Edge trim and start-up film", "Trim and set-up sheets"],
          ["Waste goes", "Back in as regrind", "Back in as regrind", "Out, sold as waste paper"],
          ["Stops for", "A mould change", "A thickness change", "A new print job"],
          ["Sold by", "Pieces", "Weight", "Pieces, to the customer's order"],
        ] },
        p("Regrind is a material, not a secret", "Take an example. 500 kg of granules go to the machine. 465 kg come out as good parts, 30 kg are ground and go back to the store, and 5 kg are lost. If the 30 kg is not entered, the next batch seems to use less resin than it did, and nobody knows how much old material is in the part. Give regrind its own item and its own value. Then each batch tells the truth about both."),
        p("Two grams too many", "A cap should weigh 12 grams and weighs 12.4. Nobody will complain. On a million caps that is 400 kg of resin given away. Weigh a handful every hour, write it with the batch, and compare the weight of the parts with the resin that was issued. It is the cheapest check in the factory."),
        { type: "table", h: "The figures to watch for every batch", cols: ["Figure", "How to work it out", "What a change tells you"], rows: [
          ["Good output", "Weight of good parts ÷ weight of material used × 100", "A fall means more rejects, more runners or heavier waste."],
          ["Extra weight", "(Real weight − planned weight) ÷ planned weight × 100", "A worn mould or a wrong setting gives resin away."],
          ["Regrind share", "Regrind used ÷ all material used × 100", "Keep it inside the limit you agreed with your customer."],
          ["Hours lost", "Hours stopped ÷ hours planned × 100", "Mould changes first. Plan them together."],
          ["Power for each kilogram", "Units of power ÷ kilograms of good parts", "Rises with short runs and waiting machines."],
        ] },
        p("What Svasamm One does not do for plastics and packaging", "It does not read a moulding machine by itself, design a mould, a carton or artwork, plan how sheets are cut, or number each reel. Counts, readings and stoppages are entered by a person. Keep the design tool you have. Reading machines and power meters is a separate job we build for a plant: see [machine monitoring](/machine-monitoring) and [energy monitoring](/factory-energy-monitoring)."),
        p("How we start in your country", START + "For a moulder or a pack maker, we set up your grades and regrind, your products with their planned weight, your machines as work centres, your checks, your shifts, and your opening stock and balances."),
        p("In India", INDIA("moulders and pack makers")),
        { type: "list", h: "What to ask in any plastics ERP demo", items: [
          "Use 500 kg of granules. Do good parts, regrind and loss add up to it?",
          "Put 30 kg of regrind into the next batch. What does that batch cost?",
          "Stop a machine for a mould change. Is the lost time in the month's list?",
          "Make parts that are 3% too heavy. Who finds out, and when?",
          "Ask plainly what is read from the machine and what is typed.",
        ] },
        p("What it costs", COST),
      ],
    },
    faqs: [
      { q: "What is ERP for the plastic industry?", a: "It is one system for a moulder's resin purchase, stores, batches, regrind, rejects, sales, people and books. It shows how much good output each batch gave and what it cost." },
      { q: "How does it treat regrind?", a: "As a material with its own stock and value. It comes out of one batch, goes back to the store and is issued to another, so both batches have a true cost." },
      { q: "Does it suit packaging makers too?", a: "Yes. Film, bags, cartons, caps and bottles are all made in batches from a material that is weighed. Your own steps, machines and waste are set up." },
      { q: "Can it read our moulding machines?", a: "Not by itself. Counts and stoppages are entered by a person. Connecting machines is a separate job, built for each plant, where machines are read and never controlled." },
      { q: "Does it design moulds, cartons or artwork?", a: "No. Keep the design tool you have. Svasamm One carries the purchase, stock, batches, cost, people and books beside it." },
      { q: "Do you serve moulders and pack makers in India?", a: "Yes. GST on every invoice and purchase line, and PF, ESI and TDS in payroll are standard for India." },
      ABROAD,
    ],
    cta: { title: "Show us one batch, from bag to box", body: "Tell us the material that went in and the parts that came out. We walk the batch through Svasamm One with you, and reply with a quotation in your currency.", primary: "Talk to us", secondary: "Book a demo" },
  },
};
