import type { NavIconName } from "@/components/IconClient";
import type { Machine } from "./plant";
import { screenUrl } from "@/lib/screen-currency";
export const SITE_URL = "https://svasamm.com";

// GA4 Measurement ID. Enabled in prod; the Analytics component suppresses it on UAT/localhost.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-EPFCF5F117";
// Plausible — cookieless analytics on the shared self-hosted instance (analytics.lucoze.com,
// same box as lucoze). data-domain MUST exactly match the site registered in the Plausible
// dashboard, and any custom event must be added there as a Goal to appear (pageviews are automatic).
export const PLAUSIBLE_DOMAIN =
  process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "svasamm.com";
export const PLAUSIBLE_SRC =
  process.env.NEXT_PUBLIC_PLAUSIBLE_SRC ??
  "https://analytics.lucoze.com/js/script.js";

// One source for who we are. The REGISTERED address is the one on the GST certificate,
// word for word, because the payment provider (Cashfree) checks the site against it. The
// SHORT form is the standard settled on 14 Sep 2026 for letterheads and footers; the older
// "Nabagram, Konnagar" postal form is retired. (Konnagar as a LOCALITY in prose is still true.)
export const BUSINESS = {
  legalName: "Svasamm Research Pvt Ltd",
  name: "Svasamm",
  founder: "Mithun K. Singh",
  addressLine: "Grand City, Nabagram Colony, Hooghly, West Bengal 712246, India",
  addressShort: ["Grand City, Nabagram Colony", "Hooghly, West Bengal 712246"],
  registeredAddress:
    "Flat b06-09-05, Grand City, Grand One, Tower 6, Vivekananda Road, Daspara, Nabagram Colony, Hooghly, West Bengal 712246, India",
  streetAddress: "Flat b06-09-05, Grand City, Grand One, Tower 6, Vivekananda Road, Daspara, Nabagram Colony",
  address: {
    locality: "Hooghly",
    region: "West Bengal",
    postalCode: "712246",
    country: "IN",
  },
  gstin: "19ABNCS3363D2Z3",
  cin: "U62099WB2024PTC270218",
  email: "query@svasamm.com",
  // ⚠️ Mithun is creating this mailbox (1 Oct 2026). Nothing that names it goes live until
  // he confirms it receives mail — a refund request sent to a dead address is the complaint
  // the payment provider hears about.
  billingEmail: "billing@svasamm.com",
  grievanceOfficer: "Mithun K. Singh",
  phone: "+91 90077 93575",
} as const;

export type NavProduct = {
  id: string;
  name: string;
  desc: string;
  category: "vertical" | "platform" | "service";
  href: string; // internal /pages/*.html or external URL
  icon: NavIconName; // phosphor name the client icon map draws, e.g. "ph-grains"
  external?: boolean;
  tour?: string; // the guided tour (a lib/journeys.ts page), linked under the product in the menu
};

// The page that walks one lorry of paddy from the gate to the depot, one click from the Millingo page, its
// guides and the Products menu (Mithun, 25 Dec 2026, svasamm#137: it took several clicks).
export const MILLINGO_TOUR = "/pages/millingo-paddy-in-rice-out.html";

