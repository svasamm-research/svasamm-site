// The worldwide pages (Mithun, 2 Dec 2026; web-dev docs/overseas/DECISIONS.md D4 and world-demand.md §8).
// Four pages at NEW urls, written for any business, beside the India pages that keep their own
// content, title and url (so their ranking cannot fall). Each pairs with its India page by hreflang.
//
// RULES (Mithun, 2 Dec 2026):
//  - Sell first: a client's country needs are set up in 3-4 weeks. A page says "set up for your country
//    during onboarding". It never says "not built", and it never claims a feature the product lacks.
//  - No price figures. "Pricing in your currency on request", with a button to the lead form.
//  - Part 2 (2 Dec 2026): projects and food pages, and four country pages (/ae /sa /sg /uk) whose facts
//    come from official sources only, cited on each page with the date read.
//  - No "India" or "Indian" in a title, an H1 or a description; no INR; areaServed is Worldwide.
//  - Claims about the product: ERP = lib/materials-articles.ts header and lib/products.ts (erp);
//    HRMS = lib/people-articles.ts and the People product; CRM and Helpdesk = the basic version being
//    built, and ONLY this scope: CRM = leads, contacts and companies, deals and a pipeline, follow-ups
//    and reminders, activity history. Helpdesk = tickets by email or portal, assignment, SLA timers, a
//    customer portal, ticket history. No AI, no telephony, no marketing automation.
//  - Fixed assets ARE claimed: modules/books/book/assets.go and assetrecord.go (checked 2 Dec 2026), as on the India ERP page.
import type { Faq, Product, Block } from "./types";
import { SCREENS, SITE_URL } from "./site";
import { faqPageLd } from "./products";

/** One worldwide page and the India page it pairs with. */
export type GlobalSlug =
  | "erp-software" | "hrms-software" | "crm-software" | "helpdesk-software"
  | "project-management-software" | "food-manufacturing-software"
  | "construction-erp-software" | "transport-management-software"
  | "manufacturing-erp-software" | "retail-erp-software" | "distribution-management-software"
  | "healthcare-erp-software" | "steel-industry-erp-software" | "rice-mill-software"
  | "consulting-erp-software"
  | "ae" | "sa" | "sg" | "uk";

// india: the India page it pairs with (hreflang x-default/en/en-IN), or none (x-default and en alone).
// lang: a country page (2 Dec 2026, part 2). It carries ONLY its own hreflang (en-AE and so on): the
// four country pages are not translations of one another, and no India page pairs with them.
export const GLOBAL_PAIRS: Record<GlobalSlug, { india?: string; solution: string; lang?: string }> = {
  "erp-software": { india: "/pages/erp.html", solution: "erp" },
  "hrms-software": { india: "/pages/hrms.html", solution: "hrms" },
  "crm-software": { india: "/pages/crm.html", solution: "crm" },
  "helpdesk-software": { india: "/pages/service-desk.html", solution: "service-desk" },
  "project-management-software": { solution: "erp" }, // no India page on svasamm.com: T4Suite is its own site
  "food-manufacturing-software": { india: "/pages/erp-for-food-industry.html", solution: "erp" },
  "construction-erp-software": { solution: "erp" }, // no India page of its own: x-default and en only
  "transport-management-software": { solution: "erp" },
  "manufacturing-erp-software": { india: "/pages/erp-for-manufacturing.html", solution: "erp" },
  "rice-mill-software": { india: "/pages/millingo.html", solution: "millingo" }, // private mills abroad; India keeps Millingo's page (Mithun, 31 Dec 2026)
  "steel-industry-erp-software": { solution: "erp" }, // no India page of its own: x-default and en only
  "healthcare-erp-software": { solution: "erp" }, // no India page of its own: x-default and en only
  "consulting-erp-software": { solution: "erp" }, // no India page of its own: x-default and en only
  "distribution-management-software": { solution: "erp" }, // the old India page folded in and 301s here: x-default and en only
  "retail-erp-software": { solution: "erp" }, // the India page for retail is HR only (hrms-for-retail): no pair
  ae: { solution: "erp", lang: "en-AE" },
  sa: { solution: "erp", lang: "en-SA" },
  sg: { solution: "erp", lang: "en-SG" },
  uk: { solution: "erp", lang: "en-GB" },
};

export const COUNTRY_SLUGS = ["ae", "sa", "sg", "uk"] as const;

/** hreflang: a pair carries x-default, "en" and "en-IN" on both pages; an unpaired page x-default and "en"; a country page its own tag only. */
export function hreflangFor(slug: GlobalSlug): Record<string, string> {
  const self = `${SITE_URL}/${slug}`;
  const { india, lang } = GLOBAL_PAIRS[slug];
  if (lang) return { [lang]: self };
  return { "x-default": self, en: self, ...(india && { "en-IN": `${SITE_URL}${india}` }) };
}

/** The India page's own path (e.g. "erp.html") -> its worldwide page, so the dispatcher can add the same alternates. */
export const GLOBAL_BY_INDIA_SLUG: Record<string, GlobalSlug> = Object.fromEntries(
  (Object.keys(GLOBAL_PAIRS) as GlobalSlug[])
    .filter((g) => GLOBAL_PAIRS[g].india)
    // Keyed both ways: a product page's slug carries ".html" ("erp.html"), an article's does not.
    .flatMap((g) => { const k = GLOBAL_PAIRS[g].india!.replace("/pages/", ""); return [[k, g], [k.replace(/\.html$/, ""), g]]; }),
);

const PRICING = "Pricing in your currency on request. Tell us your country and your team size, and we send a quotation in your currency.";
const ONBOARDING_NOTE =
  "Svasamm One is set up for your country during onboarding. That means your currency, your tax, your forms and your working week. It takes three to four weeks, and we do it with you.";

const OTHER_PAGES = {
  title: "Svasamm worldwide",
  intro: "The same Svasamm One system, for businesses in any country.",
  grid: "1fr 1fr",
  columns: [
    {
      heading: "Software", icon: "ph-buildings", links: [
        { title: "ERP software: finance, purchase and stores", href: "/erp-software" },
        { title: "HRMS software: HR, attendance and payroll", href: "/hrms-software" },
        { title: "CRM software for small business", href: "/crm-software" },
        { title: "Helpdesk software: ticketing with SLA timers", href: "/helpdesk-software" },
        { title: "Project management and timesheet software", href: "/project-management-software" },
        { title: "Food manufacturing software", href: "/food-manufacturing-software" },
        { title: "Construction ERP software for contractors", href: "/construction-erp-software" },
        { title: "Transport management software for truck operators", href: "/transport-management-software" },
        { title: "Manufacturing ERP software for factories and workshops", href: "/manufacturing-erp-software" },
        { title: "Steel ERP for rolling mills, foundries and fabricators", href: "/steel-industry-erp-software" },
        { title: "Rice mill software for private mills", href: "/rice-mill-software" },
        { title: "Retail ERP software for shops and chains", href: "/retail-erp-software" },
        { title: "Distribution management software for distributors and wholesalers", href: "/distribution-management-software" },
        { title: "Consulting ERP software for professional services firms", href: "/consulting-erp-software" },
        { title: "Healthcare ERP software for hospitals and clinics", href: "/healthcare-erp-software" },
      ],
    },
    {
      heading: "Countries", icon: "ph-buildings", links: [
        { title: "Svasamm in the United Arab Emirates", href: "/ae" },
        { title: "Svasamm in Saudi Arabia", href: "/sa" },
        { title: "Svasamm in Singapore", href: "/sg" },
        { title: "Svasamm in the United Kingdom", href: "/uk" },
      ],
    },
  ],
};

// A country page serves its own country (schema.org areaServed); every other page is Worldwide.
const AREA: Partial<Record<GlobalSlug, object>> = {
  ae: { "@type": "Country", name: "United Arab Emirates" },
  sa: { "@type": "Country", name: "Saudi Arabia" },
  sg: { "@type": "Country", name: "Singapore" },
  uk: { "@type": "Country", name: "United Kingdom" },
};

const jsonLd = (slug: GlobalSlug, name: string, serviceType: string, description: string, crumb: string): object[] => [
  {
    "@context": "https://schema.org", "@type": "Service", name, serviceType, description,
    provider: { "@type": "Organization", name: "Svasamm Research Pvt Ltd", url: SITE_URL },
    areaServed: AREA[slug] ?? "Worldwide",
    url: `${SITE_URL}/${slug}`,
  },
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: crumb, item: `${SITE_URL}/${slug}` },
    ],
  },
];

const build = (slug: GlobalSlug, p: Omit<Product, "jsonLd" | "solution" | "id" | "seo"> & {
  title: string; description: string; ld: [string, string, string, string]; faqs: Faq[];
}): Product => {
  const { title, description, ld, ...rest } = p;
  return {
    ...rest,
    id: slug,
    solution: GLOBAL_PAIRS[slug].solution,
    seo: { metaTitle: title, metaDescription: description, canonical: `${SITE_URL}/${slug}`, ogType: "website", ogTitle: title, ogDescription: description },
    jsonLd: [...jsonLd(slug, ld[0], ld[1], ld[2], ld[3]), faqPageLd(rest.faqs)],
  };
};

const p = (h: string | undefined, text: string): Block => ({ type: "p", ...(h ? { h } : {}), text });

