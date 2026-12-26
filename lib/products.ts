// All 7 product records — data from prototypes/ProductPage.dc.html data(), SEO + JSON-LD
// copied verbatim from each product's wrapper helmet (Millingo/DMS/ERP/People/CRM/
// ServiceDesk .dc.html). Shaped to `Product` so it can move to Sanity later.

import type { Faq, Product } from "./types";
import { DIGITAL_PRODUCT } from "./digital";
import { PRODUCT_GUIDES } from "./product-guides";
import { DIGITAL_SCHOOLS_PRODUCT } from "./digital-schools";
import { outsideIndiaFaq, plainLinks } from "./outside-india";
import { SCREENS } from "./site";

// FAQPage from the product's visible on-page FAQs — matches the accordion content Google
// requires to be visible, and gives every product a FAQPage for GEO/AI-answer coverage.
export function faqPageLd(faqs: Faq[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainLinks(f.a) } })),
  };
}

export const PRODUCTS: Product[] = [
  {
    id: "millingo",
    name: "Millingo",
    badge: "Rice Mill ERP · Millingo",
    tagline: "Rice mill software built for paddy, milling and CMR",
    blurb:
      "Millingo runs the whole mill: paddy procurement and quality grading, milling yield and by-products, gunny-bag accounting, and the government CMR cycle — for a mill milling for the market, for the government, or both.",
    ctaPrimary: "Book a Millingo demo",
    changed: "2026-12-25",
    buyer: {
      definition: "Millingo is rice mill software and ERP for Indian mills. It runs the paddy gate and QC, milling recovery and by-products, gunny bags, the government CMR cycle and GST on one system, in the cloud, in English.",
      updated: "Updated 25 December 2026",
      // Mithun, 25 Dec 2026: the price is shown (Rs 5,500 a month per mill; configuration quoted after a visit).
      price: { short: "₹5,500 a month per mill", text: "₹5,500 a month per mill, plus a one-time configuration charge quoted after we visit your mill. GST at 18% is extra —", linkText: "see what rice mill software costs", href: "/pages/rice-mill-software-price.html" },
      whatsappText: "Hello, I would like a Millingo demo for my rice mill.",
      screens: {
        title: "One mill, from the load at the gate to the vendor's bill",
        note: "Real Millingo screens, with a sample mill's figures.",
        items: [
          { screen: SCREENS.millingoAppPaddy, title: "Every load, with its butta", body: "The milling weight, the butta cut at the bench and the net weight you pay for, on one line for each load." },
          { screen: SCREENS.millingoAppBatch, title: "Recovery, batch by batch", body: "Rice, broken, bran and husk weighed against what the batch should have given, so a loss shows on that batch." },
          { screen: SCREENS.millingoAppCmr, title: "What you still owe the government", body: "Paddy taken in, rice the depot has accepted, the balance due and the days left to deliver it." },
          { screen: SCREENS.millingoAppBills, title: "Who is paid, and who is waiting", body: "Every vendor's bill with its loads, what is paid and what is still to pay." },
        ],
      },
    },
    featuresTitle: "Gate to godown, and the government cycle end to end",
    features: [
      { icon: "ph-scroll", title: "Paddy procurement, gate to godown", body: "Purchase orders, a gate pass for every lorry, a weighment that can be claimed only once, and stock that posts only after the QC bench passes the load.", href: "/pages/millingo-paddy-in-rice-out.html#gate" },
      { icon: "ph-scales", title: "Quality grading with butta deductions", body: "Recovery, moisture and dust read at the bench; a shortfall takes value off the bill — 1% of the load per point — without touching the weight.", href: "/pages/millingo-paddy-in-rice-out.html#qc" },
      { icon: "ph-chart-line-up", title: "Milling yield & by-products", body: "Every batch tracks recovery against what was promised; bran, husk, broken rice and the rest become stock, valued at what they will sell for and taken off the rice’s cost.", href: "/pages/millingo-paddy-in-rice-out.html#milling" },
      { icon: "ph-package", title: "Gunny-bag (bardana) accounting", body: "Two pools that never mix — the mill’s own bags and the corporation’s — drawn by packing, issued to camps and received back, jute and PP kept apart." },
      { icon: "ph-buildings", title: "Government levy & CMR", body: "Release orders, camp picks, rice offered and delivered to the depot, the shortfall as a debt, and report 7.1 set against the portal.", href: "/pages/millingo-paddy-in-rice-out.html#depot" },
      { icon: "ph-receipt", title: "Market sales & the books", body: "Sale orders, dispatch only against rice the godown holds, tax invoices, and GSTR-1 and GSTR-3B prepared from the books." },
    ],
    tiersTitle: "From a market-only mill to full government CMR",
    tiers: [
      { name: "Starter", for: "Small, seasonal, market-only mills.", featured: false, cta: "Start here", items: ["Paddy purchase & stock", "Milling batches & recovery", "Market sales & accounting"] },
      { name: "Professional", for: "Full operations with financials & QC slabs.", featured: true, cta: "Get a walkthrough", items: ["Everything in Starter", "QC bench & butta deductions", "By-products valued as stock", "Gunny-bag accounting", "GSTR-1 & GSTR-3B from the books"] },
      { name: "Enterprise", for: "Mills doing government custom milling (CMR).", featured: false, cta: "Talk to us", items: ["Everything in Professional", "Government levy & CMR cycle", "Shortfall & report 7.1"] },
    ],
    builtFor: ["Private Rice Mills", "Paddy Processing", "FCI / CMR Mills", "Open-market Rice Sellers", "Agri Processing"],
    resources: {
      title: "Guides, state-wise details & comparisons",
      intro: "In-depth, indexable pages for the questions buyers actually search — each is its own page for search & AI discovery.",
      grid: "1.2fr 1fr 1fr",
      columns: [
        {
          heading: "Rice-mill guides", icon: "ph-file-text", links: [
            { title: "Custom Milled Rice (CMR) explained — the process and the 67% obligation", href: "Guide-CMR.dc.html" },
            { title: "How to calculate rice-mill yield & milling recovery", href: "Guide-YieldRecovery.dc.html" },
            { title: "By-product accounting: bran, husk & broken rice", href: "Guide-ByproductAccounting.dc.html" },
            { title: "GST for rice mills: paddy, rice, bran & milling", href: "Guide-GST.dc.html" },
            { title: "Best rice-mill software: how to choose (buyer's guide)", href: "Guide-BestSoftware.dc.html" },
            { title: "Rice-mill software price: what it costs & why", href: "Guide-Pricing.dc.html" },
            { title: "Rice mill setup cost: plant, building and the paddy money", href: "/pages/rice-mill-setup-cost.html" },
            { title: "Rice mill machines: the full list, prices and what to ask", href: "/pages/rice-mill-machines.html" },
            { title: "Weighbridge software: the slip format and the checks", href: "/pages/weighbridge-software.html" },
            { title: "Why CMR out-turn drops below 67% (moisture & shortfall)", href: "/pages/cmr-out-turn-shortfall-moisture.html" },
            { title: "Broken rice: 10%, not 15%. What the new CMR rule means", href: "/pages/broken-rice-10-percent-cmr-improved-rice.html" },
            { title: "Rice mill accounting software: what a mill's books need", href: "/pages/rice-mill-accounting-software.html" },
            { title: "Gunny for CMR, state by state: who supplies the bags", href: "/pages/gunny-bags-cmr-state-by-state.html" },
          ],
        },
        {
          heading: "By state", icon: "ph-map-pin", links: [
            { title: "West Bengal (e-Paddy & CMR)", href: "State-WestBengal.dc.html" },
            { title: "Uttar Pradesh (procurement & CMR)", href: "State-UttarPradesh.dc.html" },
            { title: "Odisha (OSCSC & CMR)", href: "State-Odisha.dc.html" },
            { title: "Bihar (PACS & CMR)", href: "State-Bihar.dc.html" },
            { title: "Punjab: the 2026-27 milling policy & the 90% rule", href: "/pages/punjab-custom-milling-policy-2026-27.html" },
            { title: "Punjab: release orders and paddy allotment", href: "/pages/punjab-release-order-paddy-allotment.html" },
            { title: "Uttar Pradesh: paddy procurement and CMR 2026-27", href: "/pages/up-paddy-procurement-cmr-2026-27.html" },
          ],
        },
        {
          heading: "Compare", icon: "ph-scales", links: [
            { title: "Millingo vs Dataman Rice Soft (AAHAAR)", href: "Compare-Dataman.dc.html" },
            { title: "Millingo vs Samadhan Rice Mill ERP", href: "Compare-Samadhan.dc.html" },
          ],
        },
      ],
    },
    faqs: [
      { q: "What is a rice mill ERP?", a: "Software built specifically for rice milling — paddy procurement and quality grading, milling production with yield and by-product tracking, packaging, sales, accounting, and government FCI/levy (CMR) compliance — on one system, rather than a generic ERP adapted to fit." },
      { q: "Does Millingo handle government CMR / levy procurement?", a: "Yes. Millingo covers the CMR cycle — release orders, camp picks, rice offered and delivered to the depot, the shortfall, and report 7.1 — with West Bengal’s and Odisha’s rules built in and other states set up at onboarding." },
      { q: "Can Millingo track milling recovery and by-products?", a: "Yes. Each milling batch computes rice recovery against what was promised, and books bran, husk and broken rice as stock valued at what they will sell for." },
      { q: "Does Millingo run the mill's store — spares and consumables?", a: "Yes. Svasamm Materials comes with Millingo for the mill's stores: indents, purchase orders, goods received against the order, the bill matched three ways, issues to a machine at moving-average cost, transfers between godowns and the stock count, all posted to the same books." },
      { q: "How much does Millingo cost?", a: "Millingo costs ₹5,500 a month per mill, plus a one-time configuration charge that we quote after visiting your mill. GST at 18% is extra." },
      { q: "Which tiers does Millingo offer?", a: "Starter (market-only mills), Professional (QC bench and butta, by-products, gunny, GST returns), and Enterprise (government levy and CMR, shortfall and report 7.1)." },
      // 17 Nov 2026, each answer checked against svasamm-platform origin/develop: weighment typed and claimed
      // once (gate/arrival.go ErrAlreadyEntered); nine role templates (modules/millingo/manifest.go); imports
      // (modules/millingo/imports, books/openimport.go); WB and Odisha rules (gate/levy.go, rice_profile.go);
      // cloud, desk screens only (packages/millingo App.tsx). Millingo is English only: never claim Hindi or Bengali.
      { q: "Does Millingo read the weighbridge?", a: "The gate types the weight from the kanta's display, and each weighment can go on one entry only, so the same slip cannot be claimed twice." },
      { q: "Can each person at the mill see only their own part?", a: "Yes. Millingo comes with nine ready roles: owner, mill manager, gate and weighbridge, quality, production floor, store and gunny, sales and dispatch, CMR and levy, and accounts. Each one sees or edits only its own area." },
      { q: "Can I bring my parties and opening balances across from Excel or Tally?", a: "Yes. Farmers, arhtiyas, traders, customers, varieties, warehouses and lorries import from an Excel or CSV sheet, and the opening trial balance imports from an Excel or CSV export, including one taken from Tally." },
      { q: "Which states' CMR rules are built in?", a: "West Bengal's and Odisha's are built in. A mill in another state has its own state's rules set up during onboarding, from that state's current notification." },
      { q: "Is Millingo on the cloud?", a: "Yes. It runs in the cloud and opens in a browser on the mill's computers, so there is no server to keep at the mill. It needs an internet connection." },
    ],
    cta: { title: "Free CMR season review for your mill", body: "Send one season’s paddy received and rice delivered — we’ll show you where your out-turn and deliveries stand against the state’s figures, and how Millingo keeps that current. Free, no obligation.", primary: "Ask for the free review" },
    seo: {
      metaTitle: "Millingo: Rice Mill Software & ERP for Paddy, Milling and CMR",
      metaDescription: "Millingo is rice mill software for Indian mills: paddy gate and QC with butta, recovery per batch, by-products, gunny bags, the CMR cycle and GST on one system.",
      canonical: "https://svasamm.com/pages/millingo.html",
      ogType: "website",
      ogTitle: "Millingo: rice mill software | Svasamm",
      ogDescription: "ERP built specifically for rice mills — procurement, milling yield, by-products and CMR compliance.",
    },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: "Millingo - Rice Mill ERP", serviceType: "Rice Mill ERP Software", description: "An ERP built specifically for rice mills: paddy procurement and quality grading, milling production with yield and by-product tracking, gunny-bag accounting, market sales, and government FCI/state levy (CMR) procurement and compliance.", provider: { "@type": "Organization", name: "Svasamm", url: "https://svasamm.com" }, areaServed: "IN" },
      { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Millingo", applicationCategory: "BusinessApplication", operatingSystem: "Web", inLanguage: "en", url: "https://svasamm.com/pages/millingo.html", description: "Millingo is rice mill software and ERP for Indian mills. It runs the paddy gate and QC, milling recovery and by-products, gunny bags, the government CMR cycle and GST on one system, in the cloud, in English.", publisher: { "@type": "Organization", name: "Svasamm Research Pvt Ltd", url: "https://svasamm.com" }, dateModified: "2026-12-25", offers: { "@type": "Offer", url: "https://svasamm.com/pages/rice-mill-software-price.html", price: "5500", priceCurrency: "INR", priceSpecification: { "@type": "UnitPriceSpecification", price: "5500", priceCurrency: "INR", unitText: "month", valueAddedTaxIncluded: false }, description: "₹5,500 a month per mill, plus a one-time configuration charge quoted after a visit. GST at 18% is extra." } },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" }, { "@type": "ListItem", position: 2, name: "Solutions", item: "https://svasamm.com/pages/services.html" }, { "@type": "ListItem", position: 3, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" }] },
    ],
  },
  {
    id: "dms",
    name: "DMS",
    badge: "Distributor Management",
    tagline: "See every distributor, every machine and every sale in one system",
    blurb:
      "DMS is distributor management built for OEMs — makers of machines that sell, install and service through distributors. Each distributor runs its own sales, stock and books inside your system, so you see primary and secondary sales, serial numbers, installations, warranty and commission without waiting for a phone call or a Tally export.",
    ctaPrimary: "Book a walkthrough",
    featuresTitle: "Central control, distributor-level detail",
    features: [
      { icon: "ph-user-focus", title: "A workspace per distributor", body: "Each distributor is its own legal entity in your system, with its GSTIN, users, godowns and credit limit. Its people see only their own orders, stock and books; zone managers see the distributors under them; head office sees all." },
      { icon: "ph-package", title: "Primary and secondary sales", body: "The distributor's purchase order is your sales order — one document seen from both sides. When the distributor sells on, it bills from its own GSTIN, and that sale is in your view the same day." },
      { icon: "ph-barcode", title: "Serial numbers and installed base", body: "Every machine keeps its serial from your dispatch to the distributor's godown to the customer's floor. The installed base shows every machine at every customer: where, since when, and how much warranty is left." },
      { icon: "ph-file-text", title: "Application and Warranty Sheet", body: "The OEM's own document over a delivery: the machine and serial, the customer's application, the consumables that fit it, the engineer and the warranty terms, printed on one page. Installation starts the warranty." },
      { icon: "ph-stack", title: "Stock held, and for how long", body: "Stock on hand at each distributor and each godown, with the days each machine has sat. Amber at 45 days and red at 60 by default, both set to your policy." },
      { icon: "ph-percent", title: "Commission from invoices", body: "Commission slabs by category and amount, worked out from the distributor's invoices — not from a spreadsheet someone fills in at quarter end." },
      { icon: "ph-map-trifold", title: "Territories down to the pincode", body: "Zone, region and territory, with pincodes allocated to each distributor. A sale outside a distributor's pincodes is flagged for you to see, not silently allowed." },
      { icon: "ph-scales", title: "The distributor's books", body: "Invoices, credit notes, collections and outstanding at each distributor, in the same books as yours. GST is worked out on every invoice from the two parties' states." },
    ],
    builtFor: ["Coding & marking", "Packaging machinery", "Electrical & electronics", "Pharma & med-devices", "Automotive aftermarket", "HVAC & equipment", "Agri equipment", "Any OEM selling through distributors"],
    resources: {
      title: "Guides, OEM-industry pages & comparisons",
      intro: "In-depth pages for the channel questions OEMs actually search — each is its own page for search & AI discovery.",
      grid: "1fr 1.4fr 1fr",
      columns: [
        { heading: "OEM channel guide", icon: "ph-file-text", links: [{ title: "Distributor management for OEMs: the full channel lifecycle", href: "Guide-OEMDistributor.dc.html" }] },
        {
          heading: "By OEM industry", icon: "ph-factory", links: [
            { title: "Coding & marking OEMs (inkjet/CIJ, inks & fluids)", href: "DMS-CodingMarking.dc.html" },
            { title: "Packaging & industrial machinery OEMs", href: "DMS-PackagingMachinery.dc.html" },
            { title: "Electrical & electronics equipment OEMs", href: "DMS-Electrical.dc.html" },
            { title: "Pharma & medical device OEMs", href: "DMS-Pharma.dc.html" },
            { title: "Automotive components & aftermarket OEMs", href: "DMS-Automotive.dc.html" },
            { title: "HVAC & industrial equipment OEMs", href: "DMS-HVAC.dc.html" },
            { title: "Agri & farm equipment OEMs", href: "DMS-Agri.dc.html" },
          ],
        },
        {
          heading: "Compare", icon: "ph-scales", links: [
            { title: "Svasamm DMS vs Bizom", href: "Compare-Bizom.dc.html" },
            { title: "Svasamm DMS vs FieldAssist", href: "Compare-FieldAssist.dc.html" },
          ],
        },
      ],
    },
    faqs: [
      { q: "How is DMS different from Bizom, Botree or FieldAssist?", a: "Those tools were built for fast-moving consumer goods: outlets, beats and cartons, with the distributor's own books left in Tally and synced across. DMS is built for OEMs. The unit is a machine with a serial number, an installation and a warranty, and the distributor's sales and books live inside your system, so there is nothing to sync." },
      { q: "Can each distributor log in and see only their data?", a: "Yes. A distributor's people see only their own entity — orders, stock, invoices and collections. A zone or region manager sees every distributor under them, read-only. Your own staff see the whole network." },
      { q: "Does the distributor still need Tally?", a: "No. The distributor raises its invoices, credit notes and collections in DMS, from its own GSTIN, and its books are kept there. That is what lets you see secondary sales the same day instead of at month end." },
      { q: "Can we follow a machine by its serial number?", a: "Yes. The serial is recorded when the machine is received, picked oldest first on dispatch, and followed through every move to the customer's site. The serial tracker shows where any machine is and who has held it." },
      { q: "How is commission worked out?", a: "You set slabs by product category and by amount. DMS works out each distributor's commission from its invoices for the period, so the figure and the invoices behind it are the same thing." },
      { q: "Can we bring our distributors, customers and opening stock from Excel?", a: "Yes. Distributors, users, customers, territories, pincodes, items and opening stock come in from Excel sheets. A bad row is refused with its reason, so you fix the sheet rather than the data afterwards." },
      { q: "What about schemes, claims and field service visits?", a: "Scheme slabs, the distributor's claims against you, and service tickets on an installed machine are set up during onboarding to your channel policy, on the same distributor, serial and warranty records." },
    ],
    cta: { title: "See DMS run your distribution network", body: "Bring one region and a distributor list — we’ll model the territories, a machine's journey and the commission with you.", primary: "Book a walkthrough" },
    changed: "2026-11-19",
    seo: {
      metaTitle: "DMS — Distributor Management System | Svasamm",
      metaDescription: "Run your distributor network on one system: distributor-scoped sales, tiered stock allocation, commissions, incentives, territory control and reconciliation.",
      canonical: "https://svasamm.com/pages/dms.html",
      ogType: "website",
      ogTitle: "DMS — Distributor Management System | Svasamm",
      ogDescription: "One system for your whole distributor network — scoped sales, tiered stock, commissions and territory control.",
    },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: "DMS - Distributor Management System", serviceType: "Distributor Management Software", description: "A distributor management system with distributor-scoped access, tiered stock allocation, order-to-delivery, commission and incentive calculation, and territory control.", provider: { "@type": "Organization", name: "Svasamm", url: "https://svasamm.com" }, areaServed: "IN" },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" }, { "@type": "ListItem", position: 2, name: "Solutions", item: "https://svasamm.com/pages/services.html" }, { "@type": "ListItem", position: 3, name: "DMS", item: "https://svasamm.com/pages/dms.html" }] },
    ],
  },
  {
    id: "erp",
    name: "ERP System",
    badge: "Platform · ERP",
    tagline: "Cloud ERP software in India for small and growing business",
    blurb:
      "Svasamm One's ERP: your books and GST returns, purchase and stores, sales and billing, and payroll on one cloud system. Your team signs in from a browser. One source of truth for your accounts, your godowns and your gate, with Indian GST, TDS and statutory reporting built in.",
    ctaPrimary: "Book a walkthrough",
    featuresTitle: "The whole operation, one source of truth",
    heroScreen: SCREENS.materialsGrn,
    features: [
      { icon: "ph-book-open", title: "Finance & accounting", body: "General ledger, receivables and payables, cost centres, budgets and a month lock once a return is filed. Trial balance, profit and loss, balance sheet and ageing from the same entries." },
      { icon: "ph-warehouse", title: "Stores & godowns", body: "Stock by warehouse at moving-average cost. Issues to a department or a machine, transfers between godowns, and a stock count whose difference posts after approval." },
      { icon: "ph-shopping-cart", title: "Purchase", body: "Indent to purchase order to goods received, with approvals and a budget check. The bill is matched three ways, and each vendor is rated from what they delivered." },
      { icon: "ph-factory", title: "Industry processes", body: "Your industry's own steps built in: a rice mill's paddy-to-rice and CMR, and your plant's recipes and batches set up for you during onboarding." },
      { icon: "ph-receipt", title: "Sales & billing", body: "Invoices with GST on every line, and GSTR-1 and GSTR-3B prepared from the books." },
      { icon: "ph-file-text", title: "GST & TDS", body: "GST returns prepared from the vouchers, and TDS on vendor bills worked out when the bill is booked." },
      { icon: "ph-buildings", title: "Fixed assets", body: "A register of assets with depreciation charged, and the sale or disposal of an asset recorded in the books." },
      { icon: "ph-users-three", title: "People & payroll", body: "Attendance, leave and payroll with PF, ESI, professional tax and TDS on salary, posting to the same books." },
    ],
    builtFor: ["Food and grain mills", "Manufacturing", "Trading & distribution", "Services"],
    resources: {
      title: "Guides & industry pages",
      intro: "In-depth guides for what ERP buyers search: purchase, stock, implementation and your industry.",
      grid: "1fr 1.5fr",
      columns: [
        {
          heading: "ERP & purchase guides", icon: "ph-file-text", links: [
            { title: "ERP implementation for Indian businesses", href: "Guide-ERPImplementation.dc.html" },
            { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
            { title: "Physical verification of stock: process and report format", href: "/pages/physical-stock-verification.html" },
            { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
            { title: "Vendor rating: methods, formula and format", href: "/pages/vendor-rating-method.html" },
            { title: "India-first compliance: PF, ESI, TDS, GST", href: "/pages/india-compliance.html" },
          ],
        },
        {
          heading: "By industry", icon: "ph-buildings", links: [
            { title: "ERP for the food industry", href: "ERP-Food.dc.html" },
            { title: "Flour, dal, oil and poha mill software", href: "/pages/flour-dal-oil-mill-software.html" },
            { title: "ERP for manufacturing", href: "ERP-Manufacturing.dc.html" },
            { title: "ERP for trading & distribution", href: "ERP-Trading.dc.html" },
            { title: "ERP for services & project firms", href: "ERP-Services.dc.html" },
            { title: "Millingo: rice mill software", href: "/pages/millingo.html" },
            { title: "Svasamm People: HRMS software in India", href: "/pages/hrms.html" },
          ],
        },
      ],
    },
    faqs: [
      { q: "What is cloud ERP, and is Svasamm One cloud ERP?", a: "Cloud ERP runs on the vendor's servers, and your team signs in from a browser instead of keeping a server of its own. Svasamm One is hosted by us on servers in India, and every client signs in at app.svasamm.com. A deployment of your own is available on request." },
      { q: "Is Indian GST built in?", a: "Yes. GST-compliant invoicing and GSTR-1, GSTR-3B and HSN summary preparation are part of the system, not a bolt-on. Svasamm prepares the figures from your vouchers; your accountant files on the GST portal." },
      { q: "Is Svasamm One an ERP for small business in India?", a: "Yes. It is made for businesses that have outgrown Tally and spreadsheets but do not want a year-long ERP project: mills, manufacturers, traders and service firms with one to a few plants or godowns. You can take only the modules you need." },
      { q: "Can we take only purchase and stores?", a: "Yes. Svasamm Materials, the purchase and stores part of the ERP, can be taken on its own with the books it posts to: indents, purchase orders with approval and a budget check, goods received against the order, the bill matched three ways with input GST and TDS, issues, godown transfers, the stock count and reorder levels." },
      { q: "How is stock valued?", a: "At moving-average cost, per material and warehouse. The cost of an issue is worked out by the books, never typed, so the stock in the store and the stock in the books are one figure." },
      { q: "Can it run more than one plant or godown?", a: "Yes. Each plant and godown is its own place, with its own stock and staff, in one firm's books." },
      { q: "Does it cover manufacturing?", a: "Purchase, stores, people and the books run from day one. Your recipes, production orders and batch costing are set up for your plant during onboarding: we walk your floor and build your industry's own steps with you, as we did for rice mills." },
      outsideIndiaFaq("/erp-software", "ERP software for any country"),
    ],
    cta: { title: "See the ERP mapped to your books", body: "Bring a chart of accounts and a month of transactions, and we will walk them through the system with you. Pricing is on request.", primary: "Book a walkthrough" },
    seo: {
      metaTitle: "Cloud ERP Software in India for Small Business | Svasamm",
      metaDescription: "Svasamm One is cloud ERP software for Indian small and growing businesses: books, GST returns, purchase, stores, sales and payroll in one system.",
      canonical: "https://svasamm.com/pages/erp.html",
      ogType: "website",
      ogTitle: "Cloud ERP software in India | Svasamm",
      ogDescription: "One connected system for books, GST, purchase, stores and payroll, for Indian small and growing businesses.",
    },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: "ERP System", serviceType: "Enterprise Resource Planning Software", description: "Cloud ERP for finance, purchase and stores, sales and payroll, with Indian GST and statutory returns.", provider: { "@type": "Organization", name: "Svasamm", url: "https://svasamm.com" }, areaServed: "IN" },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" }, { "@type": "ListItem", position: 2, name: "Solutions", item: "https://svasamm.com/pages/services.html" }, { "@type": "ListItem", position: 3, name: "ERP System", item: "https://svasamm.com/pages/erp.html" }] },
    ],
  },
  {
    id: "hrms",
    name: "Svasamm People",
    badge: "Platform · HR & payroll",
    tagline: "HRMS software in India: HR, payroll and attendance",
    blurb:
      "Svasamm People is HR and payroll software for Indian firms. It keeps your staff register, shifts and attendance, leave and holidays, and runs payroll with Indian statutory deductions from the first month: PF, ESI, professional tax by state, TDS with Form 16 and 24Q. Staff punch in and ask for leave on the Svasamm One app; HR works on the web.",
    ctaPrimary: "Book a walkthrough",
    featuresTitle: "Everything about your staff, from joining to the payslip",
    features: [
      { icon: "ph-user-plus", title: "Staff register", body: "Every employee, their joining date, salary and bank details (IFSC checked), added one by one or imported from a spreadsheet." },
      { icon: "ph-clock", title: "Shifts & attendance", body: "Shift timings and rosters; punches from a biometric machine, or from a phone inside the office. Overtime is worked out from the punches." },
      { icon: "ph-calendar-check", title: "Leave & holidays", body: "Leave policies and balances; a supervisor decides each request. National holidays are already set; add your festivals at setup." },
      { icon: "ph-money", title: "Payroll software for India", body: "A monthly run with PF and its ECR file, ESI and professional tax, with each state's due dates, plus statutory bonus and gratuity." },
      { icon: "ph-map-pin", title: "Professional tax by state", body: "All 36 states and union territories, each with its own slabs and dates, so staff in two states follow two sets of rules." },
      { icon: "ph-file-text", title: "TDS, Form 16 & 24Q", body: "Tax deducted from salary through the year under both regimes, with Form 16 for each employee and the 24Q return." },
      { icon: "ph-door-open", title: "Final settlement", body: "When somebody leaves, the full and final settlement is worked out from the same records and paid once." },
      { icon: "ph-device-mobile", title: "On the phone", body: "On the Svasamm One app staff punch in, ask for leave and see their payslips; nobody needs a desk." },
    ],
    builtFor: ["Small & mid-sized firms", "Factories & rice mills", "CA & professional firms", "Hospitals & clinics", "Shops & services"],
    resources: {
      title: "Guides & industry pages",
      intro: "In-depth guides for what HR and payroll buyers search: the statutory rules, the state dates and your kind of workplace.",
      grid: "1fr 1.5fr",
      columns: [
        {
          heading: "HR & statutory guides", icon: "ph-file-text", links: [
            { title: "Payroll & statutory compliance in India", href: "Guide-PayrollCompliance.dc.html" },
            { title: "Professional tax due dates by state, 2026-27", href: "/pages/professional-tax-due-dates-by-state-2026-27.html" },
            { title: "India-first compliance: PF, ESI, TDS, GST", href: "/pages/india-compliance.html" },
          ],
        },
        {
          heading: "By industry", icon: "ph-buildings", links: [
            { title: "Payroll & attendance for factories", href: "HRMS-Manufacturing.dc.html" },
            { title: "HR & payroll for multi-location retail", href: "HRMS-Retail.dc.html" },
            { title: "HR & payroll for hospitals & clinics", href: "HRMS-Healthcare.dc.html" },
            { title: "Cloud ERP software in India", href: "/pages/erp.html" },
          ],
        },
      ],
    },
    faqs: [
      { q: "What is HRMS software, and what does Svasamm People cover?", a: "HRMS (human resource management system) software keeps everything about the people who work for you in one place. Svasamm People covers the staff register and pay history, attendance from a punch machine or a phone, shifts and overtime, leave, payroll with PF, ESI, professional tax and TDS, Form 16 and 24Q, statutory bonus, gratuity, and the full and final settlement when somebody leaves." },
      { q: "Does payroll handle Indian statutory compliance?", a: "Yes. PF (with the ECR file), ESI, professional tax and TDS are computed in the payroll run, with Form 16 and 24Q, statutory bonus and gratuity. Rates are kept as dated records, so a rate that changes applies from its own date. Check rates with your CA before your first filing." },
      { q: "Which states' professional tax does it cover?", a: "All 36 states and union territories, each with its own slabs and due dates. An employee in another state is taxed by that state's rules." },
      { q: "Does it produce Form 16 and Form 24Q?", a: "Yes. It prepares Form 24Q every quarter and Form 16 Part B for each employee. Part A comes from TRACES. Svasamm prepares the figures and the record; filing stays with the person responsible for it." },
      { q: "Does attendance connect to payroll?", a: "Yes. Punches from your biometric machine, a phone inside the office or a supervisor's entry are judged against the shift. The days a person was present, on leave or absent, and their overtime, make the month that payroll pays. Staff see their payslips on the Svasamm One app." },
      { q: "How does a firm start, and what does it cost?", a: "We import your staff register and salary structures from a spreadsheet, set your shifts, leave policy and each state's professional tax, and run one month's payroll beside your current sheet. When the figures agree line by line, the next month runs on Svasamm People alone. Pricing is on request: send us your headcount and your states." },
      { q: "Does it work with T4Suite?", a: "Yes. Svasamm People sits beside T4Suite on one Svasamm One login, so a CA firm runs its practice and its own staff with one sign-in." },
      outsideIndiaFaq("/hrms-software", "HRMS software for any country"),
    ],
    cta: { title: "Free payroll check for one month", body: "Send one month’s salary sheet — we’ll run it through Svasamm People and show you the PF, ESI, professional tax and TDS it works out, line by line. Free, no obligation.", primary: "Ask for the free check" },
    seo: {
      metaTitle: "HRMS Software in India: HR, Payroll & Attendance | Svasamm People",
      metaDescription: "HRMS software for Indian firms: staff register, attendance from a machine or phone, leave, and payroll with PF, ESI, professional tax, TDS and Form 16.",
      canonical: "https://svasamm.com/pages/hrms.html",
      ogType: "website",
      ogTitle: "Svasamm People: HRMS software for Indian firms",
      ogDescription: "Staff, attendance, leave and payroll with Indian statutory deductions, on the web and on the Svasamm One app.",
    },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: "Svasamm People", serviceType: "Human Resource Management Software", description: "HR and payroll for Indian firms: staff register, shifts and attendance on the phone, leave and holidays, and payroll with PF, ESI, professional tax, TDS, Form 16 and 24Q.", provider: { "@type": "Organization", name: "Svasamm", url: "https://svasamm.com" }, areaServed: "IN" },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" }, { "@type": "ListItem", position: 2, name: "Solutions", item: "https://svasamm.com/pages/services.html" }, { "@type": "ListItem", position: 3, name: "Svasamm People", item: "https://svasamm.com/pages/hrms.html" }] },
    ],
  },
  {
    id: "crm",
    name: "CRM Platform",
    badge: "Platform · CRM",
    tagline: "CRM software in India for small business",
    blurb:
      "A simple CRM for small businesses in India. Keep every lead, contact and company in one place, move deals through a pipeline you define, never miss a follow-up, and see everything that has happened with a customer.",
    ctaPrimary: "Book a walkthrough",
    featuresTitle: "From the first enquiry to the signed deal",
    heroScreen: SCREENS.crmPipeline,
    features: [
      { icon: "ph-funnel", title: "Leads", body: "Every enquiry is a lead with a source, an owner and a status. Nothing sits in someone's inbox or notebook." },
      { icon: "ph-user-circle", title: "Contacts and companies", body: "People are linked to the company they work for, so you see every person you deal with at one customer." },
      { icon: "ph-chart-bar", title: "Deals and a pipeline", body: "Each deal has a value, a stage and an owner. Move it across the pipeline stages you define." },
      { icon: "ph-timer", title: "Follow-ups and reminders", body: "Set the next step on a lead or deal with a date. The person responsible is reminded, and overdue follow-ups are easy to find." },
      { icon: "ph-scroll", title: "Activity history", body: "Every call, meeting, note and change is on the record, in order. Anyone on the team can pick up where a colleague left off." },
    ],
    builtFor: ["Small sales teams", "Distributors and traders", "Service and consulting firms", "Manufacturers selling to businesses"],
    resources: {
      title: "Guides & industry pages",
      intro: "In-depth guides for what CRM buyers search: pipelines, follow-ups and your kind of sale.",
      grid: "1fr 1.5fr",
      columns: [
        { heading: "CRM guide", icon: "ph-file-text", links: [{ title: "Building a sales pipeline that closes", href: "Guide-CRMSalesPipeline.dc.html" }] },
        {
          heading: "By industry", icon: "ph-buildings", links: [
            { title: "CRM for B2B sales teams", href: "CRM-B2B.dc.html" },
            { title: "CRM for services firms", href: "CRM-Services.dc.html" },
            { title: "CRM for distribution businesses", href: "CRM-Distribution.dc.html" },
          ],
        },
      ],
    },
    faqs: [
      { q: "What is CRM software?", a: "CRM (customer relationship management) software keeps your leads, contacts, companies and deals in one place, with the next step and the full history of each, so your team sells from one shared record." },
      { q: "What does the Svasamm CRM include?", a: "Leads, contacts and companies, deals in a pipeline you define, follow-ups with reminders, and an activity history for each record." },
      { q: "Is it a CRM for small business in India?", a: "Yes. It is for a team of two to fifty people who sell to other businesses and want order without a heavy tool: distributors and traders, service and consulting firms, manufacturers selling to businesses. It does what a small team uses every day and leaves out the rest." },
      { q: "Can I customise the pipeline?", a: "Yes. You name the stages and their order, and we set them up with you in your own words." },
      { q: "How do follow-ups work?", a: "Each lead and deal carries a dated next step. The person responsible is reminded, and overdue follow-ups are easy to find, so the first job each morning is the list that is due." },
      { q: "Can I bring in my existing contacts?", a: "Yes. We help you bring your contacts and open leads in from a spreadsheet when we set you up." },
      { q: "How much does it cost?", a: "Pricing is on request. Tell us your team size and we send a quotation." },
      outsideIndiaFaq("/crm-software", "CRM software for any country"),
    ],
    cta: { title: "See the CRM shaped to your pipeline", body: "Bring your current stages and a sample of leads, and we will model your pipeline with you.", primary: "Book a walkthrough" },
    seo: {
      metaTitle: "CRM Software India: Leads, Deals and Follow-ups | Svasamm",
      metaDescription: "Simple CRM software for small businesses in India: leads, contacts and companies, deals in a pipeline, follow-up reminders and activity history.",
      canonical: "https://svasamm.com/pages/crm.html",
      ogType: "website",
      ogTitle: "CRM software in India | Svasamm",
      ogDescription: "Leads, contacts, deals and follow-ups in one place, for small businesses in India.",
    },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: "CRM Platform", serviceType: "Customer Relationship Management Software", description: "A CRM for small businesses with leads, contacts and companies, deals and a pipeline, follow-ups and activity history.", provider: { "@type": "Organization", name: "Svasamm", url: "https://svasamm.com" }, areaServed: "IN" },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" }, { "@type": "ListItem", position: 2, name: "Solutions", item: "https://svasamm.com/pages/services.html" }, { "@type": "ListItem", position: 3, name: "CRM Platform", item: "https://svasamm.com/pages/crm.html" }] },
    ],
  },
  {
    id: "service-desk",
    name: "Service Desk",
    badge: "Platform · Helpdesk",
    tagline: "Helpdesk software in India: ticketing with SLA timers",
    blurb:
      "Ticketing software for support teams in India. Every customer request becomes a ticket with an owner and a clock. Customers write by email or use a portal, and you see who is late before they complain.",
    ctaPrimary: "Book a walkthrough",
    featuresTitle: "From a customer's request to a closed ticket",
    heroScreen: SCREENS.helpdeskTicketSla,
    features: [
      { icon: "ph-envelope-simple", title: "Tickets by email or portal", body: "A customer writes to your support address or uses the portal, and a ticket is created. Replies stay on the same ticket." },
      { icon: "ph-user-focus", title: "Assignment", body: "Each ticket has one owner, and you can reassign it to a colleague. Nobody has to guess who is dealing with a request." },
      { icon: "ph-timer", title: "SLA timers", body: "Set the time to first reply and the time to resolve. A running timer on every ticket shows what is due and what is late." },
      { icon: "ph-user-circle", title: "Customer portal", body: "Customers sign in to raise a ticket, follow its progress and see their earlier requests." },
      { icon: "ph-scroll", title: "Ticket history", body: "Every reply, note, assignment and status change is recorded in order, so anyone can pick up a ticket." },
    ],
    builtFor: ["Small support teams", "IT and software service firms", "Manufacturers and distributors with after-sales support", "Internal IT and facilities desks"],
    resources: {
      title: "Guides & industry pages",
      intro: "In-depth guides for what helpdesk buyers search: tickets, SLAs and your kind of support team.",
      grid: "1fr 1.5fr",
      columns: [
        { heading: "Helpdesk guide", icon: "ph-file-text", links: [{ title: "Tickets, SLAs and how a service desk runs", href: "Guide-ITSM.dc.html" }] },
        {
          heading: "By team", icon: "ph-buildings", links: [
            { title: "Service Desk for internal IT teams", href: "SD-InternalIT.dc.html" },
            { title: "Service Desk for customer support teams", href: "SD-CustomerSupport.dc.html" },
          ],
        },
      ],
    },
    faqs: [
      { q: "What is helpdesk software?", a: "Helpdesk software turns each customer request into a ticket with an owner, a status and a due time, so requests are answered in order and nothing is lost in a shared inbox." },
      { q: "What does the Svasamm helpdesk include?", a: "Tickets by email or portal, assignment, SLA timers, a customer portal and the full history of each ticket." },
      { q: "How do SLA timers work?", a: "You set a time for the first reply and a time to resolve. Each ticket shows a running timer, so agents and managers see what is due and what is late." },
      { q: "Is there a customer portal?", a: "Yes. Customers sign in to the portal to raise a ticket, follow its progress and see their earlier requests." },
      { q: "Can it use our support email address?", a: "Yes. Requests that arrive at your support address become tickets, and replies stay on the same ticket." },
      { q: "Is it a ticketing system for a small team in India?", a: "Yes. It suits a support team of two to fifty people: an IT or software services firm, a manufacturer or distributor with an after-sales team, or an internal IT or facilities desk. It does the core of a helpdesk well and leaves out what a small team rarely uses." },
      { q: "How much does it cost?", a: "Pricing is on request. Tell us your team size and we send a quotation." },
      outsideIndiaFaq("/helpdesk-software", "helpdesk software for any country"),
    ],
    cta: { title: "See the helpdesk with your own SLA", body: "Bring your ticket categories and your target reply times, and we will set up a working queue with you.", primary: "Book a walkthrough" },
    seo: {
      metaTitle: "Helpdesk Software India: Ticketing and SLA Timers | Svasamm",
      metaDescription: "Helpdesk and ticketing software for Indian businesses: tickets by email or portal, assignment, SLA timers, a customer portal and full ticket history.",
      canonical: "https://svasamm.com/pages/service-desk.html",
      ogType: "website",
      ogTitle: "Helpdesk software in India | Svasamm",
      ogDescription: "Tickets by email or portal, SLA timers and a customer portal, for support teams in India.",
    },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Service", name: "Service Desk", serviceType: "Helpdesk and Ticketing Software", description: "A helpdesk with tickets by email or portal, assignment, SLA timers, a customer portal and ticket history.", provider: { "@type": "Organization", name: "Svasamm", url: "https://svasamm.com" }, areaServed: "IN" },
      { "@type": "BreadcrumbList", "@context": "https://schema.org", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" }, { "@type": "ListItem", position: 2, name: "Solutions", item: "https://svasamm.com/pages/services.html" }, { "@type": "ListItem", position: 3, name: "Service Desk", item: "https://svasamm.com/pages/service-desk.html" }] },
    ],
  },
  DIGITAL_PRODUCT,
  DIGITAL_SCHOOLS_PRODUCT,
];

// The long-form guides (lib/product-guides.ts), and the date each page last changed by itself.
for (const p of PRODUCTS) {
  const g = PRODUCT_GUIDES[p.id];
  if (g) {
    p.guide = { title: g.title, sections: g.sections };
    if (!p.changed || (g.changed && g.changed > p.changed)) p.changed = g.changed; // the later of the two (svasamm#122)
  }
}

// Append a FAQPage (built from each product's visible FAQs) to every product's JSON-LD.
for (const p of PRODUCTS) p.jsonLd = [...p.jsonLd, faqPageLd(p.faqs)];

// Route slug (the `.html` file key) → product. Slugs match lib/routes.ts canonicals.
export const PRODUCT_BY_SLUG: Record<string, Product> = {
  "millingo.html": PRODUCTS[0],
  "dms.html": PRODUCTS[1],
  "erp.html": PRODUCTS[2],
  "hrms.html": PRODUCTS[3],
  "crm.html": PRODUCTS[4],
  "service-desk.html": PRODUCTS[5],
  "digital-healthcare.html": PRODUCTS[6],
  "digital-schools.html": PRODUCTS[7],
};