// Single source for the product registry — drives the header mega-menu, footer,
// home/solutions filter, and the sitemap.
export const PRODUCTS: NavProduct[] = [
  {
    id: "millingo",
    name: "Millingo",
    desc: "Rice-mill ERP",
    category: "vertical",
    href: "/pages/millingo.html",
    icon: "ph-grains",
    tour: MILLINGO_TOUR,
  },
  {
    id: "lucoze",
    name: "Lucoze",
    desc: "Healthcare HIMS",
    category: "vertical",
    href: "https://lucoze.com",
    external: true,
    icon: "ph-heartbeat",
  },
  {
    id: "t4suite",
    name: "T4Suite",
    desc: "Practice management for CA firms",
    category: "vertical",
    href: "https://t4suite.com",
    external: true,
    icon: "ph-calendar-check",
  },
  {
    id: "dms",
    name: "DMS",
    desc: "Distributor management for OEMs",
    category: "vertical",
    href: "/pages/dms.html",
    icon: "ph-truck",
  },
  {
    id: "erp",
    name: "ERP System",
    desc: "Enterprise resource planning",
    category: "platform",
    href: "/pages/erp.html",
    icon: "ph-stack",
  },
  {
    id: "hrms",
    name: "Svasamm People",
    desc: "HR & payroll",
    category: "platform",
    href: "/pages/hrms.html",
    icon: "ph-users-three",
  },
  {
    id: "crm",
    name: "CRM Platform",
    desc: "Leads, calls, quotations",
    category: "platform",
    href: "/pages/crm.html",
    icon: "ph-handshake",
  },
  {
    id: "service-desk",
    name: "After-sales service",
    desc: "For machine makers",
    category: "platform",
    href: "/pages/service-desk.html",
    icon: "ph-headset",
  },
  {
    id: "digital-healthcare",
    name: "Svasamm Digital for Healthcare",
    desc: "Ongoing growth for healthcare",
    category: "service",
    href: "/pages/digital-healthcare.html",
    icon: "ph-megaphone",
  },
  {
    id: "digital-schools",
    name: "Svasamm Digital for Schools",
    desc: "Ongoing growth for schools",
    category: "service",
    href: "/pages/digital-schools.html",
    icon: "ph-graduation-cap",
  },
];

