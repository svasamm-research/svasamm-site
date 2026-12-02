// The worldwide pages (Mithun, 2 Dec 2026; web-dev docs/overseas/DECISIONS.md D4 and world-demand.md §8).
// Four pages at NEW urls, written for any business, beside the India pages that keep their own
// content, title and url (so their ranking cannot fall). Each pairs with its India page by hreflang.
//
// RULES (Mithun, 2 Dec 2026):
//  - Sell first: a client's country needs are set up in 3-4 weeks. A page says "set up for your country
//    during onboarding". It never says "not built", and it never claims a feature the product lacks.
//  - No price figures. "Pricing in your currency on request", with a button to the lead form.
//  - No "India" or "Indian" in a title, an H1 or a description; no INR; areaServed is Worldwide.
//  - Claims about the product: ERP = lib/materials-articles.ts header and lib/products.ts (erp);
//    HRMS = lib/people-articles.ts and the People product; CRM and Helpdesk = the basic version being
//    built, and ONLY this scope: CRM = leads, contacts and companies, deals and a pipeline, follow-ups
//    and reminders, activity history. Helpdesk = tickets by email or portal, assignment, SLA timers, a
//    customer portal, ticket history. No AI, no telephony, no marketing automation.
//  - Fixed assets are NOT claimed on the ERP page: no source in this repo lists them as built.
import type { Faq, Product, Block } from "./types";
import { SCREENS, SITE_URL } from "./site";
import { faqPageLd } from "./products";

/** One worldwide page and the India page it pairs with. */
export type GlobalSlug = "erp-software" | "hrms-software" | "crm-software" | "helpdesk-software";

export const GLOBAL_PAIRS: Record<GlobalSlug, { india: string; solution: string }> = {
  "erp-software": { india: "/pages/erp.html", solution: "erp" },
  "hrms-software": { india: "/pages/hrms.html", solution: "hrms" },
  "crm-software": { india: "/pages/crm.html", solution: "crm" },
  "helpdesk-software": { india: "/pages/service-desk.html", solution: "service-desk" },
};

/** hreflang for a pair: the worldwide page is x-default and "en"; the India page is en-IN. Both pages carry all three. */
export function hreflangFor(slug: GlobalSlug): Record<string, string> {
  const global = `${SITE_URL}/${slug}`;
  return { "x-default": global, en: global, "en-IN": `${SITE_URL}${GLOBAL_PAIRS[slug].india}` };
}

/** The India page's own path (e.g. "erp.html") -> its worldwide page, so the dispatcher can add the same alternates. */
export const GLOBAL_BY_INDIA_SLUG: Record<string, GlobalSlug> = Object.fromEntries(
  (Object.keys(GLOBAL_PAIRS) as GlobalSlug[]).map((g) => [GLOBAL_PAIRS[g].india.replace("/pages/", ""), g]),
);

const PRICING = "Pricing in your currency on request. Tell us your country and your team size, and we send a quotation in your currency.";
const ONBOARDING_NOTE =
  "Svasamm One is set up for your country during onboarding. That means your currency, your tax, your forms and your working week. It takes three to four weeks, and we do it with you.";

const OTHER_PAGES = {
  title: "Svasamm worldwide",
  intro: "The same Svasamm One system, as four pages for businesses in any country.",
  grid: "1fr",
  columns: [
    {
      heading: "Software for any country", icon: "ph-buildings", links: [
        { title: "ERP software: finance, purchase and stores", href: "/erp-software" },
        { title: "HRMS software: HR, attendance and payroll", href: "/hrms-software" },
        { title: "CRM software for small business", href: "/crm-software" },
        { title: "Helpdesk software: ticketing with SLA timers", href: "/helpdesk-software" },
      ],
    },
  ],
};