// ---------------------------------------------------------------- ERP
const ERP = build("erp-software", {
  title: "ERP Software for Small and Growing Business | Svasamm",
  description: "Cloud ERP software for small and growing businesses: finance, purchase, stores and billing in one system, set up for your country's tax and currency.",
  ld: ["ERP software", "Enterprise Resource Planning Software", "Cloud ERP for finance, purchase, stores and billing, set up for your country's tax and currency.", "ERP software"],
  name: "ERP software",
  badge: "ERP · for any country",
  tagline: "ERP software for small and growing businesses",
  blurb: "One cloud ERP for your books, your purchases and your stores. Your team signs in from a browser. We set it up for your country's tax and currency.",
  ctaPrimary: "Get quote",
  heroScreen: SCREENS.factoryAgeing,
  featuresTitle: "Finance, purchase and stores on one system",
  features: [
    { icon: "ph-book-open", title: "Finance and accounting", body: "A general ledger with receivables and payables, cost centres and budgets, and a month lock once a period is closed." },
    { icon: "ph-shopping-cart", title: "Purchase", body: "Indent, purchase order and goods received, with approvals and a budget check. The supplier's bill is matched three ways before it is paid." },
    { icon: "ph-warehouse", title: "Stores and warehouses", body: "Stock by warehouse at moving-average cost. Issues to a department or machine, transfers between warehouses, and stock counts." },
    { icon: "ph-shield-check", title: "Vendor rating", body: "Each supplier is rated from what they delivered: on time, in full, and as ordered. You see it when you choose the next supplier." },
    { icon: "ph-buildings", title: "Fixed assets", body: "A register of assets with depreciation charged, and the sale or disposal of an asset recorded in the books." },
    { icon: "ph-receipt", title: "Sales and billing", body: "Invoices with your country's tax on every line, once it is set up for you during onboarding." },
    { icon: "ph-users-three", title: "People and payroll", body: "The same system carries your staff, attendance and leave. See the HRMS page for payroll in your country." },
  ],
  builtFor: ["Small and mid-sized businesses", "Manufacturers and food makers", "Trading and distribution", "Service and project firms"],
  resources: {
    title: "Guides and more pages",
    intro: "Plain guides to the work an ERP does, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Purchase and stores guides", icon: "ph-file-text", links: [
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
          { title: "Physical verification of stock: process and report format", href: "/pages/physical-stock-verification.html" },
          { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
          { title: "Vendor rating: methods, formula and format", href: "/pages/vendor-rating-method.html" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing ERP software",
    sections: [
      p("What ERP software does", "ERP stands for enterprise resource planning. In plain words, it is one system that holds your accounts, your purchases and your stock, so that nobody types the same figure twice. When a goods receipt is saved in the store, the books know about it. When a supplier's bill arrives, it is checked against what you ordered and what you received. When a month is closed, it stays closed. A small business gets the same discipline that a large company's finance and stores teams rely on, without needing a large company's team."),
      { type: "table", h: "Modules of Svasamm One's ERP", cols: ["Module", "What it does"], rows: [
        ["Finance and accounting", "A general ledger with receivables and payables, cost centres and budgets. Trial balance, profit and loss, balance sheet and ageing. A month lock once a period is closed. Every account is known by its name."],
        ["Purchase", "Indent, purchase order and goods received, with approvals and a budget check. The supplier's bill is matched three ways, order, receipt and bill, before it is paid."],
        ["Stores and warehouses", "Stock by warehouse at moving-average cost. Issues to a department or machine, transfers between warehouses, stock counts and reorder levels. The cost of an issue is worked out by the books, never typed."],
        ["Stock counts", "A physical count whose difference posts to the books only after someone approves it."],
        ["Vendor rating", "A score for each supplier from the documents you already record: on time, in full and as ordered."],
        ["Sales and billing", "Invoices with your country's tax on every line."],
        ["Tax", "VAT, GST or sales tax on every invoice and bill line, so the figures for your return come from the same vouchers as your books."],
        ["People and payroll", "Staff, attendance, leave and payroll on the same system. See the HRMS page for payroll in your country."],
      ] },
      p("Who it is for", "Svasamm One's ERP suits a business of about ten to a few hundred people that buys material, keeps stock and has to close its books each month. Typical users are manufacturers and food makers, traders and distributors, and service or project firms that buy in goods and services. It is not an ERP for a very large group with many companies in many countries. If that is you, say so on the first call, and we will tell you plainly whether it fits."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " The first call is about how your business works: what you buy, what you sell, how many warehouses you run, who approves what. We then set up your chart of accounts, your tax (VAT, GST or sales tax), your currency, and your invoice and report layouts. We load your opening balances with you, and we sit with your team through the first month end. A tax or a form that is particular to your country is set up in this stage. We tell you at the start what it needs, so there are no surprises later."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your base currency for the books, invoices and reports. Other currencies can be used for trade.", "Each country keeps its books in its own currency."],
        ["Tax", "VAT, GST or sales tax: your rates, tax on every invoice and bill line, and the figures for your return from the books.", "Rates, exemptions and return dates are set by each country."],
        ["E-invoicing route", "How your invoices reach the system your country uses, and the date you must be ready by. We agree it with you before go-live.", "Some countries already require e-invoices, some are phasing them in, some only ask for digital records."],
        ["Payroll rules", "Deductions, contributions and the payslip, set up with your accountant. See the HRMS page.", "Social contributions and income tax on pay differ everywhere."],
        ["Working week", "Your week, shifts and public holidays, so month ends and due dates fall on working days.", "The working week is Monday to Friday in some countries and Sunday to Thursday in others."],
        ["Time zone and support", "Support hours agreed with you, in your time zone, answered by the team that set you up.", "Your day is not ours."],
        ["Layouts", "Your invoice, purchase order and report layouts, in English.", "Tax invoices carry different fields in different countries."],
      ] },
      p("Worked examples", "In the UAE, VAT is set up, and e-invoicing through an accredited provider is arranged with a local partner on request. In Saudi Arabia, VAT, with ZATCA e-invoicing on request. In Singapore, GST, with InvoiceNow on request. In the UK, VAT, with Making Tax Digital filing on request. Each country has its own page, with its official sources, and the same method applies to any other country."),
      p("Cloud ERP: nothing to install", "You open the system in a browser. Your accountant, your store keeper and your owner each sign in and see their own work. Svasamm's team keeps the system running and updated, so there is no server for you to buy or look after."),
      { type: "list", h: "What to ask in any ERP demo", items: [
        "Raise an indent, turn it into a purchase order and receive part of it. How much is still open on the order?",
        "Enter the supplier's bill. Does the system show the order, the receipt and the bill side by side, and flag a difference?",
        "Issue stock to a department. Where do you see the cost of the issue, and who typed it?",
        "Close a month, then try to post into it. What stops you?",
        "Print a sales invoice. Does it carry your country's tax on each line, in your currency?",
        "Open the trial balance and click through one figure to the voucher behind it.",
        "Ask how your opening balances and your supplier list come in, and who checks them.",
      ] },
      p("What it costs", PRICING + " Use the button below, and a person replies."),
    ],
  },
  faqs: [
    { q: "What is ERP software?", a: "ERP is one system for your accounts, purchases, stock and sales, so each figure is entered once and the books always agree with the store. Svasamm One's ERP covers finance, purchase, stores and billing." },
    { q: "Can it be set up for my country's tax and currency?", a: "Yes. Your tax (VAT, GST or sales tax), your currency and your invoice layout are set up for your country during onboarding, which takes about three to four weeks. We do it with you. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Does it handle e-invoicing in my country?", a: "Your invoices carry your country's tax from the start. Sending them to your country's e-invoicing system is arranged with a local partner on request, before your go-live date. Tell us your country and your go-live date on the first call." },
    { q: "Is it cloud ERP?", a: "Yes. You sign in from a browser and there is nothing to install. Svasamm's team keeps it running and updated." },
    { q: "Can we take only purchase and stores?", a: "Yes. The purchase and stores part can be taken on its own with the books it posts to: indents, purchase orders with approval and a budget check, goods received against the order, and the bill matched three ways." },
    { q: "How is stock valued, and can we run several warehouses?", a: "Stock is valued at moving-average cost, per material and warehouse, and the cost of an issue is worked out by the books, never typed. Each warehouse is its own place with its own stock, in one set of books." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian businesses get GST, with the returns prepared from the same vouchers, and TDS on vendor bills, set up as standard. Read the [India ERP page](/pages/erp.html) for the Indian rules." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and team size, and we reply with a quotation." },
  ],
  cta: { title: "Get ERP pricing in your currency", body: "Tell us your country and what you need. We reply with a quotation and the date we can start your setup.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- HRMS
const HRMS = build("hrms-software", {
  title: "HRMS Software: HR, Attendance and Payroll | Svasamm",
  description: "HR and payroll software for small and mid-sized businesses: employee records, attendance, shifts, leave and payroll set up for your country's rules.",
  ld: ["HRMS software", "Human Resource Management Software", "HR, attendance, leave and payroll software, with payroll set up for your country's rules.", "HRMS software"],
  name: "HRMS software",
  badge: "HR and payroll · for any country",
  tagline: "HRMS software for HR, attendance and payroll",
  blurb: "One place for your employee records, attendance, shifts, leave and holidays, with payroll set up for your country's rules during onboarding.",
  ctaPrimary: "Get quote",
  heroScreen: SCREENS.peoplePayrollRun,
  featuresTitle: "Everything about your staff, from joining to the payslip",
  features: [
    { icon: "ph-user-plus", title: "Employee records", body: "Every employee, their joining date, pay and bank details, added one by one or imported from a spreadsheet." },
    { icon: "ph-clock", title: "Shifts and attendance", body: "Shift timings and rosters. Staff punch in from their phone, and only from inside the office. Overtime is worked out from the punches." },
    { icon: "ph-calendar-check", title: "Leave and holidays", body: "Leave policies and balances; a supervisor decides each request. Your public holidays are entered at setup." },
    { icon: "ph-money", title: "Payroll", body: "A monthly payroll run from the days worked. The deductions and the statements follow your country's rules, set up during onboarding." },
    { icon: "ph-device-mobile", title: "On the phone", body: "On the Svasamm One app staff punch in, ask for leave and see their payslips. Nobody needs a desk." },
    { icon: "ph-plugs-connected", title: "One system with your books", body: "Svasamm People sits beside the ERP, so staff and the accounts are in one place." },
  ],
  builtFor: ["Small and mid-sized businesses", "Factories and food makers", "Shops and multi-site retail", "Clinics and service firms"],
  resources: {
    title: "More Svasamm pages",
    intro: "The other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr",
    columns: OTHER_PAGES.columns,
  },
  guide: {
    title: "Choosing HRMS software",
    sections: [
      p("What HRMS software does", "HRMS stands for human resource management system. It keeps everything about the people who work for you in one record: who they are, what they are paid, when they came to work, what leave they took, and what is paid at the end of the month. HR software and payroll software used to be two products. In a small business they are one job, because payroll is only attendance and leave turned into money. Svasamm People does them together, so the days a person worked, took leave or was absent make the month that payroll pays."),
      { type: "table", h: "Modules of Svasamm People", cols: ["Module", "What it does"], rows: [
        ["Employee records", "Every employee with joining date, pay and bank details, added one by one or imported from a spreadsheet. Contract workers have a record without a login."],
        ["Shifts and attendance", "Shift timings and rosters. Punches from a biometric machine, a phone inside the office or a supervisor's entry, each judged against the shift. A night shift belongs to the day it started. Overtime is worked out from the punches."],
        ["Leave and holidays", "Leave types and balances. A supervisor decides each request. Loss of pay where there is no balance, and encashment as a payslip line. Your public holidays are entered at setup."],
        ["Payroll", "A monthly run from the days worked and the overtime. The deductions, the contributions and the statements follow your country's rules, set up during onboarding."],
        ["Final settlement", "When somebody leaves, the last pay is worked out from the same records and paid once."],
        ["On the phone", "On the Svasamm One app staff punch in, ask for leave and read their payslips. Supervisors approve from the same app."],
        ["One system with your books", "Svasamm People sits beside the ERP on the same system, so staff and the accounts are in one place."],
      ] },
      p("Who it is for", "It suits a business with about ten to a few hundred staff, on one site or many: a factory with shifts, a chain of shops, a clinic, a services firm. If you run payroll from a spreadsheet and chase attendance on paper or in chat messages, this is the step up. It is not aimed at a company with tens of thousands of staff."),
      p("How onboarding works for your country", "Attendance, leave, shifts, holidays and employee records work the same in every country. Payroll does not, because each country has its own taxes, social contributions, payslip format and filing dates. " + ONBOARDING_NOTE + " For payroll, we sit with you and your accountant, write down the rules that apply to your staff, and set them up. Then we run your last month's payroll side by side with the old way and compare the figures line by line, before you go live."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Pay, payslips and reports in your currency.", "Each country pays in its own."],
        ["Tax on pay", "The income tax withheld from salary, and the statements your tax office expects.", "Income tax on pay is calculated differently in every country."],
        ["Contributions", "Employer and employee contributions: pension, social insurance or provident funds, at the rates and wage limits that apply to each employee.", "Contribution schemes, rates and limits are set by each country."],
        ["Paying salaries", "The month's pay laid out for your bank or the pay system your country requires.", "Some countries require wages to be paid through a registered system."],
        ["Payslip and filing dates", "Your payslip layout and the dates each return or payment falls due.", "Formats and due dates are set by each country."],
        ["Working week and holidays", "Your week, shifts and public holidays in attendance, and overtime at your firm's multiple.", "The working week differs: Monday to Friday in some countries, Sunday to Thursday in others."],
        ["Time zone and support", "Punch times in your time zone, and support hours agreed with you.", "Your day is not ours."],
      ] },
      p("Worked examples", "Payroll runs from the days worked. The statutory side is arranged with a local partner on request: in the UAE, paying salaries through the Wage Protection System; in Saudi Arabia, GOSI contributions; in Singapore, CPF; in the UK, the Full Payment Submission to HMRC. Each country has its own page with official sources, and the same method applies to any other country."),
      p("Staff on their phones", "Staff use the Svasamm One app on their own phones. They punch in, ask for leave and read their payslips there. Supervisors approve requests from the same app, so a leave request does not wait for someone to be at a desk."),
      { type: "list", h: "What to ask in any HRMS demo", items: [
        "Punch in from a phone outside the office. What happens, and who sees it?",
        "Set up a night shift and punch across midnight. Which day does the shift belong to?",
        "Raise a leave request with no balance left. Who decides, and what does payroll do with it?",
        "Correct a missed punch as a supervisor. Is the correction on record?",
        "Run a month of payroll and open one payslip. Can you click from the pay to the days and overtime behind it?",
        "Ask which of your country's deductions and contributions are in the run, and ask to see last month side by side with your own sheet.",
        "Ask how your employee list comes in, and who checks it.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is HRMS software?", a: "HRMS (human resource management system) software keeps your employee records, attendance, leave and payroll in one place. Svasamm People covers all four, and each one feeds the next." },
    { q: "Does payroll work for my country?", a: "Payroll is set up for your country's rules during onboarding. That covers the deductions, the contributions, the payslip and the filing dates. It takes about three to four weeks, and we run your last month side by side before you go live. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Can staff use it on their phones?", a: "Yes. On the Svasamm One app staff punch in from inside the office, ask for leave and see their payslips." },
    { q: "Does attendance connect to payroll?", a: "Yes. The days a person was present, on leave or absent, and their overtime, make the month that payroll pays." },
    { q: "Can attendance follow my country's working week and holidays?", a: "Yes. Your working week, shifts and public holidays are set up in attendance, so late marks and overtime follow your own calendar." },
    { q: "Can we import our current employee list?", a: "Yes. Employees can be added one by one or imported from a spreadsheet." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian businesses get PF, ESI, professional tax and TDS on salary set up as standard. Read the [India HRMS page](/pages/hrms.html) for the Indian rules." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and head count, and we reply with a quotation." },
  ],
  cta: { title: "Get HRMS pricing in your currency", body: "Tell us your country and how many people you employ. We reply with a quotation and a date for your setup.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- CRM
const CRM = build("crm-software", {
  title: "CRM Software for Small Business: Leads and Deals | Svasamm",
  description: "A simple CRM for small business: leads, contacts and companies, deals in a pipeline, follow-up reminders and a full activity history. Ask for a demo.",
  ld: ["CRM software", "Customer Relationship Management Software", "A CRM for small business with leads, contacts and companies, deals and a pipeline, follow-ups and activity history.", "CRM software"],
  name: "CRM software",
  badge: "CRM · for any country",
  tagline: "CRM software for small business",
  blurb: "Keep every lead, contact and deal in one place. Move deals through a pipeline, never miss a follow-up, and see everything that has happened with a customer.",
  ctaPrimary: "Book a demo",
  featuresTitle: "From the first enquiry to the signed deal",
  heroScreen: SCREENS.crmPipeline,
  features: [
    { icon: "ph-funnel", title: "Leads", body: "Every enquiry is a lead with an owner and a status. Nothing sits in someone's inbox or notebook." },
    { icon: "ph-user-circle", title: "Contacts and companies", body: "People are linked to the company they work for, so you see every person you deal with at one customer." },
    { icon: "ph-chart-bar", title: "Deals and a pipeline", body: "Each deal has a value, a stage and an owner. Move it across the pipeline stages you define." },
    { icon: "ph-timer", title: "Follow-ups and reminders", body: "Set the next step on a lead or deal with a date. The person responsible is reminded, and overdue follow-ups are easy to find." },
    { icon: "ph-scroll", title: "Activity history", body: "Every call, meeting, note and change is on the record, in order. Anyone on the team can pick up where a colleague left off." },
    { icon: "ph-plugs-connected", title: "One app, one sign-in", body: "CRM sits on the same Svasamm One app as the ERP, with one sign-in for your team." },
  ],
  builtFor: ["Small sales teams", "Distributors and traders", "Service and consulting firms", "Manufacturers selling to businesses"],
  resources: {
    title: "More Svasamm pages",
    intro: "The other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr",
    columns: OTHER_PAGES.columns,
  },
  guide: {
    title: "Choosing CRM software",
    sections: [
      p("What a CRM does", "CRM stands for customer relationship management. A CRM is the shared notebook of your sales team. It holds who you are talking to, which company they work for, what you have offered, what was said last time and what must happen next. Without one, that knowledge lives in individual phones and inboxes, and it leaves when a salesperson does. With one, the team sees the same picture, and the owner can see what is coming without asking for a report."),
      { type: "table", h: "What Svasamm's CRM covers", cols: ["Part", "What it does"], rows: [
        ["Leads", "Every enquiry is a lead with a source, an owner and a status, followed until it becomes a deal or is closed."],
        ["Contacts and companies", "People are linked to the company they work for, so you see every person you deal with at one customer."],
        ["Deals and a pipeline", "A deal has a value, a stage and an owner, and moves across the stages you name."],
        ["Follow-ups and reminders", "A dated next step on every lead and deal. The person responsible is reminded, and overdue follow-ups are easy to find."],
        ["Activity history", "Calls, meetings, notes and changes in order on every lead, contact, company and deal, so a colleague can pick up where you left off."],
      ] },
      { type: "table", h: "What each stage of a deal should record", cols: ["Stage", "What to record", "Why it matters"], rows: [
        ["Lead", "Who, which company, where the enquiry came from", "You learn which sources bring business"],
        ["Qualified", "The need, the budget range, who decides", "Time goes to deals that can close"],
        ["Proposal", "What was offered and the deal's value", "The pipeline's value is a sum, not a guess"],
        ["Negotiation", "The last conversation and the next step with a date", "Stuck deals are seen before they die"],
        ["Won or lost", "The outcome and, if lost, the reason", "You learn why deals are lost"],
      ] },
      p("Who it is for", "It is for a team of two to fifty people who sell to other businesses and want order without a heavy tool. If your pipeline today is a spreadsheet and a chat group, a simple CRM is the right next step. It does what a small team uses every day and leaves out the rest, so people actually use it. If you need a large marketing suite, this is not the right product, and we will say so."),
      p("How a small team uses it", "Each morning a salesperson opens their list of follow-ups that are due. They call, write a short note, and set the next step with a date. When a lead is serious, they turn it into a deal with a value and move it along the pipeline. At the weekly meeting, the owner looks at the pipeline by stage and sees which deals are stuck, and which have no next step."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For the CRM, this is light: your currency, your pipeline stages, your team and your list of existing contacts, which we help you import. We set up your pipeline with you, in your own words for each stage."),
      { type: "table", h: "Spreadsheet and chat group, or a CRM", cols: ["", "Spreadsheet and chat group", "Svasamm's CRM"], rows: [
        ["Who owns a lead", "Whoever answered the phone", "One named owner on every lead and deal"],
        ["The next step", "In someone's memory", "A dated follow-up with a reminder"],
        ["A customer's history", "Scattered over phones and inboxes", "One timeline of calls, meetings and notes"],
        ["Several people at one customer", "Separate rows, no link", "Contacts linked to their company"],
        ["When a salesperson leaves", "The knowledge leaves too", "The record stays with the company"],
        ["The owner's view", "Ask each person", "The pipeline by stage, with the stuck deals visible"],
      ] },
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you"], rows: [
        ["Currency", "The currency of your deal values and pipeline totals."],
        ["Pipeline stages", "Your own stages, in your own words, set up with you."],
        ["Your team", "Each salesperson and who owns which leads and deals."],
        ["Existing contacts", "Your contacts and open leads, brought in from a spreadsheet."],
        ["Time zone and support", "Support hours agreed with you, in your time zone."],
      ] },
      p("What to measure in the first ninety days", "Do not start with a dashboard of twenty charts. Watch three numbers: how many new leads each week and from where, how many deals have not moved in thirty days, and how many deals were won and lost each month with the reason. When those three are filled in honestly, the CRM is working."),
      { type: "list", h: "What to ask in any CRM demo", items: [
        "Enter a new enquiry from a phone call. How many fields must you fill before you can save it?",
        "Turn it into a deal and move it two stages. Can you rename the stages in your own words?",
        "Set a follow-up for tomorrow and then look for what is overdue today. How long does it take?",
        "Open one company and see every person you deal with there, and everything said to each.",
        "Ask how your existing contact list comes in, and who checks it.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is CRM software?", a: "CRM (customer relationship management) software keeps your leads, contacts, companies and deals in one place, with the next step and the full history of each, so your team sells from one shared record." },
    { q: "What does the Svasamm CRM include?", a: "Leads, contacts and companies, deals in a pipeline you define, follow-ups with reminders, and an activity history for each record." },
    { q: "Can I set my own pipeline stages?", a: "Yes. The stages are yours and are set up with you during onboarding." },
    { q: "How do follow-ups and reminders work?", a: "Every lead and deal carries a dated next step. The person who owns it is reminded, and overdue follow-ups are easy to find, so nothing waits in someone's memory." },
    { q: "Can I import my existing contacts?", a: "Yes. We help you bring your contacts and open leads in from a spreadsheet when we set you up." },
    { q: "Does it work in my country and currency?", a: "Yes. It is set up in your currency during onboarding. Svasamm One is set up for businesses in [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg), [the UK](/uk) and other countries." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian businesses use the same app. Read the [India CRM page](/pages/crm.html)." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and team size, and we reply with a quotation." },
  ],
  cta: { title: "See the CRM with your own pipeline", body: "Tell us how your team sells today. We show you the CRM set up the same way, and send pricing in your currency.", primary: "Book a demo", secondary: "Get quote" },
});

// ---------------------------------------------------------------- Helpdesk
const HELPDESK = build("helpdesk-software", {
  title: "Helpdesk Software: Ticketing System with SLA | Svasamm",
  description: "Helpdesk ticketing software: tickets by email or portal, assignment, SLA timers, a customer portal and full ticket history. Ask for a demo.",
  ld: ["Helpdesk software", "Helpdesk and Ticketing Software", "A help desk ticketing system with tickets by email or portal, assignment, SLA timers, a customer portal and ticket history.", "Helpdesk software"],
  name: "Helpdesk software",
  badge: "Helpdesk · for any country",
  tagline: "Helpdesk software: a ticketing system with SLA timers",
  blurb: "Every customer request becomes a ticket with an owner and a clock. Customers write by email or use a portal, and you see who is late before they complain.",
  ctaPrimary: "Book a demo",
  featuresTitle: "From a customer's request to a closed ticket",
  heroScreen: SCREENS.helpdeskTicketSla,
  features: [
    { icon: "ph-envelope-simple", title: "Tickets by email or portal", body: "A customer writes to your support address or uses the portal, and a ticket is created. Replies stay on the same ticket." },
    { icon: "ph-user-focus", title: "Assignment", body: "Each ticket has one owner, and you can reassign it to a colleague. Nobody has to guess who is dealing with a request." },
    { icon: "ph-timer", title: "SLA timers", body: "Set the time to first reply and the time to resolve. A running timer on every ticket shows what is due and what is late." },
    { icon: "ph-desktop", title: "Customer portal", body: "Customers sign in to raise a ticket, follow its progress and see their earlier requests." },
    { icon: "ph-scroll", title: "Ticket history", body: "Every reply, note, assignment and status change is recorded in order, so anyone can pick up a ticket." },
    { icon: "ph-plugs-connected", title: "One app, one sign-in", body: "The helpdesk sits on the same Svasamm One app as your other modules, with one sign-in for your team." },
  ],
  builtFor: ["Small support teams", "Software and IT service firms", "Manufacturers with after-sales support", "Internal IT and facilities desks"],
  resources: {
    title: "More Svasamm pages",
    intro: "The other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr",
    columns: OTHER_PAGES.columns,
  },
  guide: {
    title: "Choosing helpdesk software",
    sections: [
      p("What helpdesk software does", "A help desk ticketing system turns each customer request into a ticket. A ticket has an owner, a status, a due time and a record of everything said. That replaces a shared inbox, where two people answer the same email and a third request is never answered. For a manager, the ticket list answers the questions that matter: what is open, who has it, what is late, and how long we usually take."),
      { type: "table", h: "What Svasamm's helpdesk covers", cols: ["Part", "What it does"], rows: [
        ["Tickets by email or portal", "A customer writes to your support address or uses the portal, and a ticket is created. Replies stay on the same ticket."],
        ["Assignment", "Each ticket has one owner and can be handed to a colleague, so nobody has to guess who is dealing with a request."],
        ["SLA timers", "A target for the first reply and for the fix, with a running timer on every ticket that shows what is due and what is late."],
        ["Customer portal", "Customers sign in to raise a ticket, follow its progress and see their earlier requests."],
        ["Ticket history", "Every reply, note, assignment and status change in order, so anyone can pick up a ticket."],
      ] },
      { type: "table", h: "A simple set of service levels to start with", cols: ["Priority", "First response", "Resolution target"], rows: [
        ["Urgent: work has stopped", "30 minutes", "4 working hours"],
        ["High: work is slowed", "2 hours", "1 working day"],
        ["Normal: a request or a question", "1 working day", "3 working days"],
        ["Low: a suggestion", "2 working days", "When planned"],
      ] },
      p("What an SLA is, and why the timer matters", "SLA stands for service level agreement. In a help desk it is a promise about time: for example, a first reply within four working hours and a fix within two working days. A promise only means something if someone can see whether it is being kept. The timer on each ticket does that. The agent sees how long is left. The manager sees the tickets that are about to miss their time, while there is still time to act."),
      p("Who it is for", "It suits a support team of two to fifty people: a software or IT services firm, a manufacturer with an after-sales team, a facilities or internal IT desk. It does the core of a help desk well, and leaves out what a small team rarely uses."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For the helpdesk, we set up your support email address, your ticket categories, your SLA targets with your working hours and holidays, and your customer portal. We import your existing customer list."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you"], rows: [
        ["Support address and categories", "Your support email address and five or six ticket categories that match how your team is organised."],
        ["Priorities and SLA targets", "Three or four priorities, each with its own first-reply and resolution time."],
        ["Working hours and holidays", "The days and hours your SLA clocks run, with your public holidays, so a ticket is not late over a weekend your country does not work. The working week differs by country."],
        ["Customer portal", "The portal your customers sign in to, with your customers brought in from a spreadsheet."],
        ["Time zone and support", "Support hours agreed with you, in your time zone, answered by the team that set you up."],
      ] },
      { type: "table", h: "A shared inbox, or a ticketing system", cols: ["", "Shared inbox", "Svasamm's helpdesk"], rows: [
        ["Who is dealing with it", "Whoever replied first, or nobody", "One named owner on every ticket"],
        ["How late it is", "Found out when the customer chases", "A running SLA timer on every ticket"],
        ["The customer's view", "Waits for a reply", "Signs in to the portal and sees the ticket's progress"],
        ["What was said", "Spread over several threads", "Every reply, note and change on one timeline"],
        ["Handing it over", "Forwarded with a note", "Reassigned, with the whole history"],
        ["The manager's view", "Ask each agent", "Open tickets, owners and the ones about to be late"],
      ] },
      p("What to watch every week", "Three numbers tell you whether the desk is healthy: tickets that breached their service level, tickets open longer than a week, and the share of tickets solved at first contact. When breaches rise, look at the queue, not the agent. Most breaches come from tickets that sat unassigned."),
      { type: "list", h: "What to ask in any helpdesk demo", items: [
        "Send an email to the support address. Does a ticket appear, and does your reply stay on it?",
        "Raise a ticket from the customer portal and follow it as the customer would.",
        "Assign it, then reassign it. Is the history kept?",
        "Set a first-reply time of two hours. Where do you see which tickets are about to miss it?",
        "Close a ticket and open it again from the customer's side. What does the record show?",
      ] },
      p("Choosing categories and priorities", "Start with few ticket categories, five or six that match how your team is organised, and three or four priorities with a different service level for each. A long list of categories makes agents guess and makes the reports useless. After a month, look at the tickets that landed under the wrong category and merge or rename them. We set up your first categories and priorities with you, and they are yours to change."),
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is helpdesk software?", a: "Helpdesk software turns each customer request into a ticket with an owner, a status and a due time, so requests are answered in order and nothing is lost in a shared inbox." },
    { q: "What does the Svasamm helpdesk include?", a: "Tickets by email or portal, assignment, SLA timers, a customer portal and the full history of each ticket." },
    { q: "How do SLA timers work?", a: "You set a time for the first reply and a time to resolve. Each ticket shows a running timer, so agents and managers see what is due and what is late." },
    { q: "Can customers see their tickets?", a: "Yes. Customers sign in to the portal to raise a ticket, follow its progress and see their earlier requests." },
    { q: "Can it use our support email address?", a: "Yes. Requests that arrive at your support address become tickets, and replies stay on the same ticket." },
    { q: "Can a ticket be handed to a colleague?", a: "Yes. Each ticket has one owner and can be reassigned, and the whole history stays with it." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian businesses use the same app. Read the [India helpdesk page](/pages/service-desk.html)." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and team size, and we reply with a quotation." },
  ],
  cta: { title: "See the helpdesk with your own SLA", body: "Tell us how your team handles requests today. We show you the helpdesk set up the same way, and send pricing in your currency.", primary: "Book a demo", secondary: "Get quote" },
});

// ---------------------------------------------------------------- Projects and timesheets
// Claims: T4Suite's practice core (svasamm-platform modules/t4suite): clients, jobs and recurring
// jobs, tasks and deadlines, team workload, time tracking, documents per client, a client portal,
// billing from completed work, dashboards. Written for any service business; T4Suite is the
// accountants' edition on its own site. No India page pairs with it (x-default and en alone).
const PROJECTS = build("project-management-software", {
  title: "Project Management and Timesheet Software | Svasamm",
  description: "Project management and timesheet software for service firms: clients, jobs, recurring work, deadlines, team workload, time tracking and billing from completed work.",
  ld: ["Project management and timesheet software", "Project Management Software", "Clients, jobs and recurring jobs, tasks and deadlines, team workload, time tracking, a client portal and billing from completed work.", "Project management software"],
  name: "Project management software",
  badge: "Projects and timesheets · for any country",
  tagline: "Project management and timesheet software for service firms",
  blurb: "Every client, every job and every hour in one place. Your team sees what is due, you see who is overloaded, and completed work turns into a bill.",
  ctaPrimary: "Get quote",
  heroScreen: SCREENS.clientsAgeing,
  featuresTitle: "From the client's request to the bill",
  features: [
    { icon: "ph-address-book", title: "Clients and jobs", body: "Each client has its jobs, its contacts and its documents on one page. A job has an owner, a due date and its tasks." },
    { icon: "ph-arrows-clockwise", title: "Recurring jobs", body: "Work that comes back every month, quarter or year is created on its own schedule, so nobody has to remember it." },
    { icon: "ph-calendar-check", title: "Tasks and deadlines", body: "Every task has a person and a date. What is due this week and what is already late are one click away." },
    { icon: "ph-users-three", title: "Team workload", body: "See how much open work each person carries before you hand them more." },
    { icon: "ph-timer", title: "Time tracking", body: "Your team records time against the client and the job, so you know what each job really cost." },
    { icon: "ph-receipt", title: "Billing from completed work", body: "Completed jobs and recorded time become a bill, with your country's tax set up during onboarding." },
  ],
  builtFor: ["Agencies and studios", "Consultancies", "Engineering and IT services firms", "Accounting and compliance firms"],
  resources: {
    title: "More pages",
    intro: "The accountants' edition has its own site, and the other Svasamm pages serve businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "For accounting firms", icon: "ph-calculator", links: [
          { title: "T4Suite: practice management for accounting and compliance firms", href: "https://t4suite.com" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing project management software for a service firm",
    sections: [
      p("What a service firm needs from it", "A service firm sells time and finished work. The questions that matter are simple: what is due, who is doing it, how long it took, and whether it has been billed. Project management software answers them from one record, so the answer does not depend on who you ask or which spreadsheet is current."),
      { type: "table", h: "What Svasamm's project management covers", cols: ["Part", "What it does"], rows: [
        ["Clients", "One page per client with its contacts, its jobs and its documents."],
        ["Jobs and recurring jobs", "One-off work and work that repeats every month, quarter or year on its own schedule, each with an owner and a due date."],
        ["Tasks and deadlines", "Each task has a person and a date, and late work shows up on its own."],
        ["Team workload", "Open work per person, so work is shared out fairly before you hand someone more."],
        ["Time tracking", "Time recorded against the client and the job, so you know what each job really cost."],
        ["Documents per client", "The files for each client kept with the client, not in someone's inbox."],
        ["A client portal", "Clients see their own work and share documents with you."],
        ["Billing and dashboards", "Completed work and recorded time become a bill, and the dashboard shows what is due, late and unbilled."],
      ] },
      p("Built in an accounting practice, written for any service business", "This core was first built as T4Suite for accounting and compliance firms, which run hundreds of recurring deadlines a year for many clients. The same core suits any firm that does work for clients on a schedule: agencies, consultancies, engineering and IT services firms. If you run an accounting firm, T4Suite at t4suite.com is the edition made for you."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For project management, we load your clients and open jobs, set up your recurring work and your team, and set your billing up with your country's tax and currency."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your bills and reports in your currency.", "Each country bills in its own."],
        ["Tax on your bills", "VAT, GST or sales tax on each bill line, with your rates.", "Rates and what is taxable are set by each country."],
        ["E-invoicing route", "How your bills reach the e-invoicing system your country uses, if it has one, and by which date. Agreed with you before go-live.", "Some countries require e-invoices, some are phasing them in."],
        ["Working week and holidays", "Your week and public holidays, so deadlines and workload fall on working days.", "The working week is Monday to Friday in some countries and Sunday to Thursday in others."],
        ["Your clients and open jobs", "Your clients and jobs in progress, loaded with you, and your recurring work set up on its schedule.", "Every firm's work is its own."],
        ["Time zone and support", "Support hours agreed with you, in your time zone.", "Your day is not ours."],
      ] },
      p("Who it is for", "It suits a service firm of about five to a few hundred people that sells time and finished work: an agency or studio, a consultancy, an engineering or IT services firm, an accounting or compliance practice. It is not aimed at construction programmes with thousands of linked activities or at software teams who plan in sprints. If that is you, we say so on the first call."),
      { type: "list", h: "What to ask in any project management demo", items: [
        "Open one client and see its jobs, contacts and documents on one page.",
        "Create a job that repeats every month. When does the next one appear, and who owns it?",
        "Record two hours against a job. Where does the cost show up?",
        "Open the team workload. Who is carrying the most open work today?",
        "Turn a completed job into a bill. Does it carry your country's tax on each line?",
        "Ask what a client sees in the portal, and what they can send you.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is project management software for a service firm?", a: "It is one place for your clients, jobs, tasks, deadlines and time, so you know what is due, who is doing it, what it cost and whether it has been billed." },
    { q: "Does it track time?", a: "Yes. Your team records time against the client and the job, and the time feeds the job's cost and the bill." },
    { q: "Can it create work that repeats every month?", a: "Yes. Recurring jobs are created on their own schedule, monthly, quarterly or yearly, each with its owner and due date." },
    { q: "Can our clients see their work?", a: "Yes. A client portal lets each client see their own work and share documents with you." },
    { q: "Does billing carry my country's tax?", a: "Yes. Completed work and recorded time become a bill, with your country's tax and currency set up during onboarding. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Is there an edition for accounting firms?", a: "Yes. T4Suite, at t4suite.com, is the edition made for accounting and compliance firms." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian service firms use the same app, with billing set up with GST during onboarding. T4Suite, at t4suite.com, is the edition made for accounting and compliance firms." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and team size, and we reply with a quotation." },
  ],
  cta: { title: "Get project management pricing in your currency", body: "Tell us what kind of work your firm does and how many people do it. We reply with a quotation.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- Food manufacturing
// Claims: Millingo's milling core (svasamm-platform modules/millingo), generalised, 2 Dec 2026:
// gate (weigh twice at your weighbridge, gate sample, bench quality check), mill/batch.go (a batch
// moves scheduled -> drying -> pre-QC -> milling -> post-QC -> second-person approval -> packing,
// with expected and actual outputs), mill/stock.go (by-products credited against the main product's
// cost), market/dispatch.go (order, loading weighed, dispatch), the books in Svasamm Finance.
// Left out as mill-specific or not built: CMR/levy, gunny, fortification, recipes and bills of
// material, expiry dates, recall traceability.
const FOOD = build("food-manufacturing-software", {
  title: "Food Manufacturing Software and Food ERP for FMCG | Svasamm",
  description: "Food manufacturing software and food ERP for food processors and FMCG makers: intake, batches, yield, stock by warehouse, purchase, dispatch and the books.",
  ld: ["Food manufacturing software", "Food ERP Software", "Intake with weighbridge and quality checks, batches through stages, yield and by-products, stock, dispatch and the books.", "Food manufacturing software"],
  name: "Food manufacturing software",
  badge: "Food ERP and FMCG · for any country",
  tagline: "Food manufacturing software, from the weighbridge to the books",
  blurb: "One food ERP for what comes in at the gate, what happens on the floor and what goes out on the lorry, with the books kept as you work.",
  ctaPrimary: "Get quote",
  featuresTitle: "The whole plant on one system",
  features: [
    { icon: "ph-truck", title: "Intake at the gate", body: "A lorry is weighed in loaded and out empty at your weighbridge. A sample is taken at the gate and checked at the bench before the load is accepted." },
    { icon: "ph-flow-arrow", title: "Batches through stages", body: "Each batch is scheduled, checked before and after processing, approved by a second person, and packed. The board shows where every batch is." },
    { icon: "ph-chart-bar", title: "Yield and by-products", body: "Each batch records what came out against what was expected. By-products are valued and reduce the cost of the main product." },
    { icon: "ph-warehouse", title: "Raw material and finished goods", body: "Stock of what came in and what was made, by place, valued in the books as it moves." },
    { icon: "ph-package", title: "Dispatch", body: "From the order to the loaded lorry, with the load weighed before it leaves." },
    { icon: "ph-book-open", title: "The books underneath", body: "Every receipt, batch and dispatch posts to the books, so the trial balance is ready when the month ends." },
  ],
  builtFor: ["Grain and rice mills", "Food processors", "Packaged food and FMCG makers", "Makers who buy produce by the lorry", "Plants with a weighbridge and a lab"],
  resources: {
    title: "Guides and more pages",
    intro: "Svasamm's guides to running a mill, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Food and mills", icon: "ph-grains", links: [
          { title: "Millingo: software for grain and rice mills", href: "/pages/millingo.html" },
          { title: "Flour mill business: yield, FSSAI and GST (India)", href: "/pages/flour-mill-business.html" },
          { title: "Poha mill business (India)", href: "/pages/poha-mill-business.html" },
          { title: "Jaggery plant: process, yield, cost and GST (India)", href: "/pages/jaggery-plant.html" },
          { title: "ERP for the food industry (India)", href: "/pages/erp-for-food-industry.html" },
          { title: "Manufacturing ERP software", href: "/manufacturing-erp-software" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing food manufacturing software",
    sections: [
      p("What food manufacturing software has to do", "A food plant buys a raw material whose weight and quality vary with every load, turns it into a main product and by-products, and sells both. The software has to know what arrived, what it was worth, what came out of each batch, and where the stock is now. If those four facts live in four places, nobody can say what a batch earned until long after it was sold."),
      { type: "table", h: "Modules of Svasamm One for a food plant", cols: ["Module", "What it does", "Where it stands"], rows: [
        ["Gate and weighbridge", "Every lorry weighed in loaded and out empty at your weighbridge. A sample is taken at the gate and checked at the bench before the load is accepted. The net weight goes straight into the purchase.", "Ready, from Millingo"],
        ["Batches", "Each batch is scheduled, checked before and after processing, approved by a second person and packed, with expected and actual outputs.", "Ready, from Millingo"],
        ["Yield and by-products", "What came out of each batch against what was expected. By-products are valued and credited against the main product's cost.", "Ready, from Millingo"],
        ["Purchase", "Indent, purchase order and goods received, the bill matched three ways, each supplier rated from what they delivered.", "Ready from day one"],
        ["Stores", "Stock by warehouse at moving-average cost, issues to the floor, transfers, stock counts and reorder levels.", "Ready from day one"],
        ["Dispatch and billing", "Order, loading weighed, the lorry sent, and the invoice with your country's tax on every line.", "Ready from day one"],
        ["Accounts", "Ledger, cost centres and budgets, with every receipt, batch and dispatch posting as it happens, and a month lock.", "Ready from day one"],
        ["People and payroll", "Punches from a machine or phone, shifts, overtime and contract labour, with payroll set up for your country.", "Ready from day one"],
        ["Your own recipes and process steps", "Your stages, yields and batch costing, mapped to how your floor really runs.", "Set up for your plant during onboarding"],
      ] },
      p("Where it comes from", "This is the core of Millingo, Svasamm's software for grain and rice mills, where it runs the gate, the floor and the books every day. The stages of a batch are a grain mill's today: drying where needed, a check before milling, milling, a check after, approval and packing. If your process has different stages, describe it on the first call and we tell you plainly how it fits."),
      p("FMCG and packaged food", "A maker of packaged goods, such as biscuits, snacks, beverages or staples in retail packs, runs on the same base as a grain mill: raw material and packing material bought against a purchase order, stored by warehouse at moving-average cost, issued to the floor, and finished goods held by warehouse and moved between them by a transfer. Each production run can be a cost centre, so the cost of a batch is the material and packing charged to it. Dispatch goes with an invoice that carries your country's tax on every line, and the books follow every step. Svasamm One does not track expiry dates or trace recalls today. For a brand that sells through distributors, see the [Svasamm DMS page](/pages/dms.html)."),
      p("Specific pages", "Under this page are the more specific ones. For rice mills, read [Millingo](/pages/millingo.html). For the flour, poha and jaggery trades in India, read the guides on a [flour mill business](/pages/flour-mill-business.html), a [poha mill business](/pages/poha-mill-business.html) and a [jaggery plant](/pages/jaggery-plant.html), and the page on [ERP for the food industry](/pages/erp-for-food-industry.html). For metal and engineering makers, see [manufacturing ERP software](/manufacturing-erp-software)."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a food plant, we set up your materials and products, your weighbridge and quality checks, your stock places, your tax and currency, and your opening stock and balances."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your books, purchases of produce and invoices in your currency.", "Each country trades in its own."],
        ["Tax", "VAT, GST or sales tax on every invoice and bill line, with the rates for your goods, and the figures for your return from the books.", "Rates and what is exempt, such as basic foods, differ by country."],
        ["E-invoicing route", "How your invoices reach the system your country uses, and the date you must be ready by. Agreed with you before go-live.", "Some countries require e-invoices, some are phasing them in."],
        ["Payroll rules", "Contributions, deductions and payslip for your staff and your contract labour, with your accountant.", "Social contributions and pay tax differ everywhere."],
        ["Working week and shifts", "Your week, your shift pattern and public holidays, so overtime follows your own calendar.", "The working week differs by country."],
        ["Food-safety licences", "Svasamm One does not apply for or renew a licence. Those stay between your plant and your food regulator.", "Each country has its own food authority and rules."],
        ["Time zone and support", "Support hours agreed with you, in your time zone.", "Your day is not ours."],
      ] },
      { type: "list", h: "What to ask in any food ERP demo", items: [
        "Weigh a lorry in loaded and out empty. Which weight does the purchase use?",
        "Reject a load at the bench check. What does the record show, and what is paid?",
        "Follow one batch from schedule to packing. Who approves it, and where do you see the yield against what was expected?",
        "Sell the by-product. Where does its value appear in the cost of the main product?",
        "Dispatch a load and see the weighbridge slip, the invoice and the stock move together.",
        "Open the trial balance after a day's work. Which entries came from the gate and the floor, and which were typed?",
        "Describe your own process. Ask which steps are ready and which are set up for your plant.",
      ] },
      p("In India", "Indian food plants get the same system with GST on every invoice line as standard, and PF, ESI, professional tax and TDS in payroll. Rice mills run on Millingo, with the CMR delivery to the government. Read the [India food ERP page](/pages/erp-for-food-industry.html), or the guides on [flour](/pages/flour-mill-business.html), [poha](/pages/poha-mill-business.html) and [jaggery](/pages/jaggery-plant.html)."),
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is food manufacturing software?", a: "It is one system for a food plant's intake, batches, yield, stock, dispatch and books, so each figure is entered once and the cost of every batch is known." },
    { q: "Does it work with our weighbridge?", a: "Yes. A lorry is weighed in loaded and out empty, and the net weight is the one the books use." },
    { q: "How are yield and by-products handled?", a: "Each batch records its outputs against what was expected, main product and by-products. By-products are valued and their value is deducted from the cost of the main product." },
    { q: "Is it food ERP for FMCG makers too?", a: "Yes, for what a packaged-goods maker buys, stores, makes, dispatches and books: purchase, stock by warehouse, batches as cost centres, invoices and the books. It does not track expiry dates or trace recalls today." },
    { q: "Is it only for rice mills?", a: "It was built for grain and rice mills, and that is where it runs today. If you make something else, tell us your process on the first call and we say plainly how it fits." },
    { q: "Will it follow my country's tax and food rules?", a: "Your currency, tax and payroll are set up for your country during onboarding. E-invoicing and statutory filing are arranged with a local partner on request. Food-safety licences stay between your plant and your food regulator. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian food plants get GST on every invoice line, set up as standard, and rice mills run on Millingo. Read the [India food ERP page](/pages/erp-for-food-industry.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. How much it costs: pricing in your currency on request, with a quotation after you tell us your country and plant size." },
  ],
  cta: { title: "Get food ERP pricing in your currency", body: "Tell us what you make and how material reaches you. We reply with a quotation and the date we can start.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- Industry pages (2 Dec 2026)
// Two pages written for a measured search (web-dev docs/overseas/industry-keywords.md), each claiming
// only what the modules do today (grep-checked in svasamm-platform, 2 Dec 2026):
//  - Construction: materials (indent, purchase order, goods received, three-way match, moving-average
//    stock, issues to a cost centre, transfers, counts); books (cost centres, budgets, month lock, fixed
//    assets register); hr/attendance (phone punch judged against a place's geofence, machine punches,
//    shifts, overtime, contract labour records, payroll); t4suite (jobs, tasks, time logged, workload).
//    Left out, not in code: estimating, bills of quantities, BIM or drawings, scheduling, subcontractor
//    running bills and retention.
//  - Transport: modules/mileos (trip/trip.go round trip with cash handed over and odometers, loads with
//    freight, agents, road costs, diesel fills, settlement, profit, upkeep.go, loan.go, reminders.go,
//    salary.go; drafts/ khata page photo read into a draft the owner confirms; photos/; driver sign-in
//    and photos, migrations 0028-0030) plus books, materials, hr. Left out, not in code: GPS or any
//    tracking, telematics, route planning, freight marketplace, e-way bill generation.
const CONSTRUCTION = build("construction-erp-software", {
  title: "Construction ERP Software for Contractors | Svasamm",
  description: "Construction ERP software for contractors: purchase and stores for each site, labour attendance and payroll, and books with cost centres for each project.",
  ld: ["Construction ERP software", "Construction ERP Software", "Purchase and stores for each site, jobs and timesheets, labour attendance and payroll, and the books with cost centres and budgets.", "Construction ERP software"],
  name: "Construction ERP software",
  badge: "Construction ERP · for any country",
  tagline: "Construction ERP software for contractors, from the site store to the books",
  blurb: "One system for what a contractor buys, what sits in each site store, who worked on site and what each project cost, with the books kept as you work.",
  ctaPrimary: "Get quote",
  featuresTitle: "The money and the people behind every site",
  features: [
    { icon: "ph-shopping-cart", title: "Purchase for each site", body: "A site raises an indent, the office turns it into a purchase order, and the store receives against it. The supplier's bill is matched to the order and the receipt before it is paid." },
    { icon: "ph-warehouse", title: "Stores at each site", body: "Each site store holds its own stock at moving-average cost. Issue material to a cost centre, move it between stores, count it and see what is running low." },
    { icon: "ph-clock", title: "Labour attendance", body: "Workers punch from a phone at a place you set up, such as a site, or from a biometric machine, or a supervisor enters the day. Shifts and overtime follow the punches." },
    { icon: "ph-money", title: "Payroll for staff and labour", body: "Your engineers, supervisors and office staff, and your contract labour, on one attendance record, with payroll set up for your country's rules." },
    { icon: "ph-book-open", title: "Cost centres and budgets", body: "Open a cost centre for each project. Purchases and issues are charged to it, and a budget watches the spend." },
    { icon: "ph-timer", title: "Jobs and timesheets", body: "Each job has an owner, tasks and a due date. Your team records time against the job, so you see what the work took." },
  ],
  builtFor: ["Building and civil contractors", "Fit-out and interior contractors", "Electrical and mechanical contractors", "Developers with their own site stores"],
  resources: {
    title: "Guides and more pages",
    intro: "Svasamm's guides to purchase, stock and the books, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Purchase, stock and the books", icon: "ph-warehouse", links: [
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
          { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
          { title: "Consulting ERP software for professional services firms", href: "/consulting-erp-software" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing construction management software for a contractor",
    sections: [
      p("What a contractor needs from it", "A contractor spends money in many places at once: cement bought for one site, labour paid for another. The question every owner asks is what each project has cost so far. Construction ERP software answers it by recording each purchase, each issue from a store and each day of labour once, against the project it belongs to."),
      p("Construction management software, and where Svasamm stops", "Some people who search for construction management software want estimating, drawings, BIM or a programme of linked activities. Svasamm One does none of those, and a contractor who needs them keeps the tool made for them. It runs what every contractor shares: purchase, stores, labour, payroll and the books."),
      { type: "table", h: "Modules of Svasamm One for a contractor", cols: ["Module", "What it does", "Where it stands"], rows: [
        ["Purchase", "Indent, purchase order and goods received, with approvals and a budget check. The bill is matched three ways, order, receipt and bill, before it is paid.", "Ready from day one"],
        ["Stores", "Stock by warehouse at moving-average cost, so each site store has its own stock. Issues charged to a cost centre, transfers between stores, stock counts and reorder levels.", "Ready from day one"],
        ["Accounts", "Ledger with receivables and payables, cost centres and budgets, trial balance, profit and loss, and a month lock once a period is closed.", "Ready from day one"],
        ["Fixed assets", "Your plant and machinery in a register with its depreciation, and spares issued to a machine.", "Ready from day one"],
        ["Attendance", "Punches from a phone at a place you set up, from a biometric machine or by a supervisor, judged against the shift. Overtime is worked out from the punches.", "Ready from day one"],
        ["Payroll", "Salaries for your staff and pay for contract labour, with payslips, set up for your country.", "Set up for your country during onboarding"],
        ["Jobs and timesheets", "Jobs with an owner, tasks and a due date, and time recorded against each job. This is the practice core of T4Suite.", "Ready from day one"],
        ["Your projects as cost centres", "A cost centre for each project, site or contract, and the purchases and issues charged to it.", "Set up for your firm during onboarding"],
      ] },
      p("Construction accounting software and project costing", "Construction accounting software is the same ledger, kept by project. In Svasamm One every purchase bill, issue from a store and payroll run posts to the books as it happens. When each project has a cost centre, its cost is the sum of what was charged to it, with nothing retyped from site sheets at month end."),
      p("Contractor management software: who is on site", "A contractor's workforce is a mix of salaried staff and contract labour who may have no phone login. Svasamm One keeps a record for each person, with or without a login. Attendance is judged against the place and the shift, and payroll reads the same attendance, so the days you pay are the days that were worked."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a contractor, we set up your sites and projects as cost centres, your stores, your materials and suppliers, your staff and labour, and your opening stock and balances."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your books, purchases and invoices in your currency.", "Each country trades in its own."],
        ["Tax", "VAT, GST or sales tax on each purchase and invoice line, with the rates for your materials and services.", "Rates and what is taxable are set by each country."],
        ["E-invoicing route", "How your invoices reach the system your country uses, if it has one, and the date you must be ready by. Agreed with you before go-live.", "Some countries require e-invoices, some are phasing them in."],
        ["Payroll rules", "Contributions, deductions and payslip for your staff and your contract labour, with your accountant.", "Social contributions and pay tax differ everywhere."],
        ["Working week and shifts", "Your week, your site shifts and public holidays, so overtime follows your own calendar.", "The working week differs by country."],
        ["Your sites and projects", "Each site or project as a cost centre, with its store, and the budgets you want watched.", "Every contractor splits its work in its own way."],
        ["Time zone and support", "Support hours agreed with you, in your time zone.", "Your day is not ours."],
      ] },
      p("In India", "Indian contractors get the same system with GST on every invoice and purchase line as standard, and PF, ESI, professional tax and TDS in payroll. TDS deducted by a client from a receipt is recorded against it. Read the page for [Consulting ERP software](/consulting-erp-software), or the [India ERP page](/pages/erp.html) for the detail."),
      p("Who it is for", "It suits a contractor of about ten to a few hundred people with several sites and its own site stores: a building or civil contractor, a fit-out firm, an electrical or mechanical contractor."),
      { type: "list", h: "What to ask in any construction ERP demo", items: [
        "Raise an indent from a site, turn it into a purchase order and receive part of it. How much is still open on the order?",
        "Receive material at one site store and transfer part of it to another. What does each store hold, and at what cost?",
        "Issue material to a project. Which cost centre is charged, and who typed the cost?",
        "Punch a worker in from a phone at a site. What happens if the punch is from somewhere else?",
        "Run payroll for a month. Do the days paid match the attendance?",
        "Open the trial balance. Which entries came from stores and payroll, and which were typed?",
        "Describe how you bill a client by stage and pay a subcontractor. Ask which steps are ready and which are set up for your firm.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is construction ERP software?", a: "It is one system for a contractor's purchase, site stores, labour, payroll and books, so each cost is entered once against the project it belongs to." },
    { q: "Can it keep a separate store for each site?", a: "Yes. Each warehouse is its own place with its own stock at moving-average cost, in one set of books. Material moves between stores by a transfer." },
    { q: "Can we see the cost of each project?", a: "Yes, when each project has a cost centre. Purchases and issues from stores are charged to it as they happen, and the books report by cost centre." },
    { q: "Does it do estimating, drawings or scheduling?", a: "No. It does not do estimating, bills of quantities, BIM or drawings, or programme scheduling. It runs purchase, stores, labour, payroll and the books." },
    { q: "Can it track attendance of labour on site?", a: "Yes. Workers punch from a phone at a place you set up, or from a biometric machine, or a supervisor enters the day. Contract labour has a record without a login." },
    { q: "Will it follow my country's tax and labour rules?", a: "Your currency, tax and payroll rules are set up for your country during onboarding. E-invoicing and statutory filing are arranged with a local partner on request. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian contractors get GST on every invoice and purchase line as standard, and PF, ESI, professional tax and TDS in payroll. Read the [India ERP page](/pages/erp.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. How much it costs: pricing in your currency on request, with a quotation after you tell us your country and team size." },
  ],
  cta: { title: "Get construction ERP pricing in your currency", body: "Tell us how many sites you run and how many people work on them. We reply with a quotation and the date we can start.", primary: "Get quote", secondary: "Book a demo" },
});

const TRANSPORT = build("transport-management-software", {
  title: "Transport Management System for Trucking | Svasamm",
  description: "Transport management system for operators with their own trucks: trips, vehicles, drivers' ledger, diesel, upkeep, payroll and books in a transport ERP.",
  ld: ["Transport management software", "Transport ERP Software", "Trips, vehicles, drivers' ledger, diesel fills, upkeep, reminders, payroll, purchase and stores, and the books.", "Transport management software"],
  name: "Transport management software",
  badge: "Transport ERP · for any country",
  tagline: "A transport management system for operators who run their own trucks",
  blurb: "One system for each trip, each truck and each driver's account, with diesel, upkeep, pay and the books kept as you work.",
  ctaPrimary: "Get quote",
  featuresTitle: "From the truck leaving to the trip settled",
  features: [
    { icon: "ph-truck", title: "Trips from base to base", body: "A trip is opened with the cash handed to the driver and the starting odometer, loads are booked onto it, and it is settled when the truck is back." },
    { icon: "ph-notebook", title: "The driver's ledger", body: "What the driver was given and what he spent is one account per trip. A photographed page of his ledger is read into a draft that you confirm." },
    { icon: "ph-gas-pump", title: "Diesel and road costs", body: "Each diesel fill and each road cost is a line on the trip, so the cost of the trip is the sum of its lines." },
    { icon: "ph-chart-bar", title: "Profit for each trip and truck", body: "A trip's profit is its freight less diesel, road costs and the crew's pay. A truck's month adds its service and tyre spend." },
    { icon: "ph-wrench", title: "Upkeep and reminders", body: "Service, tyre changes, renewals of papers, loan instalments and toll-tag top-ups on each truck, with a reminder before a paper or instalment falls due." },
    { icon: "ph-book-open", title: "The books underneath", body: "Trips, purchases, stores and payroll post to the books, so the trial balance is ready when the month ends." },
  ],
  builtFor: ["Transport operators with their own trucks", "Small and mid fleets of trucks", "Owners who settle each trip with the driver", "Operators who book loads through agents"],
  resources: {
    title: "Guides and more pages",
    intro: "Svasamm's guides to purchase, stock and the books, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Stock, purchase and the books", icon: "ph-warehouse", links: [
          { title: "Distribution management software", href: "/distribution-management-software" },
          { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing a transport management system",
    sections: [
      p("What is a transport management system?", "A transport management system, or TMS, is software that records how goods move by road: the trips, the vehicles, the drivers and what each trip cost and earned. A large TMS also plans routes and books freight with carriers. A small or mid operator who owns its trucks mostly needs the first half: what each trip earned after diesel, tolls and pay."),
      p("What Svasamm covers, and where it stops", "Svasamm One covers the records of an operator with its own trucks: trips, vehicles, drivers, costs, upkeep, pay and the books. It does not track vehicles by GPS, supply telematics, plan routes, run a freight marketplace or generate transport permits. If you search for fleet management software to see trucks on a map, this is not that tool. If you search for the system that tells you what each truck earned, it is."),
      { type: "table", h: "Modules of Svasamm One for a transport operator", cols: ["Module", "What it does", "Where it stands"], rows: [
        ["Trips", "A round trip from base to base, opened with the cash handed over and the starting odometer, with loads booked onto it and settled when the truck is back. A settled trip takes only corrections, and sign-off locks it.", "Ready, from Mileos"],
        ["Loads and agents", "The freight for each load, and what each agent owes you.", "Ready, from Mileos"],
        ["Diesel and road costs", "Each diesel fill, how it was paid, and each road cost as a labelled line on the trip.", "Ready, from Mileos"],
        ["Driver's ledger", "What the driver held and spent, and a photographed page of his ledger read into a draft that you confirm. Nothing posts until you do.", "Ready, from Mileos"],
        ["Vehicles", "Each truck with its loan and the days its instalment falls due.", "Ready, from Mileos"],
        ["Upkeep and reminders", "Service, tyre changes, renewals of papers, instalments and toll-tag top-ups, with a reminder ahead of a paper or an instalment.", "Ready, from Mileos"],
        ["Drivers and photos", "Drivers and helpers, a driver's own sign-in on his phone, the photos he sends, and a salary that counts from the day it changes.", "Ready, from Mileos"],
        ["Purchase and stores", "Indent, purchase order and goods received for spares and tyres, stock at moving-average cost, and spares issued to a truck kept in the fixed assets register.", "Ready from day one"],
        ["Accounts", "Ledger with cost centres and budgets, receivables and payables, trial balance, profit and loss, and a month lock.", "Ready from day one"],
        ["Attendance and payroll", "Attendance for office, workshop and yard staff, and payroll set up for your country.", "Ready from day one"],
        ["Your own way of settling", "Your trucks, drivers, agents and pumps loaded, and your approvals mapped to how you settle with drivers today.", "Set up for your firm during onboarding"],
      ] },
      p("Transport ERP and logistics ERP", "A transport ERP is the trip records and the books in one system, so a diesel fill entered on the trip is also a cost in the accounts. The purchase and stores part serves your own spares and materials. It is not a warehouse system for other people's goods, so a logistics ERP for that is a different tool."),
      p("Trip management software for the driver's account", "Most owners settle with a driver when the truck is back: cash given, diesel and tolls paid, what is left. Svasamm One keeps that account per trip. The driver signs in on his phone and sends photos, and the owner sees what the trip holds."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a transport operator, we set up your trucks and drivers, your agents and pumps, your charges and approvals, your tax and currency, and your opening balances."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your trips, costs and books in your currency.", "Each country trades in its own."],
        ["Tax", "VAT, GST or sales tax on each invoice and bill line, with the rates for transport services.", "Rates and what is taxable differ by country."],
        ["E-invoicing route", "How your invoices reach the system your country uses, if it has one, and the date you must be ready by. Agreed with you before go-live.", "Some countries require e-invoices, some are phasing them in."],
        ["Payroll rules", "Contributions, deductions and payslip for your drivers and staff, with your accountant.", "Social contributions and pay tax differ everywhere."],
        ["Papers of a truck", "The papers you record on each truck, such as insurance, fitness, permit and tax, each with its expiry date and a reminder ahead of it.", "Each country asks for its own papers."],
        ["Transport permits", "Svasamm One does not apply for a permit or generate one. Those stay between your firm and your transport authority.", "Each country has its own rules."],
        ["Time zone and support", "Support hours agreed with you, in your time zone.", "Your day is not ours."],
      ] },
      p("In India", "Indian operators get GST on every invoice line as standard, and PF, ESI, professional tax and TDS in payroll. The trip records speak the words an Indian owner uses: the freight on a load, the driver's khata, the toll-tag top-up. Read the page for [distribution management software](/distribution-management-software), or the [India ERP page](/pages/erp.html) for the detail."),
      p("Who it is for", "It suits an operator of about three to a few hundred trucks that owns them and settles each trip with a driver. It is not a freight-forwarding system or a tracking tool."),
      { type: "list", h: "What to ask in any transport management system demo", items: [
        "Open a trip. What cash was handed over, which loads are on it and what is still open?",
        "Add a diesel fill and a road cost. How does the trip's profit change, and who typed the total?",
        "Photograph a page of the driver's ledger. What do you see before anything posts?",
        "Open a truck. When is the next service, the next renewal of papers and the next instalment due?",
        "Settle a trip. What can still be changed afterwards, and by whom?",
        "Open the trial balance. Which entries came from trips and which were typed?",
        "Ask which parts are ready and which are set up for your firm.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is a transport management system?", a: "It is software that records how goods move by road: the trips, vehicles and drivers, and what each trip cost and earned. Svasamm's covers trips, drivers' accounts, diesel, upkeep, pay and the books for operators with their own trucks." },
    { q: "Does it track vehicles by GPS?", a: "No. It does not track vehicles, supply telematics or plan routes. It records trips, costs and upkeep." },
    { q: "Is it a transport ERP or a logistics ERP?", a: "It is a transport ERP for operators who run their own trucks: trips and drivers with purchase, stores, payroll and the books. It is not a warehouse system for other people's goods." },
    { q: "Does it work as fleet management software?", a: "It keeps the records of a fleet: each truck's trips, profit, service, tyres, papers and loan instalments. It does not show trucks on a map." },
    { q: "Can it keep a driver's ledger?", a: "Yes. Each trip carries what the driver was given and what he spent, and a photographed page of his ledger is read into a draft that you confirm before anything posts." },
    { q: "Will it follow my country's tax and payroll rules?", a: "Your currency, tax and payroll rules are set up for your country during onboarding. E-invoicing and statutory filing are arranged with a local partner on request. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian operators get GST on every invoice line as standard, and PF, ESI, professional tax and TDS in payroll. Read the [India ERP page](/pages/erp.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. How much it costs: pricing in your currency on request, with a quotation after you tell us your country and fleet size." },
  ],
  cta: { title: "Get transport ERP pricing in your currency", body: "Tell us how many trucks you run and how you settle with your drivers. We reply with a quotation and the date we can start.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- Country pages
// Each country page carries that country's own facts, from OFFICIAL sources only, read on
// 2 Dec 2026 and cited on the page. A fact we could not read on an official page is left out.
// Support hours: Mithun has not set hours abroad, so the pages say "agreed at onboarding".
const READ_ON = "2 Dec 2026";
const SUPPORT = "We agree support hours with you at onboarding, in your time zone, and a person from the team that set your system up answers.";
const sources = (rows: [string, string][]): Block => ({
  type: "table", h: "Official sources for the facts on this page",
  cols: ["Fact", "Official source", "Read on"],
  rows: rows.map(([fact, url]) => [fact, url, READ_ON]),
});

const AE = build("ae", {
  title: "ERP Software for the UAE: Factories and Trading | Svasamm",
  description: "ERP, HR and payroll software for UAE businesses: VAT at 5% set up during onboarding, e-invoicing and WPS payroll on request. Pricing in AED on request.",
  ld: ["Business software for the UAE", "Enterprise Resource Planning Software", "ERP, HR and payroll software for businesses in the United Arab Emirates, set up for VAT during onboarding, with e-invoicing and WPS on request.", "UAE"],
  name: "Svasamm for the UAE",
  badge: "United Arab Emirates",
  tagline: "ERP software for UAE factories, food makers and traders",
  blurb: "Purchase, stores, production, sales, accounts, HR and payroll on one system, set up during onboarding for UAE VAT, with e-invoicing and the Wage Protection System arranged on request. Pricing in AED on request.",
  ctaPrimary: "Get quote",
  featuresTitle: "Set up for the UAE during onboarding",
  features: [
    { icon: "ph-currency-circle-dollar", title: "AED and VAT at 5%", body: "Your books, invoices and reports in dirhams, with VAT at the standard 5% on every line and your VAT return figures from the books." },
    { icon: "ph-scales", title: "Corporate Tax", body: "Corporate Tax is 0% on taxable income up to AED 375,000 and 9% above it. Your chart of accounts is set up so the taxable profit can be read from the books." },
    { icon: "ph-file-text", title: "E-invoicing from 2027", body: "Businesses with revenue of AED 50 million or more go live on 1 January 2027, and the rest on 1 July 2027. Below AED 50 million, you must appoint your accredited service provider by 31 March 2027. We plan with you how your invoices reach your accredited service provider." },
    { icon: "ph-money", title: "Payroll and WPS", body: "Private-sector wages are paid through the Wage Protection System. Paying salaries through WPS via your bank or exchange house is arranged with a local partner on request." },
    { icon: "ph-calendar", title: "Your working week", body: "The federal government works Monday to Friday, with Saturday and Sunday off. Your own week, shifts and holidays are set up in attendance and payroll." },
    { icon: "ph-headset", title: "Support", body: SUPPORT },
  ],
  builtFor: ["Trading and distribution companies", "Manufacturers and food makers", "Service and project firms", "Businesses with staff on WPS payroll"],
  resources: { title: "Svasamm for any country", intro: "The product pages behind this one.", grid: "1fr 1fr", columns: OTHER_PAGES.columns },
  guide: {
    title: "Running your business software in the UAE",
    sections: [
      p("Who we serve in the UAE", "Small and mid-sized businesses that buy, stock, make or sell, and service firms that bill for their time: traders and distributors in the free zones and on the mainland, manufacturers and food makers, agencies and consultancies. If you run more than about ten people and your books, stores and payroll live in separate tools, Svasamm One brings them into one."),
      p("For a factory or a workshop in the UAE", "Fabrication shops, food plants, plastics and block makers share one worry: material is bought in one place, used in another, and nobody can say what a job really cost. In Svasamm One the material is received against its order, checked, issued to the job or batch, and joined there by the labour and the outside work. When the goods leave, the stock, the invoice with VAT and the customer's dues move together. The three businesses drawn above are worked step by step on the pages for [steel and fabrication](/steel-industry-erp-software), [food manufacturing](/food-manufacturing-software) and [distribution](/distribution-management-software)."),
      { type: "table", h: "UAE e-invoicing: the dates for your business", cols: ["Your yearly revenue", "Appoint an accredited service provider by", "Send e-invoices from"], rows: [
        ["AED 50 million or more", "Already due: ask us if you have not", "1 January 2027"],
        ["Below AED 50 million", "31 March 2027", "1 July 2027"],
      ] },
      { type: "list", h: "What we set up for you during onboarding", items: [
        { b: "Currency.", t: "AED as your base currency, with other currencies for import and export." },
        { b: "VAT.", t: "VAT at the 5% standard rate on your invoices and bills, and the figures your return needs." },
        { b: "Corporate Tax.", t: "A chart of accounts from which taxable income can be read: 0% up to AED 375,000, 9% above it." },
        { b: "E-invoicing.", t: "Sending invoices to the UAE e-invoicing system through your accredited service provider, arranged on request before your go-live date." },
        { b: "Payroll.", t: "Salaries, allowances and deductions. Paying through WPS is arranged on request." },
      ] },
      p("Support hours", SUPPORT),
      p("What it costs", "Pricing in your currency on request. Tell us your team size and what you need, and we send a quotation in AED."),
      sources([
        ["VAT standard rate 5%", "https://tax.gov.ae/en/taxes/vat.aspx (Federal Tax Authority)"],
        ["Corporate Tax 0% up to AED 375,000, 9% above; from financial years starting on or after 1 June 2023", "https://u.ae/en/information-and-services/finance-and-investment/taxation/corporate-tax (UAE Government portal)"],
        ["E-invoicing: revenue AED 50 million or more from 1 January 2027; others from 1 July 2027 (Ministerial Decision No. 244 of 2025, as amended)", "https://mof.gov.ae/en/news/ministry-of-finance-announces-the-issuance-of-two-ministerial-decisions-on-the-scope-of-obligations-and-the-timelines-for-implementing-the-electronic-invoicing-system-2/ (Ministry of Finance)"],
        ["Wages paid through the Wage Protection System", "https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/payment-of-wages (UAE Government portal; MOHRE)"],
        ["Federal working week Monday to Friday, weekend Saturday and Sunday", "https://u.ae/en/information-and-services/jobs/Sector-of-employment/working-in-uae-government-sector/working-hours-in-the-public-sector (UAE Government portal)"],
      ]),
    ],
  },
  faqs: [
    { q: "Does Svasamm handle UAE VAT?", a: "Yes. VAT at the 5% standard rate is set up on your invoices and bills during onboarding, and the figures for your VAT return come from the books." },
    { q: "Is it ready for UAE e-invoicing?", a: "Sending invoices to the UAE e-invoicing system is arranged with a local partner on request, through your accredited service provider, before your go-live date: 1 January 2027 for revenue of AED 50 million or more, 1 July 2027 for the rest." },
    { q: "When must a UAE business below AED 50 million be ready for e-invoicing?", a: "It must appoint an accredited service provider by 31 March 2027 and send e-invoices from 1 July 2027, as the Ministry of Finance has published." },
    { q: "Does it suit a factory in the UAE?", a: "Yes. Material is received, checked and issued to a job or batch, and the labour and outside work are added to it, so you see what each one cost. See the pages for [steel and fabrication](/steel-industry-erp-software) and [food manufacturing](/food-manufacturing-software)." },
    { q: "Can payroll pay salaries through WPS?", a: "Paying salaries through the Wage Protection System, via your bank or exchange house, is arranged with a local partner on request." },
    { q: "Can we work in AED?", a: "Yes. AED is your base currency, and other currencies can be used for imports and exports." },
    { q: "What are your support hours for the UAE?", a: "We agree support hours with you at onboarding, in your time zone." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Tell us your team size and we send a quotation in AED." },
  ],
  cta: { title: "Get quote", body: "Tell us what your UAE business does and how many people work in it. We reply with a quotation in AED.", primary: "Get quote", secondary: "Book a demo" },
});

const SA = build("sa", {
  title: "ERP and HR Software for Saudi Arabia | Svasamm",
  description: "ERP, HR and payroll software for Saudi businesses: VAT at 15% set up during onboarding, ZATCA e-invoicing (Fatoora) and GOSI on request. Pricing in SAR on request.",
  ld: ["Business software for Saudi Arabia", "Enterprise Resource Planning Software", "ERP, HR and payroll software for businesses in Saudi Arabia, set up for VAT during onboarding, with ZATCA e-invoicing and GOSI on request.", "Saudi Arabia"],
  name: "Svasamm for Saudi Arabia",
  badge: "Saudi Arabia",
  tagline: "ERP software for Saudi factories, contractors and traders",
  blurb: "Purchase, stores, production, sales, accounts, HR and payroll on one system, set up during onboarding for VAT at 15%, with ZATCA e-invoicing and GOSI arranged on request. Pricing in SAR on request.",
  ctaPrimary: "Get quote",
  featuresTitle: "Set up for Saudi Arabia during onboarding",
  features: [
    { icon: "ph-currency-circle-dollar", title: "SAR and VAT at 15%", body: "Your books, invoices and reports in riyals, with VAT at 15% on taxable goods and services, the rate since 1 July 2020." },
    { icon: "ph-file-text", title: "ZATCA e-invoicing", body: "Since the Generation phase (4 December 2021), invoices come from a compliant solution. In the Integration phase, ZATCA notifies each wave in advance. ZATCA e-invoicing is arranged with a local partner on request, for the phase you are in." },
    { icon: "ph-shield-check", title: "GOSI", body: "Employees are registered with GOSI and contributions are paid monthly. GOSI contributions for your Saudi and non-Saudi staff are arranged with a local partner on request." },
    { icon: "ph-calendar", title: "Sunday to Thursday", body: "The official working week is Sunday to Thursday, with Friday and Saturday off. Your own shifts and holidays are set up in attendance." },
    { icon: "ph-warehouse", title: "Purchase and stores", body: "Purchase orders, goods received and the bill matched three ways, with stock valued by warehouse." },
    { icon: "ph-headset", title: "Support", body: SUPPORT },
  ],
  builtFor: ["Trading and distribution companies", "Manufacturers and food makers", "Contracting and service firms", "Businesses moving off spreadsheets for ZATCA"],
  resources: { title: "Svasamm for any country", intro: "The product pages behind this one.", grid: "1fr 1fr", columns: OTHER_PAGES.columns },
  guide: {
    title: "Running your business software in Saudi Arabia",
    sections: [
      p("Who we serve in Saudi Arabia", "Small and mid-sized businesses that must invoice through a compliant e-invoicing solution and want their books, stores and payroll in the same place: traders and distributors, manufacturers and food makers, contracting and service firms."),
      p("For a factory or a contractor in Saudi Arabia", "A plastics or packaging plant wants to know what each batch cost, with its scrap and its power in it. A contractor wants the same for each project, with labour at the site and material that moves between sites. Svasamm One charges material, labour and outside bills to the batch or the project as they happen, so the answer is there while the work is still open. Read more on the pages for [manufacturing](/manufacturing-erp-software) and [construction](/construction-erp-software)."),
      { type: "list", h: "What we set up for you during onboarding", items: [
        { b: "Currency.", t: "SAR as your base currency, with other currencies for imports." },
        { b: "VAT.", t: "VAT at 15% on your invoices and bills, and the figures for your return from the books." },
        { b: "E-invoicing.", t: "Invoices from the system, never from a spreadsheet. ZATCA e-invoicing for your phase and wave is arranged on request." },
        { b: "Payroll.", t: "Salaries, allowances and deductions. GOSI contributions are arranged on request." },
        { b: "Working week.", t: "Sunday to Thursday, with your own shifts and holidays." },
      ] },
      p("Phase two waves", "ZATCA brings taxpayers into the Integration phase in waves, chosen by their VAT revenue, and tells each wave at least six months ahead. Tell us whether you have been notified, and we plan your onboarding to finish before your date."),
      p("Support hours", SUPPORT),
      p("What it costs", "Pricing in your currency on request. Tell us your team size and what you need, and we send a quotation in SAR."),
      sources([
        ["VAT 15% from 1 July 2020 (Royal Order A/638)", "https://zatca.gov.sa/en/RulesRegulations/VAT/Pages/About-Vat.aspx (ZATCA)"],
        ["E-invoicing: Generation phase from 4 December 2021; Integration phase in waves from 1 January 2023", "https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/What-is-e-invoicing.aspx (ZATCA)"],
        ["GOSI registration and monthly contributions", "https://www.gosi.gov.sa/GOSIOnline/FAQ_Employer?locale=en_US (GOSI)"],
        ["Working week Sunday to Thursday, weekend Friday and Saturday", "https://my.gov.sa/en/news/6250 (Saudi National Portal)"],
      ]),
    ],
  },
  faqs: [
    { q: "Does it suit a factory or a contractor in Saudi Arabia?", a: "Yes. Material, labour and outside bills are charged to each batch or project as they happen, so you see its cost while it is still open. See the pages for [manufacturing](/manufacturing-erp-software) and [construction](/construction-erp-software)." },
    { q: "Does Svasamm handle Saudi VAT?", a: "Yes. VAT at 15% is set up on your invoices and bills during onboarding, and the figures for your return come from the books." },
    { q: "Does it meet ZATCA e-invoicing?", a: "Invoices are issued from the system. ZATCA e-invoicing for your phase and wave is arranged with a local partner on request. Tell us your integration date." },
    { q: "Does payroll include GOSI?", a: "GOSI contributions are arranged with a local partner on request." },
    { q: "Can attendance follow a Sunday to Thursday week?", a: "Yes. Your working week, shifts and holidays are set up in attendance." },
    { q: "What are your support hours for Saudi Arabia?", a: "We agree support hours with you at onboarding, in your time zone." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Tell us your team size and we send a quotation in SAR." },
  ],
  cta: { title: "Get quote", body: "Tell us what your business does and your ZATCA wave if you know it. We reply with a quotation in SAR.", primary: "Get quote", secondary: "Book a demo" },
});

const SG = build("sg", {
  title: "ERP and HR Software for Singapore | Svasamm",
  description: "ERP, HR and payroll software for Singapore businesses: GST at 9% set up during onboarding, InvoiceNow and CPF payroll on request. Pricing in SGD on request.",
  ld: ["Business software for Singapore", "Enterprise Resource Planning Software", "ERP, HR and payroll software for businesses in Singapore, set up for GST during onboarding, with InvoiceNow and CPF on request.", "Singapore"],
  name: "Svasamm for Singapore",
  badge: "Singapore",
  tagline: "ERP software for Singapore makers, food firms and service companies",
  blurb: "Purchase, stores, production, sales, accounts, HR and payroll on one system, set up during onboarding for GST at 9%, with InvoiceNow and CPF arranged on request. Pricing in SGD on request.",
  ctaPrimary: "Get quote",
  featuresTitle: "Set up for Singapore during onboarding",
  features: [
    { icon: "ph-currency-circle-dollar", title: "SGD and GST at 9%", body: "Your books and invoices in Singapore dollars, with GST at 9% on standard-rated supplies, the rate since 1 January 2024." },
    { icon: "ph-file-text", title: "InvoiceNow", body: "IRAS is bringing GST-registered businesses onto InvoiceNow in phases, starting with new voluntary registrants. Sending your invoices to the InvoiceNow network is arranged with a local partner on request." },
    { icon: "ph-piggy-bank", title: "CPF", body: "Employers pay CPF for Singapore Citizens and Permanent Residents earning more than $50 a month. CPF by age band is arranged with a local partner on request." },
    { icon: "ph-warehouse", title: "Purchase and stores", body: "Purchase orders, goods received and the bill matched three ways, with stock valued by warehouse." },
    { icon: "ph-users-three", title: "HR and attendance", body: "Employee records, attendance, shifts and leave on the same system as payroll." },
    { icon: "ph-headset", title: "Support", body: SUPPORT },
  ],
  builtFor: ["Trading and distribution companies", "Food makers and manufacturers", "Service and project firms", "Growing teams on CPF payroll"],
  resources: { title: "Svasamm for any country", intro: "The product pages behind this one.", grid: "1fr 1fr", columns: OTHER_PAGES.columns },
  guide: {
    title: "Running your business software in Singapore",
    sections: [
      p("Who we serve in Singapore", "Small and mid-sized businesses whose books, stock and payroll have outgrown separate tools: traders and distributors, food makers and manufacturers, and service firms that bill for their time."),
      p("For a maker in Singapore", "Space and people are the two dearest things in a Singapore workshop. That makes two records worth keeping well: what is on the shelf, by place, and what each batch or job took in hours. Svasamm One issues parts and ingredients against the batch, marks what will run short before the line starts, and adds the hours from the attendance your payroll already uses. Read more on the pages for [manufacturing](/manufacturing-erp-software) and [food manufacturing](/food-manufacturing-software)."),
      { type: "list", h: "What we set up for you during onboarding", items: [
        { b: "Currency.", t: "SGD as your base currency, with other currencies for trade." },
        { b: "GST.", t: "GST at 9% on standard-rated supplies, and the figures for your return from the books." },
        { b: "InvoiceNow.", t: "Sending invoices to InvoiceNow for your phase, arranged on request." },
        { b: "Payroll.", t: "Salaries and deductions. CPF for Citizens and Permanent Residents is arranged on request." },
      ] },
      p("When InvoiceNow applies to you", "IRAS started with companies registering for GST voluntarily from 1 November 2025, extended it to all new voluntary registrants from 1 April 2026, and has announced that every GST-registered business will be brought on by April 2031. Tell us your registration date and we plan your setup for it."),
      p("Support hours", SUPPORT),
      p("What it costs", "Pricing in your currency on request. Tell us your team size and what you need, and we send a quotation in SGD."),
      sources([
        ["GST 9% from 1 January 2024", "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-rate-change/gst-rate-change-for-business/overview-of-gst-rate-change (IRAS)"],
        ["InvoiceNow requirement and its phases", "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/gst-invoicenow-requirement (IRAS)"],
        ["InvoiceNow for all GST-registered businesses by April 2031", "https://www.iras.gov.sg/news-events/newsroom/committee-of-supply-2026--extension-of-gst-invoicenow-requirement-to-all-gst-registered-businesses-by-april-2031 (IRAS)"],
        ["CPF for Citizens and PRs earning above $50 a month; rates by age band", "https://www.cpf.gov.sg/employer/employer-obligations/how-much-cpf-contributions-to-pay (CPF Board)"],
      ]),
    ],
  },
  faqs: [
    { q: "Does it suit a small factory or a food maker in Singapore?", a: "Yes. Parts and ingredients are issued against each batch, short items are marked before the work starts, and hours come from attendance. See the pages for [manufacturing](/manufacturing-erp-software) and [food manufacturing](/food-manufacturing-software)." },
    { q: "Does Svasamm handle Singapore GST?", a: "Yes. GST at 9% is set up on standard-rated supplies during onboarding, and the figures for your return come from the books." },
    { q: "Does it work with InvoiceNow?", a: "Sending your invoices to the InvoiceNow network is arranged with a local partner on request, for the phase that applies to your business." },
    { q: "Does payroll calculate CPF?", a: "CPF by age band for Citizens and Permanent Residents is arranged with a local partner on request." },
    { q: "Can we work in SGD?", a: "Yes. SGD is your base currency, and other currencies can be used for trade." },
    { q: "What are your support hours for Singapore?", a: "We agree support hours with you at onboarding, in your time zone." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Tell us your team size and we send a quotation in SGD." },
  ],
  cta: { title: "Get quote", body: "Tell us what your business does and how many people work in it. We reply with a quotation in SGD.", primary: "Get quote", secondary: "Book a demo" },
});

const UK = build("uk", {
  title: "ERP and HR Software for the UK | Svasamm",
  description: "ERP, HR and payroll software for UK businesses: VAT at 20% set up during onboarding, Making Tax Digital and PAYE payroll on request. Pricing in GBP on request.",
  ld: ["Business software for the United Kingdom", "Enterprise Resource Planning Software", "ERP, HR and payroll software for businesses in the United Kingdom, set up for VAT during onboarding, with Making Tax Digital and PAYE on request.", "United Kingdom"],
  name: "Svasamm for the UK",
  badge: "United Kingdom",
  tagline: "ERP software for UK workshops, food makers and contractors",
  blurb: "Purchase, stores, production, sales, accounts, HR and payroll on one system, set up during onboarding for VAT, with Making Tax Digital and PAYE arranged on request. Pricing in GBP on request.",
  ctaPrimary: "Get quote",
  featuresTitle: "Set up for the UK during onboarding",
  features: [
    { icon: "ph-currency-circle-dollar", title: "GBP and VAT", body: "Your books and invoices in pounds, with VAT at the standard 20%, the reduced 5% and the zero rate where each applies." },
    { icon: "ph-file-text", title: "Making Tax Digital", body: "VAT-registered businesses keep digital records and file VAT returns through software. Your VAT records are kept in the books from the first invoice. Filing through Making Tax Digital is arranged with a local partner on request." },
    { icon: "ph-money", title: "PAYE in real time", body: "Employers report pay to HMRC on or before payday in a Full Payment Submission. Real-time PAYE reporting is arranged with a local partner on request." },
    { icon: "ph-warehouse", title: "Purchase and stores", body: "Purchase orders, goods received and the bill matched three ways, with stock valued by warehouse." },
    { icon: "ph-users-three", title: "HR and attendance", body: "Employee records, attendance, shifts and leave on the same system as payroll." },
    { icon: "ph-headset", title: "Support", body: SUPPORT },
  ],
  builtFor: ["Manufacturers and food makers", "Wholesalers and distributors", "Service and project firms", "Growing teams leaving spreadsheets"],
  resources: { title: "Svasamm for any country", intro: "The product pages behind this one.", grid: "1fr 1fr", columns: OTHER_PAGES.columns },
  guide: {
    title: "Running your business software in the UK",
    sections: [
      p("Who we serve in the UK", "Small and mid-sized businesses that buy, stock, make or sell, and want their books, stores and payroll in one system: manufacturers and food makers, wholesalers and distributors, and service firms."),
      p("For a workshop or a food maker in the UK", "Most small UK manufacturers run on a good accounts package and a wall of spreadsheets. The accounts are right, and nobody knows whether last month's big job made money. Svasamm One keeps the job or batch and the books in one place: bar, flour or board is issued to the job, hours and outside work join it, and the invoice sits beside the cost. Read more on the pages for [manufacturing](/manufacturing-erp-software), [food manufacturing](/food-manufacturing-software) and [construction](/construction-erp-software)."),
      { type: "list", h: "What we set up for you during onboarding", items: [
        { b: "Currency.", t: "GBP as your base currency, with other currencies for import and export." },
        { b: "VAT.", t: "The standard 20%, reduced 5% and zero rates on your invoices and bills." },
        { b: "Making Tax Digital.", t: "Digital VAT records kept in the books. Filing your VAT return through software is arranged on request." },
        { b: "Payroll.", t: "Salaries and deductions. PAYE real-time reporting is arranged on request." },
      ] },
      p("Support hours", SUPPORT),
      p("What it costs", "Pricing in your currency on request. Tell us your team size and what you need, and we send a quotation in GBP."),
      sources([
        ["VAT rates: standard 20%, reduced 5%, zero 0%", "https://www.gov.uk/vat-rates (GOV.UK)"],
        ["Making Tax Digital for VAT: digital records and returns filed through software", "https://www.gov.uk/government/publications/vat-notice-70022-making-tax-digital-for-vat/vat-notice-70022-making-tax-digital-for-vat (HMRC, VAT Notice 700/22)"],
        ["PAYE: Full Payment Submission on or before payday", "https://www.gov.uk/running-payroll/reporting-to-hmrc (GOV.UK)"],
      ]),
    ],
  },
  faqs: [
    { q: "Does it suit a small manufacturer in the UK?", a: "Yes. Material, hours and outside work are added to each job or batch, and the invoice sits beside the cost. See the pages for [manufacturing](/manufacturing-erp-software) and [food manufacturing](/food-manufacturing-software)." },
    { q: "Does Svasamm handle UK VAT?", a: "Yes. The standard, reduced and zero rates are set up on your invoices and bills during onboarding." },
    { q: "Is it ready for Making Tax Digital?", a: "Your VAT records are kept digitally in the books from the first invoice. Filing your VAT return through Making Tax Digital is arranged with a local partner on request." },
    { q: "Does payroll work with PAYE real-time reporting?", a: "The Full Payment Submission HMRC expects on or before payday is arranged with a local partner on request." },
    { q: "Can we work in GBP?", a: "Yes. GBP is your base currency, and other currencies can be used for trade." },
    { q: "What are your support hours for the UK?", a: "We agree support hours with you at onboarding, in your time zone." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Tell us your team size and we send a quotation in GBP." },
  ],
  cta: { title: "Get quote", body: "Tell us what your UK business does and how many people work in it. We reply with a quotation in GBP.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- Industry hubs (2 Dec 2026, D8 and D9)
// Manufacturing hub (with Steel & metals and Engineering workshops & fabrication as sections) and the
// Retail hub. Claims grep-checked in svasamm-platform on 2 Dec 2026, and ONLY these:
//  - materials: buying.go (indent, purchase order), receiving.go (goods received, three-way match),
//    issuing.go (an issue is a goods issue to a cost centre), transferring.go (MoveStock between
//    warehouses), counting.go (a count is one warehouse on one day, differences posted to the books),
//    planning.go (reorder levels), rating.go (supplier rating), revaluing.go (moving-average cost).
//  - books: cost centres and budgets (books.go, budget.go), month lock, fixed assets (assets.go,
//    assetrecord.go: register, depreciation, spares issued to a machine).
//  - hr: attendance/punch.go and geofence.go (a phone punch judged against a place), shift/mark.go
//    (shifts; overtime worked out from punches), employee.go (contract labour without a login), payroll.
//  Recipes, work centres, batches and the plan run came with the Production module (read in platform v0.17.2, 31 Dec 2026).
//  Left out, not in code: MES,
//  CAD or drawings, machine data or IoT, point of sale, e-commerce, loyalty, till-side stock,
//  expiry dates or recall tracing.
const MANUFACTURING = build("manufacturing-erp-software", {
  title: "Manufacturing ERP Software for Factories | Svasamm",
  description: "Manufacturing ERP software for factories and workshops: purchase and stores, costing by job or batch with cost centres, shifts, payroll and the books.",
  ld: ["Manufacturing ERP software", "Manufacturing ERP Software", "Purchase and stores for raw material and consumables, costing by job or batch with cost centres, shifts and overtime, payroll and the books.", "Manufacturing ERP software"],
  name: "Manufacturing ERP software",
  badge: "Manufacturing ERP · for any country",
  tagline: "Manufacturing ERP software for factories, foundries and workshops",
  blurb: "One system for what a factory buys, what sits in its stores, who worked which shift and what each job or batch cost, with the books kept as you work.",
  ctaPrimary: "Get quote",
  featuresTitle: "The money and the people behind every job and batch",
  features: [
    { icon: "ph-shopping-cart", title: "Purchase of raw material and consumables", body: "The shop floor raises an indent, the office turns it into a purchase order, and the store receives against it. The supplier's bill is matched to the order and the receipt before it is paid." },
    { icon: "ph-warehouse", title: "Stores by place", body: "Raw material, consumables and spares at moving-average cost, in as many stores as you run. Issue to a cost centre, transfer between stores, count, and see what is running low." },
    { icon: "ph-clock", title: "Shifts and overtime", body: "Workers punch from a machine or a phone at a place you set up. Shifts and overtime follow the punches, and a supervisor can enter a day." },
    { icon: "ph-money", title: "Payroll for staff and contract labour", body: "Your staff and your contract labour on one attendance record, with payroll set up for your country's rules." },
    { icon: "ph-chart-bar", title: "Cost by job or batch", body: "A cost centre for each job, order or batch collects the purchases and issues charged to it, so the cost is the sum of what was charged, not a month-end guess." },
    { icon: "ph-book-open", title: "The books underneath", body: "Every purchase bill, issue and payroll run posts to the books as it happens, with a trial balance and a month lock." },
  ],
  builtFor: ["Factories and process plants", "Steel, metal and foundry units", "Engineering workshops and fabricators", "Owner-run makers of ten to a few hundred people"],
  resources: {
    title: "Guides and more pages",
    intro: "Svasamm's guides to purchase, stock and factory attendance, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Specific pages", icon: "ph-factory", links: [
          { title: "ERP for manufacturing businesses (India)", href: "/pages/erp-for-manufacturing.html" },
          { title: "Payroll and attendance for factories and workshops", href: "/pages/hrms-for-manufacturing.html" },
          { title: "Steel: rolling mills, foundries and fabrication shops", href: "/steel-industry-erp-software" },
          { title: "Food manufacturing software and FMCG", href: "/food-manufacturing-software" },
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
          { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing manufacturing ERP software",
    sections: [
      p("What manufacturing ERP software has to do", "A factory buys material in many places and turns it into something it sells. The owner's questions are the same everywhere: what did we buy, what is in the store, who worked, and what did each job or batch cost. Manufacturing ERP software answers them by recording each purchase, each issue from a store and each shift once, against the job or batch it belongs to, and by posting every one to the books as it happens."),
      p("Discrete and process manufacturing", "A discrete maker, such as a workshop making machine parts or fabricated frames, counts what it makes in pieces, and each job or order has its own cost. A process maker, such as a plant making food, chemicals or castings, works in batches, where a weight goes in and a weight comes out. Both need the same base: raw material bought and stored, consumables issued to the floor, people paid for the shifts they worked, and cost collected against a job or a batch. That base is what Svasamm One does. For a process plant that is a grain or rice mill, the batch stages are ready in Millingo, and the [food manufacturing page](/food-manufacturing-software) shows how they run."),
      { type: "table", h: "Modules of Svasamm One for a factory", cols: ["Module", "What it does", "Where it stands"], rows: [
        ["Purchase", "Indent, purchase order and goods received, with approvals and a budget check. The bill is matched three ways, order, receipt and bill, before it is paid. Each supplier is rated from what it delivered.", "Ready from day one"],
        ["Stores", "Stock by warehouse at moving-average cost. Issues charged to a cost centre, transfers between stores, stock counts and reorder levels.", "Ready from day one"],
        ["Accounts", "Ledger with receivables and payables, cost centres and budgets, trial balance, profit and loss, and a month lock once a period is closed.", "Ready from day one"],
        ["Fixed assets", "Your plant and machinery in a register with its depreciation, and spares issued to a machine.", "Ready from day one"],
        ["Attendance and shifts", "Punches from a machine or a phone at a place you set up, judged against the shift. Overtime is worked out from the punches.", "Ready from day one"],
        ["Payroll", "Salaries for your staff and pay for contract labour, with payslips, set up for your country.", "Set up for your country during onboarding"],
        ["Your jobs, orders or batches as cost centres", "A cost centre for each job, order or batch, and the purchases and issues charged to it.", "Set up for your plant during onboarding"],
      ] },
      p("Steel and metals: rolling, fabrication and foundries", "A rolling mill, a foundry and a fabricator spend most of their money on a few things: scrap, billets or plate, alloys, electrodes, gas, refractories and tools. Svasamm One runs that purchase and store. Raw material and consumables come in against a purchase order, sit in the store at moving-average cost, and are issued to the cost centre of the heat, the order or the job. Spares are issued to the machine that used them, and each machine is in the fixed assets register. Shifts and overtime come from the punches, and payroll reads the same attendance. The books follow all of it. It does not draw, detail or design steel, and it does not run the furnace or the rolling line. Where you want those, keep the tool made for them beside Svasamm One. The [steel industry page](/steel-industry-erp-software) follows each of the three step by step."),
      p("Engineering workshops and fabrication", "A workshop works to the customer's order: a job comes in, material is bought or drawn from stock, the work is done over several shifts, and the job is invoiced. In Svasamm One each job can be a cost centre, so the material bought for it and issued to it is on one line of the report. The store holds consumables and tools by place. Attendance is by shift, so overtime for a rush job is worked out from the punches, and the same days go to payroll. The invoice carries your country's tax on every line, and the books show the profit of the month."),
      p("Production planning software, and where Svasamm stops", "Svasamm One keeps your work centres, the steps each product goes through, and a recipe of what goes in and what should come out. From your monthly targets it can propose batches that fit the shifts you have, and a person accepts each one. A batch then carries its material, power and labour, so you see what it cost. Your recipes and steps are set up for your plant during onboarding. It does not read machines, and it does not draw parts: a factory that needs machine data capture or CAD keeps the tool made for that."),
      p("Specific pages", "Under this page are the more specific ones. [Food manufacturing software and FMCG](/food-manufacturing-software) covers grain and rice mills, flour, packaged food and the batch stages. In India, read the [ERP for manufacturing page](/pages/erp-for-manufacturing.html) and the page on [payroll and attendance for factories and workshops](/pages/hrms-for-manufacturing.html). For attendance and payroll on their own, see [HRMS software](/hrms-software)."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a factory, we set up your stores, your materials and suppliers, your shifts and your staff and labour, your jobs or batches as cost centres, and your opening stock and balances."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your books, purchases and invoices in your currency.", "Each country trades in its own."],
        ["Tax", "VAT, GST or sales tax on each purchase and invoice line, with the rates for your materials and goods.", "Rates and what is taxable are set by each country."],
        ["E-invoicing route", "How your invoices reach the system your country uses, if it has one, and the date you must be ready by. Agreed with you before go-live.", "Some countries require e-invoices, some are phasing them in."],
        ["Payroll rules", "Contributions, deductions and payslip for your staff and your contract labour, with your accountant.", "Social contributions and pay tax differ everywhere."],
        ["Working week and shifts", "Your week, your shift pattern and public holidays, so overtime follows your own calendar.", "The working week differs by country."],
        ["Your jobs, orders and batches", "Each as a cost centre with the budgets you want watched.", "Every factory splits its work in its own way."],
        ["Time zone and support", "Support hours agreed with you, in your time zone.", "Your day is not ours."],
      ] },
      p("In India", "Indian factories get the same system with GST on every invoice and purchase line as standard, and PF, ESI, professional tax and TDS in payroll. Read the page on [ERP for manufacturing businesses](/pages/erp-for-manufacturing.html), the page on [payroll and attendance for factories](/pages/hrms-for-manufacturing.html), or the [India ERP page](/pages/erp.html) for the detail."),
      p("Who it is for", "It suits an owner-run maker of about ten to a few hundred people with its own stores: a rolling mill or foundry, a fabrication shop, an engineering workshop, a plant that makes packaged goods."),
      { type: "list", h: "What to ask in any manufacturing ERP demo", items: [
        "Raise an indent from the shop floor, turn it into a purchase order and receive part of it. How much is still open on the order?",
        "Receive material in one store and transfer part of it to another. What does each store hold, and at what cost?",
        "Issue material to a job. Which cost centre is charged, and who typed the cost?",
        "Punch a worker in on a night shift. Is the overtime worked out from the punches?",
        "Run payroll for a month. Do the days paid match the attendance?",
        "Open the trial balance. Which entries came from stores and payroll, and which were typed?",
        "Describe how you plan your machines. Ask plainly which steps Svasamm One does and which stay in your own tool.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is manufacturing ERP software?", a: "It is one system for a factory's purchase, stores, shifts, payroll and books, so each cost is entered once against the job or batch it belongs to." },
    { q: "Does it cost each job or batch?", a: "Yes, when each job, order or batch has a cost centre. Purchases and issues from stores are charged to it as they happen, and the books report by cost centre." },
    { q: "Does it plan production or draw parts?", a: "It proposes batches from your monthly targets, sized to the shifts you have, and a person accepts each one. Your recipes and steps are set up for your plant during onboarding. It does not draw parts and it does not read machines, so CAD and machine data capture stay with the tools made for them." },
    { q: "Can it suit a steel unit or a foundry?", a: "Yes, for what they buy and store, how they pay their shifts and how they keep the books. Raw material and consumables are issued to a cost centre, and each machine is in the fixed assets register. It does not run the furnace or the rolling line." },
    { q: "Can it track overtime and contract labour?", a: "Yes. Punches from a machine or a phone are judged against the shift, overtime follows from them, and contract labour has a record without a login." },
    { q: "Will it follow my country's tax and labour rules?", a: "Your currency, tax and payroll rules are set up for your country during onboarding. E-invoicing and statutory filing are arranged with a local partner on request. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian factories get GST on every invoice and purchase line as standard, and PF, ESI, professional tax and TDS in payroll. Read the [India page on ERP for manufacturing](/pages/erp-for-manufacturing.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. How much it costs: pricing in your currency on request, with a quotation after you tell us your country and team size." },
  ],
  cta: { title: "Get manufacturing ERP pricing in your currency", body: "Tell us what you make, how many stores you run and how many people work the shifts. We reply with a quotation and the date we can start.", primary: "Get quote", secondary: "Book a demo" },
});

// The steel industry page (Mithun, 31 Dec 2026, svasamm#156: "Steel and metal ... shall load the page"). Slug and search words:
// docs/overseas/hub-keywords.md §3. ⛔ No CAD, detailing, furnace control or heat chemistry claim: the page says so plainly.
const STEEL = build("steel-industry-erp-software", {
  title: "ERP for the Steel Industry: Mill, Foundry, Fabrication",
  description: "ERP for the steel industry: follow billets, heats and jobs through a rolling mill, a foundry or a fabrication shop, with scrap, yield and cost in the books.",
  ld: ["ERP for the steel industry", "Manufacturing ERP Software", "One system for rolling mills, foundries and fabrication shops: steel and scrap in the store, heats and jobs with their cost, job work, dispatch, shifts, payroll and the books.", "Steel industry ERP software"],
  name: "Steel industry ERP software",
  badge: "Steel and metals · for any country",
  tagline: "ERP for steel: rolling mills, foundries and fabricators",
  blurb: "Follow the steel from the lorry that brings it to the lorry that takes it away. What went in, what became scrap, what came out good, and what each heat or job cost.",
  ctaPrimary: "Get quote",
  featuresTitle: "Every department of a steel business",
  features: [
    { icon: "ph-shopping-cart", title: "Purchase of scrap, billets and plate", body: "An order for every load, received by weight against it. The supplier's bill is matched to the order and the goods before it is paid, and each supplier is rated from what it delivered." },
    { icon: "ph-shield-check", title: "Quality at the gate and on the floor", body: "Material is checked when it arrives, and only the accepted quantity comes into stock. Checks on a heat or a batch are kept with it." },
    { icon: "ph-warehouse", title: "Stores for steel, electrodes and spares", body: "Raw steel, alloys, electrodes, gas, rolls and refractories by place, at what they cost. Spares are issued to the machine that used them." },
    { icon: "ph-flow-arrow", title: "Heats, batches and yield", body: "Each heat or rolling batch carries its material, power and labour. Good output and scrap are weighed against what went in, and scrap goes back to stock at a value." },
    { icon: "ph-package", title: "Dispatch and goods sent for job work", body: "Steel sent out for machining or galvanising stays on one list until it comes back. A load that leaves takes its stock and its invoice with it." },
    { icon: "ph-clock", title: "Shifts, overtime and contract labour", body: "Workers punch from a machine or a phone. Overtime follows the punches and payroll reads the same days, with your country's rules set up during onboarding." },
    { icon: "ph-book-open", title: "The books underneath", body: "Every receipt, issue, batch, bill and salary posts to the books as it happens, with the cost of each heat, order or job." },
    { icon: "ph-receipt", title: "Sales and customers' credit", body: "Set how much each customer may owe. A sale that would cross it is stopped until somebody you name lets it through." },
  ],
  builtFor: ["Rolling mills making bars, angles and flats", "Iron, steel and alloy foundries", "Structural and sheet-metal fabricators", "Forging, wire and tube units", "Steel traders with a yard"],
  resources: {
    title: "Guides and more pages",
    intro: "Svasamm's guides to purchase, stock and factory attendance, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "For a steel business", icon: "ph-stack", links: [
          { title: "Manufacturing ERP software for factories and workshops", href: "/manufacturing-erp-software" },
          { title: "Payroll and attendance for factories and workshops", href: "/pages/hrms-for-manufacturing.html" },
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
          { title: "Physical verification of stock: process and report format", href: "/pages/physical-stock-verification.html" },
          { title: "Vendor rating: methods, formula and format", href: "/pages/vendor-rating-method.html" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing ERP for a steel business",
    sections: [
      p("What ERP has to do in the steel industry", "Steel is sold by weight, and weight is lost at every step. A little burns off as scale, a little is cropped, a little is rejected. The margin on a tonne is thin, so the owner's question is always the same: of the steel I paid for, how much did I sell, and what did it cost me to get there? ERP for the steel industry answers it by weighing what goes into each heat, batch or job, weighing what comes out, and putting the material, the power, the people and the outside work beside it."),
      { type: "table", h: "Rolling mill, foundry and fabrication shop: what differs", cols: ["", "Rolling mill", "Foundry", "Fabrication shop"], rows: [
        ["Buys", "Billets, blooms or ingots", "Scrap, pig iron, alloys, sand", "Plate, beams, pipe and sheet"],
        ["Works by", "The rolling batch, by size", "The heat", "The customer's job"],
        ["Loses weight to", "Scale, crop ends, jammed bars", "Melting loss, runners and risers, rejects", "Offcuts, drilling and trimming"],
        ["Spends most on, after steel", "Fuel, power and rolls", "Power, alloys and linings", "Labour, electrodes, gas and paint"],
        ["Sends outside", "Straightening, testing", "Machining, heat treatment", "Galvanising, machining, blasting"],
        ["Must know every day", "Yield, by size", "Good castings from each heat", "Cost so far against the job's price"],
      ] },
      p("How a rolling mill runs, and what to record", "Billets come in by weight and are read against the mill certificate. The furnace soaks them, and a skin of scale burns off. The stands roll them down pair by pair, the ends are cropped and a jammed bar becomes scrap. The bars cool, are cut, tested, bundled and stacked by size. Record the billets and fuel issued, the good bars, the crop ends and the scrap for every batch. The scale is what is left over: when it grows, look at the furnace first."),
      p("How a foundry runs, and what to record", "The charge is made up from scrap, pig iron, returns and alloys, to a recipe. The furnace melts it, a sample is tested, and alloy is added until the grade is right. The metal is poured into sand moulds, the castings cool, and the runners and risers are cut off to be melted again. Record the charge, the metal poured, the returns, the rejects and the good castings of every heat. Returns are not waste. They are stock with a value, and a heat that gives too many of them is a design or a pouring problem you can now see."),
      p("How a fabrication shop runs, and what to record", "The job begins with a drawing and a list of steel. Plate and sections are bought for the job or drawn from stock, cut, bent, drilled, fitted, welded, blasted and painted, then sent to site in the order the site needs them. Record the steel issued to the job, the usable offcuts that came back, the electrodes, gas and paint, the hours, and the bill for whatever was done outside. Most jobs that lose money lose it in the last three."),
      { type: "table", h: "The figures a steel owner watches, and how to work them out", cols: ["Figure", "How to work it out", "What a change tells you"], rows: [
        ["Rolling yield", "Good bars ÷ billets charged × 100", "A fall means more scale, more cropping or more jammed bars."],
        ["Melting loss", "(Charge − metal melted) ÷ charge × 100", "A rise points to dirty or rusted scrap, or a heat held too long."],
        ["Casting yield", "Good castings ÷ metal poured × 100", "A fall means more rejects, or runners and risers that are too heavy."],
        ["Power for each tonne", "Units of power used ÷ tonnes made", "Rises with half-filled furnaces and waiting time."],
        ["Offcut share", "Steel cut away ÷ steel issued × 100", "Shows whether parts are laid out well on the plate."],
        ["Cost of the job", "Steel + consumables + labour + outside work", "Beside the job's price, while the job is still open."],
      ] },
      p("Scrap is stock, not waste", "Crop ends, runners, rejected castings and offcuts all have a price. When they are not weighed, two things happen: the cost of good steel looks lower than it is, and scrap leaves the yard without a bill. In Svasamm One scrap comes back into the store at the value you give it, reduces the cost of the batch it came from, and leaves only by an issue or an invoice."),
      p("What Svasamm One does not do for a steel plant", "It does not draw, detail or nest steel, and it does not read or control a furnace, a spectrometer or a rolling line. Results are entered by a person. If you need steel design, detailing or cutting-layout software, keep the tool made for it, and let Svasamm One carry the purchase, the stores, the cost, the people and the books beside it."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a steel business, we set up your grades, sizes and scrap, your stores and yard, the steps your steel goes through, your outside processors, your shifts and labour, and your opening stock and balances."),
      p("In India", "Indian steel units get the same system with GST on every invoice and purchase line as standard, job-work challans for goods sent outside, and PF, ESI, professional tax and TDS in payroll. Read the pages on [ERP for manufacturing businesses](/pages/erp-for-manufacturing.html) and [payroll and attendance for factories](/pages/hrms-for-manufacturing.html)."),
      { type: "list", h: "What to ask in any steel ERP demo", items: [
        "Receive a load that weighs less than the supplier's bill. Which weight is paid?",
        "Run one heat or one rolling batch. Do the good output, the scrap and the loss add up to what was charged?",
        "Send ten castings out for machining and take eight back. Where are the other two?",
        "Issue electrodes to a job. Is the job's cost higher a minute later?",
        "Sell to a customer who is past the credit limit. What happens?",
        "Ask plainly what the software does not do, and which of your own tools stay.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is ERP for the steel industry?", a: "It is one system for a steel business's purchase, stores, heats or jobs, scrap, dispatch, people and books. Steel is weighed into each batch and out of it, so the owner sees the yield and the cost of what was made." },
    { q: "Does it suit a rolling mill, a foundry and a fabrication shop?", a: "Yes. A rolling mill works by batch, a foundry by heat and a fabricator by job, and Svasamm One keeps the material, power, labour and scrap for each. Your own steps are set up during onboarding." },
    { q: "How is rolling yield worked out?", a: "Divide the weight of good bars by the weight of billets charged and multiply by 100. For example, 19,100 kg of good bars from 20,000 kg of billets is a yield of 95.5%." },
    { q: "How does it treat scrap and returns?", a: "As stock with a value. Crop ends, runners, rejects and offcuts are weighed back into the store, and their value lowers the cost of the batch they came from." },
    { q: "Can it follow material sent out for machining or galvanising?", a: "Yes. What went out for job work and what came back is on one list, with what is still outside and with whom." },
    { q: "Does it do steel design, detailing or furnace control?", a: "No. It does not draw or detail steel, plan cutting layouts, or read a furnace, a spectrometer or a rolling line. Test results are entered by a person." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian steel units get GST on every invoice and purchase line as standard, and PF, ESI, professional tax and TDS in payroll. Read the [India page on ERP for manufacturing](/pages/erp-for-manufacturing.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. Pricing in your currency on request, with a quotation after you tell us your country and team size." },
  ],
  cta: { title: "Show us one heat, one batch or one job", body: "Tell us what you make and what you weigh today. We walk it through Svasamm One with you, and reply with a quotation in your currency.", primary: "Get quote", secondary: "Book a demo" },
});

// Rice mills outside India (Mithun, 31 Dec 2026, svasamm#158: "Yes, in this release"). Millingo without the Indian government's
// rice: what a private mill does every day. It pairs with /pages/millingo.html (en-IN), so the two never compete. Claims are
// Millingo's own (lib/millingo-features.ts) less GST, CMR and TDS. Husk share: FAO, fao.org/3/t0567e/T0567E07.htm (16 to 28%, about 20%).
const RICE = build("rice-mill-software", {
  title: "Rice Mill Software for Private Mills | Millingo",
  description: "Rice mill software for private mills in any country: weigh the paddy, check moisture, follow each batch, and see yield, by-products, stock, sales and profit.",
  ld: ["Millingo, rice mill software", "Rice Mill Software", "Software for private rice mills: paddy weighing and quality deductions, batches and yield, by-products, bags, stock, sales, attendance and the books.", "Rice mill software"],
  name: "Rice mill software",
  badge: "Millingo · for private mills in any country",
  tagline: "Rice mill software for private mills, in any country",
  blurb: "You buy paddy, you mill it, you sell rice. Millingo follows every load from the weighbridge to the customer, and tells you what each batch gave and what it earned.",
  ctaPrimary: "Get quote",
  featuresTitle: "Every department of your mill",
  features: [
    { icon: "ph-shopping-cart", title: "Purchase from farmers and traders", body: "Each load is weighed full and empty, and one slip can be used only once. The supplier is paid for the good weight, by the rate you agreed." },
    { icon: "ph-shield-check", title: "Quality before money", body: "Moisture, dust and damage are read from a sample. The deduction comes from your own table, so the gate and the supplier see the same sum." },
    { icon: "ph-flow-arrow", title: "Batches and yield", body: "Raw or parboiled, each batch is followed step by step. Rice, brokens, bran and husk are weighed against the paddy that went in and the yield you expected." },
    { icon: "ph-warehouse", title: "Stock of paddy, rice and by-products", body: "Every warehouse by variety, in weight and in bags. A physical count finds the difference, and somebody has to explain it." },
    { icon: "ph-package", title: "Bags, packing and dispatch", body: "Empty bags are stock too. Rice is packed by size and brand, and a lorry leaves with its delivery note and its invoice." },
    { icon: "ph-receipt", title: "Sales and customers' credit", body: "Orders, deliveries and invoices, with a limit for each customer. A sale that would cross it waits until somebody you name lets it through." },
    { icon: "ph-clock", title: "Workers and shifts", body: "Attendance, shifts and overtime for the mill's people. Payroll reads the same days, with your country's rules set up during onboarding." },
    { icon: "ph-book-open", title: "The books and the profit", body: "Every purchase, batch and sale posts to the books as it happens. You see the cost and the profit of a batch, not only of the year." },
  ],
  builtFor: ["Private mills that buy paddy and sell rice", "Raw, steamed and parboiled rice mills", "Mills with their own rice brand", "Rice exporters with a mill", "Owners who run the mill from another city"],
  resources: {
    title: "Guides for rice mill owners",
    intro: "Written for Indian mills, but paddy behaves the same way everywhere. Prices and taxes in them are India's.",
    grid: "1fr 1fr 1fr",
    columns: [
      { heading: "For a rice mill", icon: "ph-stack", links: [
        { title: "Rice mill yield and milling recovery: how to calculate it", href: "/pages/rice-mill-yield-recovery.html" },
        { title: "Rice mill machines: the full list, and what each does", href: "/pages/rice-mill-machines.html" },
        { title: "By-product accounting: bran, husk and broken rice", href: "/pages/rice-mill-byproduct-accounting.html" },
        { title: "Weighbridge software: the slip and what to ask", href: "/pages/weighbridge-software.html" },
        { title: "Take the tour: one load of paddy through Millingo", href: "/pages/millingo-paddy-in-rice-out.html" },
      ] },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing software for a private rice mill",
    sections: [
      p("What rice mill software has to do", "A rice mill buys one thing and sells four or five. Paddy comes in by weight, with water and dust in it. Rice, broken rice, bran and husk go out, each at its own price. The profit is the small difference between them. Rice mill software keeps those weights together, from the lorry at the gate to the bag on the customer's lorry, so the owner knows what each batch gave and what it earned."),
      { type: "table", h: "Where a private mill loses money, and what shows it", cols: ["Where", "What happens", "What shows it"], rows: [
        ["At the gate", "Wet paddy is paid for as dry paddy", "The moisture reading and the deduction, on the same slip as the weight"],
        ["In the dryer", "Weight goes away as water and nobody writes it down", "Weight before drying and after it, for each batch"],
        ["In the mill", "Too many brokens, or bran left with husk", "The yield of each batch, beside the yield you expected"],
        ["In the store", "Bags are moved, borrowed or miscounted", "A count by warehouse and variety, with the difference explained"],
        ["With customers", "Rice goes out again before the last bill is paid", "Dues by age, and a limit that stops the next sale"],
      ] },
      p("How to work out your yield", "Divide the weight of rice by the weight of paddy, and multiply by 100. For example, 6,500 kg of rice from 10,000 kg of paddy is a yield of 65%. Do the same for brokens, bran and husk, then add them all up. What is missing is water, dust or a mistake. Husk alone is about 20% of paddy, and the FAO gives a range of 16% to 28%, so compare your mill with its own past and with the same variety, not with a neighbour."),
      p("Raw rice and parboiled rice", "A raw rice mill cleans, husks, polishes, sorts and packs. A parboiled mill first soaks, steams and dries the paddy, which adds a day or more, water, steam and fuel. In Millingo you set up your own steps and your own expected yields, so the two are never judged by one figure."),
      p("No government rice needed", "Millingo began in India, where many mills also mill paddy for the government. A private mill does not need that part, and it stays out of your way. What is left is the mill's own work: purchase, quality, batches, stock, sales, people and the books."),
      p("What Millingo does not do", "It does not run or read your machines, and it does not read the weighbridge by itself: a person enters the weight and the test results. It opens in a browser, in English, and needs the internet. If your tax office wants invoices from a system on its own list, keep that system for invoices and let Millingo run the mill beside it, until we have agreed with you how your country's rules will be met."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a rice mill, we also set up your varieties, your deduction table, your steps and expected yields, your warehouses and bags, and your opening stock and balances."),
      p("In India", "Indian mills get GST, the government rice (CMR) cycle and state rules as well. Read the [India page on Millingo](/pages/millingo.html)."),
      { type: "list", h: "What to ask in any rice mill software demo", items: [
        "Enter a wet load. Does the money go down, and can the supplier see why?",
        "Close one batch. Do rice, brokens, bran, husk and loss add up to the paddy?",
        "Ask for the profit of one batch, not of the month.",
        "Count one warehouse. What happens to the difference?",
        "Sell to a customer who has not paid. What happens?",
        "Ask plainly what the software does not do in your country today.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is rice mill software?", a: "It is one system for a rice mill's purchase, quality checks, batches, by-products, stock, sales, people and books. It shows how much rice each batch of paddy gave and what the batch earned." },
    { q: "Can a private mill use Millingo without government rice?", a: "Yes. The government part is for Indian mills that need it. A private mill uses purchase, quality, batches, stock, sales, people and the books." },
    { q: "Does it work for parboiled rice?", a: "Yes. Soaking, steaming and drying can be steps of a batch, with your own expected yield, beside raw rice batches." },
    { q: "How is rice mill yield worked out?", a: "Divide the weight of rice by the weight of paddy and multiply by 100. For example, 6,500 kg of rice from 10,000 kg of paddy is a yield of 65%." },
    { q: "Does it connect to my weighbridge or machines?", a: "Not by itself. A person enters the weight from the display and the test results, and one weighing can be used on one entry only." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian mills get GST and government rice (CMR) too. Read the [India page on Millingo](/pages/millingo.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Your currency, tax and payroll rules are set up with you during onboarding. Pricing in your currency on request, with a quotation after you tell us your country and the size of your mill." },
  ],
  cta: { title: "Show us one batch from your mill", body: "Tell us the paddy that went in and the rice that came out. We walk it through Millingo with you, and reply with a quotation in your currency.", primary: "Get quote", secondary: "Book a demo" },
});

const RETAIL = build("retail-erp-software", {
  title: "Retail ERP Software for Shops and Chains | Svasamm",
  description: "Retail ERP software for shops and chains with a billing counter: purchase and stores across shops and a warehouse, transfers, counts, payroll and the books.",
  ld: ["Retail ERP software", "Retail ERP Software", "Purchase and stores across shops and a warehouse, stock transfers and counts, staff attendance, shifts, payroll and the books, beside the shop's own billing counter.", "Retail ERP software"],
  name: "Retail ERP software",
  badge: "Retail ERP · for any country",
  tagline: "Retail ERP software for shops and chains, behind the counter",
  blurb: "One system for what a retailer buys, what sits in each shop and the warehouse, who worked which shift and the books, beside the billing counter you already use.",
  ctaPrimary: "Get quote",
  featuresTitle: "Everything behind the billing counter",
  features: [
    { icon: "ph-shopping-cart", title: "Purchase for every shop", body: "A shop raises an indent, the head office turns it into a purchase order, and the warehouse or shop receives against it. The supplier's bill is matched to the order and the receipt before it is paid." },
    { icon: "ph-warehouse", title: "A warehouse and each shop", body: "Each shop and the warehouse is its own place with its own stock at moving-average cost, in one set of books." },
    { icon: "ph-arrows-left-right", title: "Transfers and counts", body: "Move stock from the warehouse to a shop, or between shops, by a transfer. A count is taken for one place on one day, and the difference goes to the books." },
    { icon: "ph-clock", title: "Staff attendance and shifts", body: "Staff punch from a phone at the shop, a place you set up, or from a machine. Shifts and overtime follow the punches." },
    { icon: "ph-money", title: "Payroll for every shop", body: "All your shops' staff on one attendance record, with payroll set up for your country's rules." },
    { icon: "ph-book-open", title: "The books underneath", body: "Every purchase bill, transfer difference and payroll run posts to the books as it happens, with a trial balance and a month lock." },
  ],
  builtFor: ["Retail chains with several shops", "A shop with a warehouse behind it", "Retailers who already have a billing counter", "Owner-run chains of ten to a few hundred people"],
  resources: {
    title: "Guides and more pages",
    intro: "Svasamm's guides to purchase, stock and retail HR, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Retail and stores", icon: "ph-storefront", links: [
          { title: "HR and payroll for multi-location retail (India)", href: "/pages/hrms-for-retail.html" },
          { title: "HRMS software: HR, attendance and payroll", href: "/hrms-software" },
          { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing retail ERP software",
    sections: [
      p("What retail ERP software has to do", "A retailer with several shops has two problems the till does not solve. The first is buying: what to order, for which shop, from whom, and whether the bill matches what arrived. The second is people and money: who worked which shift in which shop, what they are owed, and what the whole chain earned. Retail ERP software answers both by recording each purchase, each stock movement and each shift once and posting them to the books as they happen."),
      p("Beside your billing counter, not instead of it", "Svasamm One does not provide a point-of-sale system or an online shop. Your shops keep the billing counter they already use for sales, barcodes and receipts. Svasamm One sits behind it. It holds the buying, the stores, the people and the books. Many search for retail management software or store management software when they want a till. If that is you, keep your till and read on for the back office."),
      { type: "table", h: "Modules of Svasamm One for a retailer", cols: ["Module", "What it does", "Where it stands"], rows: [
        ["Purchase", "Indent, purchase order and goods received, with approvals and a budget check. The bill is matched three ways, order, receipt and bill, before it is paid. Each supplier is rated from what it delivered.", "Ready from day one"],
        ["Stores", "Stock by warehouse at moving-average cost, so each shop and the warehouse has its own stock. Transfers between places, stock counts and reorder levels.", "Ready from day one"],
        ["Accounts", "Ledger with receivables and payables, cost centres and budgets, trial balance, profit and loss, and a month lock once a period is closed.", "Ready from day one"],
        ["Attendance and shifts", "Punches from a phone at a place you set up, such as a shop, or from a machine, judged against the shift. Overtime is worked out from the punches.", "Ready from day one"],
        ["Payroll", "Salaries for every shop's staff, with payslips, set up for your country.", "Set up for your country during onboarding"],
        ["Your shops as cost centres", "A cost centre for each shop, so purchases and costs can be seen by shop.", "Set up for your chain during onboarding"],
      ] },
      p("Retail inventory software: what we hold and what we do not", "Retail inventory software means two different things. One is the stock at the till, which falls as each item is scanned. That belongs to your billing counter, and Svasamm One does not replace it. The other is the stock a chain buys, holds in its warehouse and moves to shops. That is what Svasamm One does: purchase, receipt, transfer and count, by place, at moving-average cost, with reorder levels so a material asks to be bought before it runs out."),
      p("Shops, a warehouse and stock transfers", "Each shop and the warehouse is a place in Svasamm One. Goods are received at the warehouse and moved to a shop by a transfer, so each place shows what it holds. A stock count is taken for one place on one day: the sheet lists what the books say is there, the counter writes what is on the shelf, and any difference is posted to the books."),
      p("Staff, shifts and payroll across shops", "A retail team works in shifts, on weekends and over festivals. Each person has a record in Svasamm One, with or without a phone login. Attendance is judged against the place and the shift, overtime follows from the punches, and payroll reads the same attendance, so the days you pay are the days that were worked. For HR on its own, see the [HRMS software page](/hrms-software)."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a retailer, we set up your shops and warehouse as places, your suppliers and the goods you buy, your staff and shifts, and your opening stock and balances."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your books, purchases and invoices in your currency.", "Each country trades in its own."],
        ["Tax", "VAT, GST or sales tax on each purchase line, with the rates for your goods.", "Rates and what is taxable are set by each country."],
        ["Payroll rules", "Contributions, deductions and payslip for your staff, with your accountant.", "Social contributions and pay tax differ everywhere."],
        ["Working week and shifts", "Your week, your shop shifts and public holidays, so overtime follows your own calendar.", "The working week and opening days differ by country."],
        ["Your shops", "Each shop and the warehouse as a place, and each shop as a cost centre if you want one.", "Every chain is laid out in its own way."],
        ["Time zone and support", "Support hours agreed with you, in your time zone.", "Your day is not ours."],
      ] },
      p("In India", "Indian retailers get the same system with GST on every purchase line as standard, and PF, ESI, professional tax and TDS in payroll. Read the page on [HR and payroll for multi-location retail](/pages/hrms-for-retail.html), or the [India ERP page](/pages/erp.html) for the detail."),
      p("Who it is for", "It suits a retailer of about ten to a few hundred people with several shops and a warehouse, who already has a billing counter and wants the buying, the stores, the staff and the books under control."),
      { type: "list", h: "What to ask in any retail ERP demo", items: [
        "Raise an indent for one shop, turn it into a purchase order and receive part of it at the warehouse. How much is still open?",
        "Transfer part of it to a shop. What does each place hold, and at what cost?",
        "Take a count of one shop. Where does the difference show in the books?",
        "Punch a shop assistant in from a phone at the shop. What happens if the punch is from somewhere else?",
        "Run payroll for a month. Do the days paid match the attendance?",
        "Ask how your billing counter and the books fit together. Which figures are typed and which come from a feed?",
        "Ask plainly what stays on your counter's system. Svasamm One offers no point of sale or online shop.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is retail ERP software?", a: "It is one system for a retailer's purchase, stores, staff and books, so each cost and each stock movement is entered once." },
    { q: "Do you provide a point-of-sale system?", a: "No. Svasamm One does not provide a point of sale, barcode billing or an online shop. It works beside the billing counter you already use, and holds the buying, stores, people and books." },
    { q: "Is it retail inventory software?", a: "For the stock a chain buys, holds and moves, yes: purchase, receipt, transfers and counts by place. Stock at the till, falling as each item is scanned, stays with your billing counter." },
    { q: "Can it keep a separate stock for each shop?", a: "Yes. Each shop and the warehouse is its own place with its own stock at moving-average cost, in one set of books. Stock moves between places by a transfer." },
    { q: "Can it handle staff shifts in many shops?", a: "Yes. Staff punch from a phone at a place you set up, or from a machine, and overtime follows from the punches. Payroll reads the same attendance." },
    { q: "Will it follow my country's tax and labour rules?", a: "Your currency, tax and payroll rules are set up for your country during onboarding. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian retailers get GST on every purchase line as standard, and PF, ESI, professional tax and TDS in payroll. Read the page on [HR and payroll for multi-location retail](/pages/hrms-for-retail.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. How much it costs: pricing in your currency on request, with a quotation after you tell us your country and team size." },
  ],
  cta: { title: "Get retail ERP pricing in your currency", body: "Tell us how many shops you run and how many people work in them. We reply with a quotation and the date we can start.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- Distribution & trading hub (2 Dec 2026, D9, D11)
// Folds in the best of /pages/erp-for-trading-distribution.html (retired, 301 to this page). Its claims
// were checked against svasamm-platform origin/develop on 23 Nov 2026 (see lib/industry-articles.ts):
// credit limit refusing a sale, ageing, receipts matched to invoices, discounts on the invoice, credit
// and debit notes, godowns with a transfer, batches and serials, moving-average cost, reorder levels,
// counts, purchase orders and the three-way match, HSN, an e-way bill NUMBER typed in, GSTR-1 and
// GSTR-3B prepared from the books. NOT claimed: sales orders or quotations (Finance has no sales-order
// flow), van sales, field sales, a distributor portal, scheme or claim handling, route planning.
const DISTRIBUTION = build("distribution-management-software", {
  title: "Distribution Management and Wholesale Distribution Software | Svasamm",
  description: "Distribution management software for distributors, wholesalers and the brands that sell through them: purchase, stock by godown, invoices, credit limits and receivables.",
  ld: ["Distribution management software", "Distribution Management Software", "Purchase, stock across godowns, invoices with tax on every line, credit limits and receivables for distributors, wholesalers and the brands that sell through them.", "Distribution management software"],
  name: "Distribution management software",
  badge: "Distribution · for any country",
  tagline: "Distribution management software for distributors, wholesalers and the brands behind them",
  blurb: "One system for what a distributor buys, what sits in each godown, what each customer owes and the books, and for a brand, what it has sold to each distributor.",
  ctaPrimary: "Get quote",
  featuresTitle: "Buying, stock, invoices and what customers owe, in one system",
  features: [
    { icon: "ph-shopping-cart", title: "Purchase from suppliers", body: "An indent becomes a purchase order, and the godown receives against it. The supplier's bill is matched to the order and the receipt before it is paid. Each supplier is rated from what it delivered." },
    { icon: "ph-warehouse", title: "Stock across godowns", body: "Each godown holds its own stock at moving-average cost. A transfer moves stock from one godown to another in one entry. Counts and reorder levels are built in." },
    { icon: "ph-receipt", title: "Invoices with tax on every line", body: "A sale is entered once. It takes the stock out of the right godown, posts to the books and puts the amount on the customer's account, with your country's tax on every line once it is set up for you." },
    { icon: "ph-shield-check", title: "Credit limits that stop a sale", body: "Each customer has a credit limit. An invoice that would take them past it is refused, with the reason, instead of a number nobody looks at." },
    { icon: "ph-scales", title: "Receivables by age", body: "Receipts are matched to the invoices they pay. The ageing report shows what is 30, 60 and 90 days old, customer by customer." },
    { icon: "ph-book-open", title: "The books underneath", body: "Every purchase, sale, transfer and receipt posts to the books as it happens, with a trial balance, cost centres, budgets and a month lock." },
  ],
  builtFor: ["Distributors and wholesalers", "Trading companies with several godowns", "Brands that sell through distributors", "Owner-run firms of ten to a few hundred people"],
  resources: {
    title: "Guides and more pages",
    intro: "Svasamm's guides to purchase, stock and receivables, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Distribution and trading", icon: "ph-truck", links: [
          { title: "CRM software for leads and deals", href: "/crm-software" },
          { title: "DMS: distributor management for OEMs", href: "/pages/dms.html" },
          { title: "Food manufacturing software and FMCG", href: "/food-manufacturing-software" },
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
          { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
          { title: "Physical verification of stock: process and report format", href: "/pages/physical-stock-verification.html" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing distribution software",
    sections: [
      p("What distribution management software has to do", "A distributor makes or loses money in three places. The stock is not where the register says. The invoice goes out wrong. The customer owes too much for too long. Distribution software answers all three by recording each purchase, each stock movement and each sale once, and posting them to the books as they happen. Svasamm One does this for a distributor, a wholesaler or a trading company, in any country."),
      p("Two readers, one page", "People search for this in two ways. A distributor or wholesaler wants distribution ERP: buying, stock, invoices and receivables for its own business. A brand that sells through distributors wants a distribution management system: a view of what it has sold to each distributor and what each one owes. Svasamm One serves the first fully. For the second, it is the system that holds the brand's own side of the trade. The next sections say which is which."),
      { type: "table", h: "Modules of Svasamm One for a distributor", cols: ["Module", "What it does", "Where it stands"], rows: [
        ["Purchase", "Indent, purchase order and goods received, with approvals and a budget check. The bill is matched three ways, order, receipt and bill, before it is paid. Each supplier is rated from what it delivered.", "Ready from day one"],
        ["Stores", "Stock by godown at moving-average cost. Transfers between godowns, stock counts and reorder levels. Batches and serial numbers where your goods need them.", "Ready from day one"],
        ["Invoices and receivables", "Invoices with discounts recorded on them, credit and debit notes for returns, credit limits that refuse a sale, receipts matched to invoices and an ageing report.", "Ready from day one"],
        ["Accounts", "Ledger with receivables and payables, cost centres and budgets, trial balance, profit and loss, and a month lock once a period is closed.", "Ready from day one"],
        ["Tax", "Your country's tax on every invoice and purchase line, with the right rates for your goods.", "Set up for your country during onboarding"],
        ["People and payroll", "Attendance, shifts and payroll for godown staff and the sales team, with payslips.", "Set up for your country during onboarding"],
      ] },
      p("Stock across godowns", "Each godown holds its own stock, and a transfer moves it out of one and into another in a single entry. Stock is valued at moving-average cost, worked out by the books, so the closing figure agrees with them. A count is entered against the register and the difference is posted to the books, not typed over. Reorder levels are set for each item, so what is running low is on a list before it is out. Batches and serial numbers are set up during onboarding where the goods need them, such as expiry-dated goods or serial-numbered appliances."),
      p("Credit limits that stop a sale, and receivables by age", "Each customer has a credit limit. When an invoice would take them past it, Svasamm One refuses the sale and says why. Collections get the same discipline. A customer's receipts are matched to the invoices they pay, and the ageing report shows what is 30, 60 and 90 days old. The person chasing money starts from the oldest bill, not from whoever shouts loudest."),
      p("Invoices with tax on every line", "An invoice carries your country's tax on every line and posts to the ledger as it is issued. Discounts are recorded on the invoice, so the rate a customer got is visible later and the same customer does not get three rates in a month. Credit and debit notes correct a sale or a rate and stay tied to the original invoice. Nothing is retyped into a second package, so the stock register, the books and the tax return cannot drift apart."),
      p("Wholesale distribution software: buying well", "A distributor's buying decides its margin. The fast mover must not run out while the slow one fills the godown. Reorder levels show what is low. Purchase orders show what is already on the way. Supplier rating shows who delivers on time and in full, so the next order goes to the right supplier. The three-way match stops a bill from being paid for goods that did not arrive."),
      p("A brand and its distributors", "A brand that sells through distributors treats each one as a customer. In Svasamm One each distributor has its own account, its own credit limit, its own invoices and its own ageing, so the brand sees what it has sold to each one and what each one owes. Stock at the brand's own depots is kept by godown, and a transfer moves it between them. Svasamm One does not show a distributor's own sales to its customers. If you are an equipment maker who needs that view, with each distributor in its own workspace, read the [DMS page](/pages/dms.html)."),
      p("Sales teams, leads and follow-up", "Distribution is also a relationship business. Leads, deals and follow-ups are covered on the [CRM software page](/crm-software). Svasamm One does not provide van sales, a field-sales app or route planning. Where your sales team uses one, it sits beside Svasamm One, and the invoice, the stock and the receivable are kept here."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a distributor, we set up your godowns, your item list and the goods that need batches or serial numbers, your customers with their opening balances and credit limits, your suppliers, your discount practice and your chart of accounts. We start from your current sales and stock sheets."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your books, purchases and invoices in your currency.", "Each country trades in its own."],
        ["Tax", "VAT, GST or sales tax on each invoice and purchase line, with the rates for your goods.", "Rates and what is taxable are set by each country."],
        ["Your godowns and items", "Each godown as a place, your items, units and the goods that need batches or serials.", "Every distributor is laid out in its own way."],
        ["Customers and credit", "Customers with opening balances and credit limits, and your discount practice.", "Credit terms follow local trade."],
        ["Payroll rules", "Contributions, deductions and payslip for your staff, with your accountant.", "Social contributions and pay tax differ everywhere."],
        ["Time zone and support", "Support hours agreed with you, in your time zone.", "Your day is not ours."],
      ] },
      p("In India", "Indian distributors get the same system with GST on every invoice and purchase line as standard, with the HSN code and the right CGST, SGST or IGST worked out from the place of supply. The e-way bill number is recorded against the invoice. GSTR-1 and GSTR-3B are prepared from the books, with the HSN summary, so the return is a check and not a rebuild. Your chartered accountant still files and signs it. TDS and TCS are tracked where they apply, and payroll carries PF, ESI, professional tax and TDS. Read the [India ERP page](/pages/erp.html) for the detail."),
      p("Who it is for", "It suits a distributor, wholesaler or trading company of about ten to a few hundred people with one or more godowns, and a brand that wants its sales to distributors and what they owe in one set of books."),
      { type: "list", h: "What to ask in any distribution software demo", items: [
        "Enter one sale. Which godown does the stock leave, and where does the amount appear in the books and on the customer's account?",
        "Try to invoice a customer who is past their credit limit. What happens?",
        "Transfer stock between two godowns. What does each one hold afterwards, and at what cost?",
        "Pay part of an invoice. Which invoice does the receipt settle, and how does the ageing change?",
        "Show a count for one godown. Where does the difference appear in the books?",
        "Ask what the system does not do. Svasamm One has no van sales, no route planning and no view of a distributor's own sales.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is distribution management software?", a: "It is one system for a distributor's buying, stock, invoices and receivables, so each purchase, stock movement and sale is entered once and the books follow." },
    { q: "Is it wholesale distribution software?", a: "Yes. A wholesaler or distributor gets purchase, stock by godown, invoices with tax on every line, credit limits and receivables by age, with the books underneath." },
    { q: "Can it manage several warehouses?", a: "Yes. Each godown holds its own stock at moving-average cost, and a transfer between godowns is one entry. Batches and serial numbers, where your goods need them, are set up during onboarding." },
    { q: "Does it track customer credit limits and what customers owe?", a: "Yes. A sale to a customer past their credit limit is refused, receipts are matched to invoices, and the ageing report shows what is overdue customer by customer." },
    { q: "Can a brand see how its distributors are doing?", a: "A brand sees its own sales to each distributor, what each one owes and the stock at its own depots. A distributor's own sales to its customers are not shown by Svasamm One. For that, read the [DMS page](/pages/dms.html), which is distributor management for equipment makers." },
    { q: "Does it have van sales or a field-sales app?", a: "No. Svasamm One does not provide van sales, a field-sales app or route planning. It keeps the invoice, the stock and the receivable behind whatever your sales team uses." },
    { q: "Can it take orders and quotations before the invoice?", a: "The invoice is where a sale starts in Svasamm One. The stock, the tax and the receivable follow from it. Svasamm One does not have a separate sales-order screen today." },
    { q: "Will it follow my country's tax rules?", a: "Your currency and tax are set up for your country during onboarding. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian distributors get GST on every invoice line as standard, with the HSN code, the e-way bill number and GSTR-1 and GSTR-3B prepared from the books. Read the [India ERP page](/pages/erp.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. How much it costs: pricing in your currency on request, with a quotation after you tell us your country and team size." },
  ],
  cta: { title: "Get distribution software pricing in your currency", body: "Tell us how many godowns you run and how many people work in them. We reply with a quotation and the date we can start.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- Healthcare hub (2 Dec 2026, D9, D11)
// SHORT, on purpose. It never targets "hospital management system" (lucoze.com keeps that search): that phrase is
// in no title, heading, description or FAQ here. It sends clinic and hospital buyers to lucoze.com and HR buyers
// to the hospitals HRMS page. Claims: purchase, stores, shifts and rosters, payroll, fixed assets, cost centres
// (the modules the other hubs use). Nothing clinical is claimed for Svasamm One; Lucoze's own pages carry that.
const HEALTHCARE = build("healthcare-erp-software", {
  title: "Healthcare ERP Software for Hospitals and Clinics | Svasamm",
  description: "Healthcare ERP software for hospitals and clinics: purchase, stores, staff rosters, payroll and the books. Patient care software is Lucoze, on lucoze.com.",
  ld: ["Healthcare ERP software", "Healthcare ERP Software", "Purchase, stores, staff shifts, payroll, assets and the books for hospitals and clinics. Patient care software is Lucoze.", "Healthcare ERP software"],
  name: "Healthcare ERP software",
  badge: "Healthcare ERP · for any country",
  tagline: "Healthcare ERP software for hospitals and clinics",
  blurb: "One system for what a hospital or clinic buys, what sits in its stores, who works which shift and the books. For patients, beds and appointments, you want Lucoze.",
  ctaPrimary: "Get quote",
  featuresTitle: "The back office of a hospital or clinic",
  features: [
    { icon: "ph-shopping-cart", title: "Purchase for every department", body: "A ward or department raises an indent, the office turns it into a purchase order, and the store receives against it. The supplier's bill is matched to the order and the receipt before it is paid." },
    { icon: "ph-warehouse", title: "Stores by place", body: "A main store, a ward store or a pharmacy store, each with its own stock at moving-average cost. Transfers, counts and reorder levels are built in." },
    { icon: "ph-clock", title: "Shifts and rosters", body: "Nurses, doctors on duty and support staff punch against their shift. A night shift is counted on the day it started, and overtime follows the punches." },
    { icon: "ph-money", title: "Payroll for every department", body: "All your staff on one attendance record, with payroll set up for your country's rules." },
    { icon: "ph-buildings", title: "Equipment and assets", body: "A register of assets with depreciation charged, and spares issued to a machine." },
    { icon: "ph-book-open", title: "The books underneath", body: "Every purchase bill and payroll run posts to the books as it happens, with a cost centre for each department, a trial balance and a month lock." },
  ],
  builtFor: ["Hospitals", "Multi-doctor clinics", "Diagnostic and day-care centres", "Owner-run groups of ten to a few hundred people"],
  resources: {
    title: "Guides and more pages",
    intro: "Where to go for patient care software and for HR in a hospital, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Hospitals and clinics", icon: "ph-heartbeat", links: [
          { title: "Lucoze: software for hospitals and clinics", href: "https://lucoze.com" },
          { title: "HR and payroll for hospitals and clinics (India)", href: "/pages/hrms-for-hospitals-clinics.html" },
          { title: "HRMS software: HR, attendance and payroll", href: "/hrms-software" },
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Healthcare ERP: what it covers and what it does not",
    sections: [
      p("Two kinds of software, two homes", "A hospital or clinic runs two systems. The first looks after patients: appointments, records, billing at the desk, the lab and the pharmacy, and beds. The second looks after the organisation: what it buys, what is in its stores, who works which shift, what staff are paid and the books. Healthcare ERP means the second one. Svasamm One is that. The first is Lucoze."),
      p("Clinics and hospitals: go to Lucoze", "Lucoze is Svasamm's software for hospitals and clinics. It covers the patient side, from appointments and patient records to billing, the lab, the pharmacy and beds. Its pages for hospitals and for clinics are on [lucoze.com](https://lucoze.com), with the detail a buyer needs. If you came here looking for patient care software, start there."),
      p("Hospital ERP: the back office in Svasamm One", "A hospital buys all day: medicines and consumables, linen, food, spares for equipment. Svasamm One runs that purchase from indent to purchase order to goods received, matches the bill three ways and keeps each store's stock at moving-average cost. Staff work in shifts, so attendance, rosters and payroll sit on one record. Equipment goes in an asset register with depreciation. Every cost lands in the books, with a cost centre for each department."),
      p("HR for hospitals", "Hospital HR has its own shape: night shifts, on-call duty, locums and a large support team. Read the page on [HR and payroll for hospitals and clinics](/pages/hrms-for-hospitals-clinics.html), or the [HRMS software page](/hrms-software) for payroll in your country."),
      p("What is set up for your country", ONBOARDING_NOTE + " For a hospital or clinic, we set up your stores and departments, your suppliers, your staff and shifts, and your opening balances."),
      p("In India", "Indian hospitals and clinics get the same system with GST on every purchase line as standard, and PF, ESI, professional tax and TDS in payroll. Lucoze serves Indian clinics and hospitals on lucoze.com. Read the [HR page for hospitals and clinics](/pages/hrms-for-hospitals-clinics.html) or the [India ERP page](/pages/erp.html)."),
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is healthcare ERP software?", a: "It is one system for the organisation behind patient care: purchase, stores, staff shifts, payroll, assets and the books. Patient records, appointments and beds are patient care software." },
    { q: "Is Svasamm One a hospital ERP?", a: "For the back office, yes: purchase, stores by place, shifts and rosters, payroll, equipment and the books. For patients, beds and appointments, use Lucoze on [lucoze.com](https://lucoze.com)." },
    { q: "Where do I find software for patients, appointments and billing?", a: "On [lucoze.com](https://lucoze.com). Lucoze is Svasamm's software for hospitals and clinics." },
    { q: "Can it run payroll for hospital staff?", a: "Yes. Staff punch against their shift, a night shift counts on the day it started, and payroll reads the same attendance. See [HR and payroll for hospitals and clinics](/pages/hrms-for-hospitals-clinics.html)." },
    { q: "Will it follow my country's tax and labour rules?", a: "Your currency, tax and payroll rules are set up for your country during onboarding. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian hospitals and clinics get GST on every purchase line as standard, and PF, ESI, professional tax and TDS in payroll. Lucoze is on [lucoze.com](https://lucoze.com)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. How much it costs: pricing in your currency on request, with a quotation after you tell us your country and team size." },
  ],
  cta: { title: "Get healthcare ERP pricing in your currency", body: "Tell us how many sites you run and how many people work in them. We reply with a quotation and the date we can start.", primary: "Get quote", secondary: "Book a demo" },
});

// ---------------------------------------------------------------- Professional services hub (2 Dec 2026, D9, D11)
// Folds in the best of /pages/erp-for-services-firms.html (retired, 301 to this page). Claims checked on 23 Nov 2026
// (lib/industry-articles.ts): invoicing, ageing, receipts matched to invoices, cost centres and budgets, payroll cost
// into the cost centres, attendance and leave. NOT claimed: milestone or retainer billing, quotations, project costing
// in the books, remote monitoring. Timesheets and job costing belong to the Projects page and T4Suite.
const CONSULTING = build("consulting-erp-software", {
  title: "Consulting ERP Software for Professional Services | Svasamm",
  description: "Consulting ERP software for professional services firms: invoices, receivables, cost by team and client, payroll and the books, with timesheets and projects beside it.",
  ld: ["Consulting ERP software", "Consulting ERP Software", "Invoices with tax on every line, receivables, cost by team and client, payroll and the books for professional services firms, with timesheets and projects beside it.", "Consulting ERP software"],
  name: "Consulting ERP software",
  badge: "Professional services ERP · for any country",
  tagline: "ERP software for consulting and professional services firms",
  blurb: "One system for what a professional services firm bills, who owes it money, what each team and client costs and what the staff are paid, with timesheets and projects beside it.",
  ctaPrimary: "Get quote",
  featuresTitle: "Billing, receivables and cost by team, in one system",
  features: [
    { icon: "ph-receipt", title: "Invoices with tax on every line", body: "An invoice carries your country's tax on every line once it is set up for you, and posts to the books as it is issued. Credit notes correct it." },
    { icon: "ph-scales", title: "Receivables by client", body: "Receipts are matched to the invoices they pay. The ageing report shows what is 30, 60 and 90 days old, client by client." },
    { icon: "ph-chart-bar", title: "Cost by team and client", body: "Cost centres show the income and cost of each team, branch or client group, and budgets set against them show who is over." },
    { icon: "ph-money", title: "Payroll in the same system", body: "Salaries come from payroll, so the cost of a team is the real payroll, not an estimate. Payroll is set up for your country's rules." },
    { icon: "ph-clock", title: "Attendance and leave", body: "Punches from a phone where you allow it, shifts, leave balances and a supervisor's decision on each request." },
    { icon: "ph-book-open", title: "The books underneath", body: "Every invoice, receipt, supplier bill and payroll run posts to the books as it happens, with a trial balance and a month lock." },
  ],
  builtFor: ["Consulting and advisory firms", "Agencies and consultancies", "Engineering and design practices", "Owner-run firms of ten to a few hundred people"],
  resources: {
    title: "Guides and more pages",
    intro: "Svasamm's pages for timesheets, projects and practice management, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr 1fr",
    columns: [
      {
        heading: "Professional services", icon: "ph-briefcase", links: [
          { title: "Project management and timesheet software", href: "/project-management-software" },
          { title: "T4Suite: practice management for CA and compliance firms", href: "https://t4suite.com" },
          { title: "HRMS software: HR, attendance and payroll", href: "/hrms-software" },
          { title: "CRM software for leads and deals", href: "/crm-software" },
        ],
      },
      ...OTHER_PAGES.columns,
    ],
  },
  guide: {
    title: "Choosing consulting ERP software",
    sections: [
      p("What consulting ERP software has to do", "A professional services firm sells people's time. Its books must answer different questions from a trader's. What did each client and engagement cost? Who has not paid? Is the firm earning on the work it takes? Consulting ERP software answers these by keeping billing, receivables, payroll and the books in one place, so the cost of a team is the real payroll and the amount a client owes is the real ledger."),
      p("Professional services firms and their software", "Searches for consulting software, professional services automation and PSA software mean different things. Some want timesheets and project billing. Some want the books and payroll. Svasamm covers them as two pages. This one is the ERP side: invoices, receivables, cost centres, payroll and the books. The [project management and timesheet page](/project-management-software) is the timesheet side: clients, jobs, tasks, time tracking and billing from completed work. Svasamm does not provide remote monitoring for IT service providers."),
      { type: "table", h: "Modules of Svasamm One for a professional services firm", cols: ["Module", "What it does", "Where it stands"], rows: [
        ["Invoicing and receivables", "Invoices with credit notes, receipts matched to invoices and an ageing report by client.", "Ready from day one"],
        ["Accounts", "Ledger, cost centres and budgets, trial balance, profit and loss, and a month lock once a period is closed.", "Ready from day one"],
        ["People", "Attendance, shifts, leave and a supervisor's decision on each request.", "Ready from day one"],
        ["Payroll", "Salaries with payslips, whose cost feeds the cost centres.", "Set up for your country during onboarding"],
        ["Tax", "Your country's tax on every invoice line.", "Set up for your country during onboarding"],
        ["Project billing", "Milestone, retainer or hourly billing, the way you agree it with clients.", "Set up for your firm during onboarding"],
      ] },
      p("Timesheets, PSA software and project accounting", "Timesheets record the hours. Project accounting says what a project earned and cost. In Svasamm, hours are kept on the [project management page](/project-management-software), and the cost of people comes from payroll through cost centres in the books. Cost centres give each team, branch or client group its own income and cost. How you split a project is set up for your firm during onboarding."),
      p("Agencies and consultancies", "An agency or consultancy has a few clients on retainers and many on projects. Each client can be a cost centre, so the invoices raised, the freelancers' bills paid and the salaries charged show as one picture per client. Receivables are chased from the oldest bill. Staff attendance, leave and payroll run in the same system. Svasamm One does not provide creative proofing, ad-platform reporting or a campaign calendar."),
      p("CA and compliance firms", "A chartered accountancy or compliance practice has its own needs: clients and filings, due dates, documents and a client portal. That is [T4Suite](https://t4suite.com), Svasamm's practice management software for CA and compliance firms."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For a firm, we set up your clients with their opening balances, your invoice series, your teams as cost centres, your staff and leave policy, and your chart of accounts."),
      { type: "table", h: "What is set up for your country during onboarding", cols: ["Setting", "What we set up with you", "Why it differs by country"], rows: [
        ["Currency", "Your books and invoices in your currency.", "Each country trades in its own."],
        ["Tax", "VAT, GST or sales tax on each invoice line.", "Rates and what is taxable are set by each country."],
        ["Teams and clients", "Teams, branches and client groups as cost centres.", "Every firm is organised in its own way."],
        ["Payroll rules", "Contributions, deductions and payslip for your staff, with your accountant.", "Social contributions and pay tax differ everywhere."],
        ["Time zone and support", "Support hours agreed with you, in your time zone.", "Your day is not ours."],
      ] },
      p("In India", "Indian firms get the same system with GST on every invoice, with the SAC code and the right CGST, SGST or IGST from the place of supply. Clients' TDS is recorded against the receipt so the credit you claim agrees with what was deducted. GSTR-1 and GSTR-3B are prepared from the books, and payroll carries PF, ESI, professional tax and TDS. Read the [India ERP page](/pages/erp.html) for the detail."),
      p("Who it is for", "It suits a professional services firm of about ten to a few hundred people that bills clients, pays a team and wants the cost of each team and client in the books."),
      { type: "list", h: "What to ask in any consulting ERP demo", items: [
        "Issue an invoice and take a part payment. Which invoice does the receipt settle, and how does the ageing change?",
        "Show the income and cost of one team. Where does the salary cost come from?",
        "Show how a retainer, a milestone and an hourly engagement are billed, and what the books show at month end.",
        "Ask where the hours are kept and how they reach the invoice.",
        "Ask plainly what stays in another tool.",
      ] },
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is consulting ERP software?", a: "It is one system for a professional services firm's invoices, receivables, payroll and books, so the cost of each team and client can be seen." },
    { q: "Is it timesheet software or PSA software?", a: "The books, receivables, payroll and cost centres are in Svasamm One. Timesheets, jobs and billing from completed work are on the [project management page](/project-management-software). Svasamm does not provide remote monitoring for IT service providers." },
    { q: "Can it track project profitability?", a: "Cost centres give each team, branch or client group its own income and cost, and payroll feeds the real salary cost into them. How you split a project is set up for your firm during onboarding." },
    { q: "Does it support milestone and retainer billing?", a: "The invoice, tax and receivable that follow a milestone or a retainer are built in. How your milestones and retainers are scheduled is set up for your firm during onboarding." },
    { q: "Is there software for CA and compliance firms?", a: "Yes. That is [T4Suite](https://t4suite.com), practice management for CA and compliance firms." },
    { q: "Is there a page for construction and contracting firms?", a: "Yes. Read [construction ERP software for contractors](/construction-erp-software)." },
    { q: "Will it follow my country's tax rules?", a: "Your currency, tax and payroll rules are set up for your country during onboarding. See examples for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Indian firms get GST on every invoice, clients' TDS recorded against the receipt, and payroll with PF, ESI, professional tax and TDS. Read the [India ERP page](/pages/erp.html)." },
    { q: "Do you serve businesses outside India?", a: "Yes. Svasamm One is one app for any country, set up for your currency, tax and payroll during onboarding. How much it costs: pricing in your currency on request, with a quotation after you tell us your country and team size." },
  ],
  cta: { title: "Get consulting ERP pricing in your currency", body: "Tell us how many people work in your firm and how you bill. We reply with a quotation and the date we can start.", primary: "Get quote", secondary: "Book a demo" },
});

export const GLOBAL_PRODUCT_BY_SLUG: Record<GlobalSlug, Product> = {
  "erp-software": ERP,
  "hrms-software": HRMS,
  "crm-software": CRM,
  "helpdesk-software": HELPDESK,
  "project-management-software": PROJECTS,
  "food-manufacturing-software": FOOD,
  "construction-erp-software": CONSTRUCTION,
  "transport-management-software": TRANSPORT,
  "manufacturing-erp-software": MANUFACTURING,
  "retail-erp-software": RETAIL,
  "distribution-management-software": DISTRIBUTION,
  "consulting-erp-software": CONSULTING,
  "steel-industry-erp-software": STEEL,
  "rice-mill-software": RICE,
  "healthcare-erp-software": HEALTHCARE,
  ae: AE,
  sa: SA,
  sg: SG,
  uk: UK,
};