// Every product screen the site shows — each rendered from that product's LATEST design
// canvas (Millingo https://claude.ai/artifact/1seLhA8GQtNnUga7t7FfTz, Finance
// …/DuL2SAuriFDrGn8HF66smP, People …/8YzFZYmdsCPPSMUs2wXeMd, T4Suite …/QUNATp1bRgSWvbM2b4jpxV;
// Lucoze …/UPqLeNpbSZA1RTRLsDQ9at, Materials …/GtdFXAw3YhjmCniJAaWejf). Every screen re-rendered
// 24 Nov 2026 from the canvases' versions of that day (People now blue, 58 people; Lucoze's bed board
// from its Svasamm One canvas; Materials new, for the four purchase guides). People's filing screen dropped: its canvas shows the
// "payroll not run yet" state. Millingo, Finance and T4Suite were first re-rendered 11 Nov 2026 to the
// Svasamm One look: every product app in Svasamm blue, product logos in their own colours.
// never a screenshot of an older build. One screen per page where it can be: a page about
// gate weighing shows the gate, not the same dashboard as every other page.
// `src` is always the USD render (the one crawlers and the first paint see). `currencies` lists the
// other renders that EXIST on disk, by lower-case code, as `<name>-<cur>.webp` beside it
// (people-payroll.webp, people-payroll-aed.webp, ...). Declare a code only once its file is in
// public/screens/; components/ScreenImage.tsx swaps to the visitor's currency only for those.
// `phone` is a second picture shown at 640px and narrower: a whole screen cannot be read at 320px.
export type Screen = { src: string; caption: string; currencies?: string[]; phone?: string };
const S = (file: string, caption: string, currencies?: string[]): Screen => ({
  src: screenUrl(file), // ?v=<content hash>: a re-render gets a new URL (2 Dec 2026)
  caption,
  ...(currencies && { currencies }),
});
const C = (file: string, caption: string): Screen => ({ ...S(file, caption), phone: screenUrl(`${file}-phone`) });
const MONEY = ["aed", "sar", "sgd", "gbp", "inr"];
const I = (file: string, caption: string, currencies?: string[]): Screen => ({ ...S(`ind-${file}`, caption, currencies), phone: screenUrl(`ind-${file}-phone`) });
export const SCREENS = {
  millingoToday: S("millingo-today", "Millingo · the owner's morning"),
  millingoCmr: S("millingo-cmr", "Millingo · CMR owed to the government"),
  millingoGate: { ...S("millingo-gate", "Millingo · lorries at the gate"), phone: screenUrl("millingo-gate-phone") },
  // ⛔ Photographs of the running app, v0.18.0 (Mithun, 31 Dec 2026, svasamm#162): scripts/app-screens.py. In rupees, so for
  // India's pages only; the pages for other countries keep the drawn screens in their own currency until the app has one (#4034).
  millingoBatch: S("millingo-batch", "Millingo · one batch: what went in, and what came out"),
  erpOrders: S("erp-orders", "Svasamm Purchase · purchase orders"),
  erpReceipts: S("erp-receipts", "Svasamm Purchase · goods received, matched to the order and the bill"),
  erpInventory: S("erp-inventory", "Svasamm Inventory · what is in stock, warehouse by warehouse"),
  erpReorder: S("erp-reorder", "Svasamm Purchase · what is running low"),
  erpAgeing: S("erp-ageing", "Svasamm Finance · who owes you, and for how long"),
  erpFinance: S("erp-finance", "Svasamm Finance · cash, dues and what waits for you"),
  millingoReports: S("millingo-reports", "Millingo’s books in Svasamm Finance · the trial balance"),
  // Cuts (26 Dec 2026, scripts/cut-screens.py): a few rows for the desk, and for a phone only the columns that matter.
  // From the Millingo canvas of 13 Dec 2026. Photographs of the running app replace them once v0.17.0 is in production.
  millingoCutLoad: C("millingo-cut-load", "Millingo · paddy entry: each load's milling weight, butta and net weight"),
  millingoCutBatch: C("millingo-cut-batch", "Millingo · one batch: rice, brokens, bran, husk and wastage, expected against weighed"),
  millingoCutCmr: C("millingo-cut-cmr", "Millingo · CMR rice still owed to the government"),
  millingoCutBills: C("millingo-cut-bills", "Millingo · purchase bills, paid and to pay"),
  millingoPhone: S("millingo-phone", "Millingo on the owner's phone"),
  peopleMonthEnd: S("people-monthend", "Svasamm People · month end"),
  peoplePayroll: S("people-payroll", "Svasamm People · payroll"),
  peopleAttendance: S("people-attendance", "Svasamm People · attendance for the month"),
  peoplePhoneToday: S("people-phone-today", "Svasamm People on a worker's phone"),
  peoplePhoneAttendance: S("people-phone-attendance", "Svasamm People · attendance on a phone"),
  t4suiteDashboard: S("t4suite-dashboard", "T4Suite · the dashboard"),
  lucozeBeds: S("lucoze-beds", "Lucoze · the bed board"),
  // Each trade's own goods (Mithun, 31 Dec 2026, svasamm#154): scripts/industry-screens.mjs, from the design boards. Sample data, made-up names.
  factoryAgeing: I("factory-ageing", "Svasamm One ERP · who owes a factory, by age", MONEY),
  factoryCount: I("factory-count", "Svasamm One ERP · stock counts, store by store"),
  foodReceipts: I("food-receipts", "Svasamm One ERP · ingredients received and checked at a food maker", MONEY),
  clientsAgeing: I("clients-ageing", "Svasamm One ERP · which client owes, and for how long", MONEY),
  // 2 Dec 2026: rendered from the product canvases (Svasamm One CRM and Helpdesk, Mileos, Materials, People, Finance).
  // The ones with money carry six renders; the demo amounts in the other five are scaled at round rates, not market rates.
  mileosTrip: S("mileos-trip", "Mileos · a trip", ["aed", "sar", "sgd", "gbp", "inr"]),
  peoplePayrollRun: S("people-payroll-run", "Svasamm One HRMS · the monthly payroll run", ["aed", "sar", "sgd", "gbp", "inr"]),
  peopleShifts: S("people-shifts", "Svasamm One HRMS · who works which shift"),
} satisfies Record<string, Screen>;