const jsonLd = (slug: GlobalSlug, name: string, serviceType: string, description: string, crumb: string): object[] => [
  {
    "@context": "https://schema.org", "@type": "Service", name, serviceType, description,
    provider: { "@type": "Organization", name: "Svasamm Research Pvt Ltd", url: SITE_URL },
    areaServed: "Worldwide",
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
  ctaPrimary: "Get pricing in your currency",
  heroScreen: SCREENS.materialsOrders,
  featuresTitle: "Finance, purchase and stores on one system",
  features: [
    { icon: "ph-book-open", title: "Finance and accounting", body: "A general ledger with receivables and payables, cost centres and budgets, and a month lock once a period is closed." },
    { icon: "ph-shopping-cart", title: "Purchase", body: "Indent, purchase order and goods received, with approvals and a budget check. The supplier's bill is matched three ways before it is paid." },
    { icon: "ph-warehouse", title: "Stores and warehouses", body: "Stock by warehouse at moving-average cost. Issues to a department or machine, transfers between warehouses, and stock counts." },
    { icon: "ph-shield-check", title: "Vendor rating", body: "Each supplier is rated from what they delivered: on time, in full, and as ordered. You see it when you choose the next supplier." },
    { icon: "ph-receipt", title: "Sales and billing", body: "Orders to invoice, with your country's tax on every line, once it is set up for you during onboarding." },
    { icon: "ph-users-three", title: "People and payroll", body: "The same system carries your staff, attendance and leave. See the HRMS page for payroll in your country." },
  ],
  builtFor: ["Small and mid-sized businesses", "Manufacturers and food makers", "Trading and distribution", "Service and project firms"],
  resources: {
    title: "Guides and more pages",
    intro: "Plain guides to the work an ERP does, and the other Svasamm pages for businesses in any country.",
    grid: "1fr 1fr",
    columns: [
      {
        heading: "Purchase and stores guides", icon: "ph-file-text", links: [
          { title: "Three-way matching in accounts payable", href: "/pages/three-way-match-po-grn-bill.html" },
          { title: "Physical verification of stock: process and report format", href: "/pages/physical-stock-verification.html" },
          { title: "Reorder level: the formula and how to set it", href: "/pages/reorder-level-formula.html" },
          { title: "Vendor rating: methods, formula and format", href: "/pages/vendor-rating-method.html" },
        ],
      },
      OTHER_PAGES.columns[0],
    ],
  },
  guide: {
    title: "Choosing ERP software",
    sections: [
      p("What ERP software does", "ERP stands for enterprise resource planning. In plain words, it is one system that holds your accounts, your purchases and your stock, so that nobody types the same figure twice. When a goods receipt is saved in the store, the books know about it. When a supplier's bill arrives, it is checked against what you ordered and what you received. When a month is closed, it stays closed. A small business gets the same discipline that a large company's finance and stores teams rely on, without needing a large company's team."),
      { type: "list", h: "What Svasamm One's ERP covers", items: [
        { b: "Finance.", t: "A general ledger, receivables and payables, cost centres, budgets and a month lock." },
        { b: "Purchase.", t: "Indents, purchase orders with approval and a budget check, goods received against the order, and a bill matched three ways: order, receipt and bill." },
        { b: "Stores.", t: "Stock by warehouse at moving-average cost. The cost of an issue is worked out by the books, never typed, so the stock in the store and the stock in the books are one figure." },
        { b: "Stock counts.", t: "A physical count whose difference posts to the books only after someone approves it." },
        { b: "Vendor rating.", t: "A score for each supplier from the documents you already record." },
        { b: "Sales and billing.", t: "Orders to invoice, with tax on every line." },
      ] },
      p("Who it is for", "Svasamm One's ERP suits a business of about ten to a few hundred people that buys material, keeps stock and has to close its books each month. Typical users are manufacturers and food makers, traders and distributors, and service or project firms that buy in goods and services. It is not an ERP for a very large group with many companies in many countries. If that is you, say so on the first call, and we will tell you plainly whether it fits."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " The first call is about how your business works: what you buy, what you sell, how many warehouses you run, who approves what. We then set up your chart of accounts, your tax (VAT, GST or sales tax), your currency, and your invoice and report layouts. We load your opening balances with you, and we sit with your team through the first month end. A tax or a form that is particular to your country is set up in this stage. We tell you at the start what it needs, so there are no surprises later."),
      p("Cloud ERP: nothing to install", "You open the system in a browser. Your accountant, your store keeper and your owner each sign in and see their own work. Svasamm's team keeps the system running and updated, so there is no server for you to buy or look after."),
      p("What it costs", PRICING + " Use the button below, and a person replies within one business day."),
    ],
  },
  faqs: [
    { q: "What is ERP software?", a: "ERP is one system for your accounts, purchases, stock and sales, so each figure is entered once and the books always agree with the store. Svasamm One's ERP covers finance, purchase, stores and billing." },
    { q: "Can it be set up for my country's tax and currency?", a: "Yes. Your tax (VAT, GST or sales tax), your currency and your invoice layout are set up for your country during onboarding, which takes about three to four weeks. We do it with you." },
    { q: "Is it cloud ERP?", a: "Yes. You sign in from a browser and there is nothing to install. Svasamm's team keeps it running and updated." },
    { q: "Can we take only purchase and stores?", a: "Yes. The purchase and stores part can be taken on its own with the books it posts to: indents, purchase orders with approval and a budget check, goods received against the order, and the bill matched three ways." },
    { q: "How is stock valued?", a: "At moving-average cost, per material and warehouse. The cost of an issue is worked out by the books, never typed." },
    { q: "Does the ERP run more than one warehouse?", a: "Yes. Each warehouse is its own place with its own stock, in one set of books." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and team size, and we reply with a quotation." },
  ],
  cta: { title: "Get ERP pricing in your currency", body: "Tell us your country and what you need. We reply within one business day with a quotation and the date we can start your setup.", primary: "Get pricing in your currency", secondary: "Book a demo" },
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
  ctaPrimary: "Get pricing in your currency",
  heroScreen: SCREENS.peopleAttendance,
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
    grid: "1fr",
    columns: [OTHER_PAGES.columns[0]],
  },
  guide: {
    title: "Choosing HRMS software",
    sections: [
      p("What HRMS software does", "HRMS stands for human resource management system. It keeps everything about the people who work for you in one record: who they are, what they are paid, when they came to work, what leave they took, and what is paid at the end of the month. HR software and payroll software used to be two products. In a small business they are one job, because payroll is only attendance and leave turned into money. Svasamm People does them together, so the days a person worked, took leave or was absent make the month that payroll pays."),
      { type: "list", h: "From the punch to the payslip", items: [
        { b: "Employee records.", t: "One record for each person, with joining date, pay structure and bank details. Import your existing list from a spreadsheet." },
        { b: "Shifts.", t: "Shift timings and rosters for each site, so lateness and overtime are worked out the same way for everyone." },
        { b: "Attendance.", t: "Staff punch in from their phone, and only from inside the office. A supervisor can correct a missed punch, and the correction is on record." },
        { b: "Leave and holidays.", t: "Leave types and balances, requests that a supervisor approves, and a holiday list for each site." },
        { b: "Payroll.", t: "A monthly run that takes the days worked and applies your pay structure." },
      ] },
      p("Who it is for", "It suits a business with about ten to a few hundred staff, on one site or many: a factory with shifts, a chain of shops, a clinic, a services firm. If you run payroll from a spreadsheet and chase attendance on paper or in chat messages, this is the step up. It is not built for a company with tens of thousands of staff."),
      p("How onboarding works for your country", "Attendance, leave, shifts, holidays and employee records work the same in every country. Payroll does not, because each country has its own taxes, social contributions, payslip format and filing dates. " + ONBOARDING_NOTE + " For payroll, we sit with you and your accountant, write down the rules that apply to your staff, and set them up. Then we run your last month's payroll side by side with the old way and compare the figures line by line, before you go live."),
      p("Staff on their phones", "Staff use the Svasamm One app on their own phones. They punch in, ask for leave and read their payslips there. Supervisors approve requests from the same app, so a leave request does not wait for someone to be at a desk."),
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is HRMS software?", a: "HRMS (human resource management system) software keeps your employee records, attendance, leave and payroll in one place. Svasamm People covers all four, and each one feeds the next." },
    { q: "Does payroll work for my country?", a: "Payroll is set up for your country's rules during onboarding. That covers the deductions, the contributions, the payslip and the filing dates. It takes about three to four weeks, and we run your last month side by side before you go live." },
    { q: "Can staff use it on their phones?", a: "Yes. On the Svasamm One app staff punch in from inside the office, ask for leave and see their payslips." },
    { q: "Does attendance connect to payroll?", a: "Yes. The days a person was present, on leave or absent, and their overtime, make the month that payroll pays." },
    { q: "Can we import our current employee list?", a: "Yes. Employees can be added one by one or imported from a spreadsheet." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and head count, and we reply with a quotation." },
  ],
  cta: { title: "Get HRMS pricing in your currency", body: "Tell us your country and how many people you employ. We reply within one business day with a quotation and a date for your setup.", primary: "Get pricing in your currency", secondary: "Book a demo" },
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
  heroImage: "/hero/crm.webp",
  featuresTitle: "From the first enquiry to the signed deal",
  features: [
    { icon: "ph-funnel", title: "Leads", body: "Every enquiry is a lead with an owner and a status. Nothing sits in someone's inbox or notebook." },
    { icon: "ph-user-circle", title: "Contacts and companies", body: "People are linked to the company they work for, so you see every person you deal with at one customer." },
    { icon: "ph-chart-bar", title: "Deals and a pipeline", body: "Each deal has a value, a stage and an owner. Move it across the pipeline stages you define." },
    { icon: "ph-timer", title: "Follow-ups and reminders", body: "Set the next step on a lead or deal with a date. The person responsible is reminded, and overdue follow-ups are easy to find." },
    { icon: "ph-scroll", title: "Activity history", body: "Every call, meeting, note and change is on the record, in order. Anyone on the team can pick up where a colleague left off." },
    { icon: "ph-plugs-connected", title: "One system with your books", body: "CRM sits on the same Svasamm One system as the ERP, so a customer is one record." },
  ],
  builtFor: ["Small sales teams", "Distributors and traders", "Service and consulting firms", "Manufacturers selling to businesses"],
  resources: {
    title: "More Svasamm pages",
    intro: "The other Svasamm pages for businesses in any country.",
    grid: "1fr",
    columns: [OTHER_PAGES.columns[0]],
  },
  guide: {
    title: "Choosing CRM software",
    sections: [
      p("What a CRM does", "CRM stands for customer relationship management. A CRM is the shared notebook of your sales team. It holds who you are talking to, which company they work for, what you have offered, what was said last time and what must happen next. Without one, that knowledge lives in individual phones and inboxes, and it leaves when a salesperson does. With one, the team sees the same picture, and the owner can see what is coming without asking for a report."),
      { type: "list", h: "What the Svasamm CRM covers", items: [
        { b: "Leads.", t: "Record each enquiry with its source and owner, and follow it until it becomes a deal or is closed." },
        { b: "Contacts and companies.", t: "People and the companies they belong to, kept together." },
        { b: "Deals and a pipeline.", t: "A deal with its value, its stage and its owner, moved across the stages of your own pipeline." },
        { b: "Follow-ups and reminders.", t: "A dated next step on every lead and deal, with a reminder to the person who owns it." },
        { b: "Activity history.", t: "A timeline of calls, meetings, notes and changes for every lead, contact, company and deal." },
      ] },
      p("Who it is for", "It is for a team of two to fifty people who sell to other businesses and want order without a heavy tool. If your pipeline today is a spreadsheet and a chat group, a simple CRM is the right next step. It does what a small team uses every day and leaves out the rest, so people actually use it. If you need a large marketing suite, this is not the right product, and we will say so."),
      p("How a small team uses it", "Each morning a salesperson opens their list of follow-ups that are due. They call, write a short note, and set the next step with a date. When a lead is serious, they turn it into a deal with a value and move it along the pipeline. At the weekly meeting, the owner looks at the pipeline by stage and sees which deals are stuck, and which have no next step."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For the CRM, this is light: your currency, your pipeline stages, your team and your list of existing contacts, which we help you import. We set up your pipeline with you, in your own words for each stage."),
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is CRM software?", a: "CRM (customer relationship management) software keeps your leads, contacts, companies and deals in one place, with the next step and the full history of each, so your team sells from one shared record." },
    { q: "What does the Svasamm CRM include?", a: "Leads, contacts and companies, deals in a pipeline you define, follow-ups with reminders, and an activity history for each record." },
    { q: "Can I set my own pipeline stages?", a: "Yes. The stages are yours and are set up with you during onboarding." },
    { q: "Can I import my existing contacts?", a: "Yes. We help you bring your contacts and open leads in from a spreadsheet when we set you up." },
    { q: "Does it work in my country and currency?", a: "Yes. It is set up in your currency during onboarding, which takes about three to four weeks for the full Svasamm One system and less for the CRM alone." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and team size, and we reply with a quotation." },
  ],
  cta: { title: "See the CRM with your own pipeline", body: "Tell us how your team sells today. We show you the CRM set up the same way, and send pricing in your currency.", primary: "Book a demo", secondary: "Get pricing in your currency" },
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
  heroImage: "/hero/service-desk.webp",
  featuresTitle: "From a customer's request to a closed ticket",
  features: [
    { icon: "ph-envelope-simple", title: "Tickets by email or portal", body: "A customer writes to your support address or uses the portal, and a ticket is created. Replies stay on the same ticket." },
    { icon: "ph-user-focus", title: "Assignment", body: "Each ticket has one owner, and you can reassign it to a colleague. Nobody has to guess who is dealing with a request." },
    { icon: "ph-timer", title: "SLA timers", body: "Set the time to first reply and the time to resolve. A running timer on every ticket shows what is due and what is late." },
    { icon: "ph-desktop", title: "Customer portal", body: "Customers sign in to raise a ticket, follow its progress and see their earlier requests." },
    { icon: "ph-scroll", title: "Ticket history", body: "Every reply, note, assignment and status change is recorded in order, so anyone can pick up a ticket." },
    { icon: "ph-plugs-connected", title: "One system with the rest", body: "The helpdesk sits on the same Svasamm One system as your other modules, so a customer is one record." },
  ],
  builtFor: ["Small support teams", "Software and IT service firms", "Manufacturers with after-sales support", "Internal IT and facilities desks"],
  resources: {
    title: "More Svasamm pages",
    intro: "The other Svasamm pages for businesses in any country.",
    grid: "1fr",
    columns: [OTHER_PAGES.columns[0]],
  },
  guide: {
    title: "Choosing helpdesk software",
    sections: [
      p("What helpdesk software does", "A help desk ticketing system turns each customer request into a ticket. A ticket has an owner, a status, a due time and a record of everything said. That replaces a shared inbox, where two people answer the same email and a third request is never answered. For a manager, the ticket list answers the questions that matter: what is open, who has it, what is late, and how long we usually take."),
      { type: "list", h: "What the Svasamm helpdesk covers", items: [
        { b: "Tickets by email or portal.", t: "Requests arrive from your support email address or from the customer portal, and become tickets." },
        { b: "Assignment.", t: "One owner for each ticket, and a simple way to hand it to someone else." },
        { b: "SLA timers.", t: "A target for the first reply and for the fix, with a running timer on each ticket." },
        { b: "Customer portal.", t: "Customers raise a ticket, follow it and see their earlier requests." },
        { b: "Ticket history.", t: "Every reply, note and change on one timeline." },
      ] },
      p("What an SLA is, and why the timer matters", "SLA stands for service level agreement. In a help desk it is a promise about time: for example, a first reply within four working hours and a fix within two working days. A promise only means something if someone can see whether it is being kept. The timer on each ticket does that. The agent sees how long is left. The manager sees the tickets that are about to miss their time, while there is still time to act."),
      p("Who it is for", "It suits a support team of two to fifty people: a software or IT services firm, a manufacturer with an after-sales team, a facilities or internal IT desk. It does the core of a help desk well, and leaves out what a small team rarely uses."),
      p("How onboarding works for your country", ONBOARDING_NOTE + " For the helpdesk, we set up your support email address, your ticket categories, your SLA targets with your working hours and holidays, and your customer portal. We import your existing customer list."),
      p("What it costs", PRICING),
    ],
  },
  faqs: [
    { q: "What is helpdesk software?", a: "Helpdesk software turns each customer request into a ticket with an owner, a status and a due time, so requests are answered in order and nothing is lost in a shared inbox." },
    { q: "What does the Svasamm helpdesk include?", a: "Tickets by email or portal, assignment, SLA timers, a customer portal and the full history of each ticket." },
    { q: "How do SLA timers work?", a: "You set a time for the first reply and a time to resolve. Each ticket shows a running timer, so agents and managers see what is due and what is late." },
    { q: "Can customers see their tickets?", a: "Yes. Customers sign in to the portal to raise a ticket, follow its progress and see their earlier requests." },
    { q: "Can it use our support email address?", a: "Yes. Requests that arrive at your support address become tickets, and replies stay on the same ticket." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and team size, and we reply with a quotation." },
  ],
  cta: { title: "See the helpdesk with your own SLA", body: "Tell us how your team handles requests today. We show you the helpdesk set up the same way, and send pricing in your currency.", primary: "Book a demo", secondary: "Get pricing in your currency" },
});

export const GLOBAL_PRODUCT_BY_SLUG: Record<GlobalSlug, Product> = {
  "erp-software": ERP,
  "hrms-software": HRMS,
  "crm-software": CRM,
  "helpdesk-software": HELPDESK,
};