// The products that run on Svasamm One, each in the colour decided for it in the Svasamm
// One kit (svasamm-platform packages/ui tokens). Membership in this map IS "on Svasamm One";
// everything else in PRODUCTS is "also built for clients". `on` is the icon colour on the
// fill — Millingo's yellow takes dark ink, never white. `card` is the screen on the home
// page's card, `page` and `phone` the product page's — deliberately different screens.
export const ONE: Record<
  string,
  { fill: string; ink: string; wash: string; on: string; card: Screen; page?: Screen; phone?: Screen }
> = {
  millingo: { fill: "#D9A215", ink: "#6E5309", wash: "#FDF7E8", on: "#3A2C05", card: SCREENS.millingoCmr, page: SCREENS.millingoGate },
  lucoze: { fill: "#C15F3C", ink: "#8A3F23", wash: "#FDF3EE", on: "#fff", card: SCREENS.lucozeBeds },
  t4suite: { fill: "#1D4ED8", ink: "#1E3A8A", wash: "#DBEAFE", on: "#fff", card: SCREENS.t4suiteDashboard },
  hrms: { fill: "#15803D", ink: "#14532D", wash: "#DCFCE7", on: "#fff", card: SCREENS.peoplePayroll, page: SCREENS.peopleMonthEnd, phone: SCREENS.peoplePhoneAttendance },
};

// A guide ends on the screen that does what the guide is about. A guide not listed falls
// back to its product's page screen.
export const GUIDE_SCREEN: Record<string, Screen> = {
  "erp-for-food-industry": SCREENS.foodReceipts,
  "custom-milled-rice-cmr-process": SCREENS.millingoCmr,
  "cmr-out-turn-shortfall-moisture": SCREENS.millingoCmr,
  "punjab-custom-milling-policy-2026-27": SCREENS.millingoCmr,
  "punjab-release-order-paddy-allotment": SCREENS.millingoGate,
  "up-paddy-procurement-cmr-2026-27": SCREENS.millingoCmr,
  "rice-mill-software-west-bengal": SCREENS.millingoGate,
  "rice-mill-software-uttar-pradesh": SCREENS.millingoGate,
  "rice-mill-software-bihar": SCREENS.millingoGate,
  "rice-mill-software-odisha": SCREENS.millingoGate,
  "rice-mill-yield-recovery": SCREENS.millingoBatch,
  "rice-mill-byproduct-accounting": SCREENS.millingoBatch,
  "gst-for-rice-mills": SCREENS.millingoReports,
  "best-rice-mill-software": SCREENS.millingoToday,
  "rice-mill-software-price": SCREENS.millingoToday,
  "millingo-vs-dataman": SCREENS.millingoToday,
  "millingo-vs-samadhan": SCREENS.millingoToday,
  "hrms-for-manufacturing": SCREENS.peopleAttendance,
  "hrms-for-hospitals-clinics": SCREENS.peopleAttendance,
  "hrms-for-retail": SCREENS.peoplePayroll,
  "three-way-match-po-grn-bill": SCREENS.erpReceipts,
  "physical-stock-verification": SCREENS.factoryCount,
  "reorder-level-formula": SCREENS.erpReorder,
  "vendor-rating-method": SCREENS.erpOrders,
  "payroll-statutory-compliance-india": SCREENS.peoplePayroll,
};


// Industry first: a mill owner looks for "rice mills" before they know the word Millingo.
// Every href is a page that already exists. `product` keys the colour in ONE.
// `nav: false` keeps an industry out of the header menu (it stays in the footer).
// A new industry page is ONE line here: header menu and footer both read this list.
/** The three columns of the Industries menu. `art` = the one machine drawn beside the name (public/art/one, scripts/iso-art.mjs). */
export const INDUSTRY_GROUPS = { make: "Make", move: "Build and move", serve: "Sell and serve" } as const;
export const INDUSTRIES: { name: string; icon: NavIconName; to: string; href: string; product?: string; external?: boolean; nav?: false; group?: keyof typeof INDUSTRY_GROUPS; art?: Machine }[] = [
  // The nine hubs (D8, D11): the header menu shows these and nothing else.
  { name: "Manufacturing", group: "make", art: "lathe", icon: "ph-factory", to: "Manufacturing ERP software", href: "/manufacturing-erp-software" },
  { name: "FMCG & food processing", group: "make", art: "oven", icon: "ph-bowl-food", to: "Food manufacturing software and FMCG", href: "/food-manufacturing-software" },
  { name: "Steel & metals", group: "make", art: "furnace", icon: "ph-stack", to: "ERP for the steel industry", href: "/steel-industry-erp-software" },
  { name: "Distribution & trading", group: "move", art: "racks", icon: "ph-package", to: "Distribution management software", href: "/distribution-management-software" },
  { name: "Construction & infrastructure", group: "move", art: "digger", icon: "ph-hard-hat", to: "Construction ERP software", href: "/construction-erp-software" },
  { name: "Logistics & transport", group: "move", art: "truckR", icon: "ph-truck", to: "Transport management software", href: "/transport-management-software" },
  { name: "Healthcare", group: "serve", art: "clinic", icon: "ph-heartbeat", to: "Healthcare ERP software", href: "/healthcare-erp-software" },
  { name: "Professional services", group: "serve", art: "desk", icon: "ph-briefcase", to: "Consulting ERP software", href: "/consulting-erp-software" },
  { name: "Retail", group: "serve", art: "shelves", icon: "ph-storefront", to: "Retail ERP software", href: "/retail-erp-software" },
  // Footer only: the specific pages that lost their menu place, so nothing is orphaned.
  { name: "Rice mills (Millingo)", group: "make", art: "husk", icon: "ph-grains", to: "Millingo · the CMR guides", href: "/pages/millingo.html", product: "millingo" },
  { name: "Auto parts", icon: "ph-factory", to: "ERP for the automobile industry", href: "/automotive-erp-software", nav: false },
  { name: "Chemicals & paints", icon: "ph-factory", to: "ERP for the chemical industry", href: "/chemical-erp-software", nav: false },
  { name: "Textiles", icon: "ph-factory", to: "ERP for the textile industry", href: "/textile-erp-software", nav: false },
  { name: "Plastics & packaging", icon: "ph-package", to: "ERP for the plastic industry", href: "/plastics-packaging-erp-software", nav: false },
  { name: "Food & grain mills", icon: "ph-warehouse", to: "ERP for the food industry", href: "/pages/erp-for-food-industry.html", nav: false },
  { name: "CA & compliance firms (T4Suite)", icon: "ph-scales", to: "T4Suite", href: "https://t4suite.com", product: "t4suite", external: true, nav: false },
  { name: "Hospitals & clinics (Lucoze)", icon: "ph-heartbeat", to: "Lucoze", href: "https://lucoze.com", product: "lucoze", external: true, nav: false },
  { name: "HRMS for factories", icon: "ph-factory", to: "Payroll & attendance for factories", href: "/pages/hrms-for-manufacturing.html", product: "hrms", nav: false },
  { name: "Schools & coaching", icon: "ph-graduation-cap", to: "Svasamm Digital for Schools", href: "/pages/digital-schools.html", nav: false },
];

// The footer's two short lists: what we sell this year, and the industries we go after first. The rest: components/AllPages.tsx.
export const FOOTER_PRODUCTS = [
  { name: "Millingo for mills", href: "/pages/millingo.html" }, { name: "ERP software", href: "/erp-software" },
  { name: "HR and payroll", href: "/hrms-software" }, { name: "CRM software", href: "/crm-software" },
  { name: "After-sales service", href: "/helpdesk-software" }, { name: "Plant automation", href: "/plant-automation" },
];
export const FOOTER_INDUSTRIES = [
  { name: "Manufacturing", href: "/manufacturing-erp-software" }, { name: "Food and drinks", href: "/food-manufacturing-software" },
  { name: "Steel and metals", href: "/steel-industry-erp-software" }, { name: "Rice mills", href: "/pages/millingo.html" },
  { name: "Auto parts", href: "/automotive-erp-software" },
];

// Header "Products" menu and the footer read these. Order is the order shown.
export const NAV_ONE_IDS = ["millingo", "t4suite", "lucoze", "hrms"];
export const NAV_BUSINESS: { name: string; icon: NavIconName; href: string; art: string }[] = [
  { name: "ERP software", icon: "ph-stack", href: "/erp-software", art: "stock" },
  { name: "HRMS software", icon: "ph-users-three", href: "/hrms-software", art: "team" },
  { name: "CRM software", icon: "ph-handshake", href: "/crm-software", art: "shop" },
  { name: "After-sales service", icon: "ph-headset", href: "/helpdesk-software", art: "desk" },
  { name: "Projects & timesheets", icon: "ph-kanban", href: "/project-management-software", art: "payday" },
  { name: "Food manufacturing", icon: "ph-bowl-food", href: "/food-manufacturing-software", art: "packing" },
  { name: "Plant automation", icon: "ph-plugs-connected", href: "/plant-automation", art: "connect" },
];
export const NAV_COUNTRIES: { name: string; icon: NavIconName; href: string }[] = [
  { name: "India", icon: "ph-map-pin", href: "/pages/services.html" },
  { name: "United Arab Emirates", icon: "ph-buildings", href: "/ae" },
  { name: "Saudi Arabia", icon: "ph-globe-hemisphere-east", href: "/sa" },
  { name: "Singapore", icon: "ph-map-trifold", href: "/sg" },
  { name: "United Kingdom", icon: "ph-globe-hemisphere-west", href: "/uk" },
];

// Header "Resources" dropdown — curated guide clusters (svasamm has no single blog index).
// Keep to a few high-value entry points per topic; the full set lives on each product page.
export const RESOURCE_GROUPS: { heading: string; art: string; links: { title: string; href: string }[] }[] = [
  // For people who make things (Mithun, 31 Dec 2026): the clinic and school marketing guides left the menu and /resources.
  { heading: "Rice mills", art: "paddy", links: [
    { title: "CMR: the complete process", href: "/pages/custom-milled-rice-cmr-process.html" },
    { title: "Yield and milling recovery", href: "/pages/rice-mill-yield-recovery.html" },
    { title: "Best rice mill software", href: "/pages/best-rice-mill-software.html" },
    { title: "What a rice mill costs to set up", href: "/pages/rice-mill-setup-cost.html" },
    { title: "GST for rice mills", href: "/pages/gst-for-rice-mills.html" },
  ] },
  { heading: "Stores and purchase", art: "stock", links: [
    { title: "Physical verification of stock", href: "/pages/physical-stock-verification.html" },
    { title: "Three-way matching: order, goods, bill", href: "/pages/three-way-match-po-grn-bill.html" },
    { title: "Reorder level: the formula", href: "/pages/reorder-level-formula.html" },
    { title: "Vendor rating, with a format", href: "/pages/vendor-rating-method.html" },
    { title: "Weighbridge software", href: "/pages/weighbridge-software.html" },
  ] },
  { heading: "Factories and people", art: "factory", links: [
    { title: "ERP for manufacturing", href: "/pages/erp-for-manufacturing.html" },
    { title: "ERP for the food industry", href: "/pages/erp-for-food-industry.html" },
    { title: "Flour mill business", href: "/pages/flour-mill-business.html" },
    { title: "HR and payroll for factories", href: "/pages/hrms-for-manufacturing.html" },
    { title: "Payroll and the law in India", href: "/pages/payroll-statutory-compliance-india.html" },
  ] },
];

/** Absolute canonical URL for a /pages path. */
export const abs = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
