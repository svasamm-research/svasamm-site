import type { Block, Faq, Feature } from "./types";

// The CRM and after-sales pages, India and worldwide (Mithun, 31 Dec 2026, svasamm#167). The addresses stay as they were.
// CRM: only what svasamm-platform modules/sales does (read at v0.18.0): leads with an owner, contacts on a lead, the call log, dated
// follow-ups, a FIXED stage road (New to Won, Lost or Junk), the daily report, quotations with versions, Excel import, two roles.
// ⛔ Not in it: own stage names, a separate company record, e-mail or phone links, field visits (those are Millingo's selling side).
// ⛔ After-sales service is NOT in the app: it is set up for each client on stock, invoices and people. Every page says so.
type Page = {
  title: string; description: string; name: string; badge: string; tagline: string; blurb: string; featuresTitle: string; features: Feature[]; builtFor: string[];
  guide: { title: string; sections: Block[] }; faqs: Faq[]; cta: { title: string; body: string };
};
const f = (icon: string, title: string, body: string): Feature => ({ icon, title, body });
const p = (h: string, text: string): Block => ({ type: "p", h, text });
const list = (h: string, items: [string, string][]): Block => ({ type: "list", h, items: items.map(([b, t]) => ({ b, t })) });

const ROAD: Block = { type: "table", h: "The road from an enquiry to an order", cols: ["Stage", "What it means"], rows: [
  ["New", "On the list, not called yet"], ["Reached", "Somebody answered"], ["Pitched", "They have heard what you sell"], ["Interested", "They want to know more"],
  ["Demo scheduled, demo done", "A visit or a demonstration has a date, and then has happened"], ["Proposal", "A quotation is with them"], ["Won, lost or junk", "It ended, and why"],
] };
const CRM_FEATURES = (paper: string): Feature[] => [
  f("ph-funnel", "Every lead has an owner", "A caller sees their own leads. The sales head sees them all, and can hand a lead to somebody else."),
  f("ph-phone", "The call log", "Each call with its result, a note and the next date. The next person reads what was said last time."),
  f("ph-clock", "Due today, and overdue", "The day opens on two lists: who to call today, and who should have been called already."),
  f("ph-user-circle", "People at the customer", "The owner, the buyer and the accountant, each with a number, on the same lead."),
  f("ph-receipt", "Quotations", paper),
  f("ph-chart-bar", "The daily report", "Calls, positive answers, follow-ups, demos and orders won, for each person, without asking anybody."),
];
const FROM_EXCEL = p("Start from the sheet you have", "Your present list comes in from Excel. Each row is checked, and a phone number you already hold is not added a second time. You see what will be added before it is.");
const SMALL = p("What it leaves out, on purpose", "The stages are the same for everyone, so a number means the same thing in every report. There is no mass e-mail, no call recording and no score that claims to know who will buy. It is for a team that sells by phone and visit, and wants to know who must be called today.");

const LADDER: Block = { type: "table", h: "One complaint, from the call to the close", cols: ["Step", "What is recorded", "What it saves"], rows: [
  ["The call", "Customer, machine, serial number, what is wrong", "Asking for the invoice"], ["Warranty", "Date supplied and what is covered", "An argument on site"],
  ["The visit", "Engineer, date, what was found", "A second visit for the same reason"], ["Spare parts", "Issued from stock to this complaint", "Parts that vanish from the van"],
  ["Close", "Customer's word, photo, charge if any", "A bill that is forgotten"], ["Later", "Every fault of that model, together", "Making the same mistake for years"],
] };
const SERVICE_FEATURES: Feature[] = [
  f("ph-factory", "A record for each machine", "Serial number, customer, place, date supplied and the end of its warranty."),
  f("ph-headset", "One list of complaints", "By phone, WhatsApp or e-mail, all on one list with a date and an owner."),
  f("ph-shield-check", "Warranty, yes or no", "Known while the customer is still on the phone, from the date on the invoice."),
  f("ph-calendar-check", "Visits", "Which engineer goes where, on which day, and what was found."),
  f("ph-wrench", "Spare parts", "Issued to the complaint from your own stock, free or charged."),
  f("ph-chart-bar", "Faults by model", "Which machine comes back, for what, and what it cost you."),
];
const BUILT = "It is not a ready screen you switch on. We set it up for each client, on the parts of Svasamm One that already run: customers, invoices, stock and people. You see it working with your own machines before you decide.";
const HOW = list("How we set it up", [["Two weeks of your complaints.", "We read what really arrives, not what the manual says."], ["Your machine list.", "Brought in from invoices or a spreadsheet, with serial numbers and dates."], ["Your warranty rules.", "By model, by part, with the exceptions you make."], ["One region first.", "One group of engineers for a month, then the others."]]);
const DAY = p("Why the service book fails", "In most machine makers the complaint reaches whoever the customer knows. The engineer writes it in a diary and takes a bearing from the store. It is under warranty, or it was, nobody is sure, so nobody bills it. Each case is small. At the end of the year the free parts and the second visits are a figure no one has added up.");
const PARTS = p("The money is in two places", "The first is parts given free after the warranty ended. The second is the visit made twice because the engineer did not have the part. Both need the same thing: the machine's record in front of the person who answers the phone.");

export const CRM_IN: Page = {
  title: "CRM Software in India for Teams That Sell by Phone | Svasamm",
  description: "CRM software for small Indian sales teams: leads with an owner, a call log, follow-ups due today, quotations with GST and a daily report. Starts from your Excel.",
  name: "CRM Platform", badge: "Platform · CRM", tagline: "CRM software in India for teams that sell by phone and visit",
  blurb: "Who must be called today, what was said last time and which quotation is waiting. For a sales team that lives in Excel and WhatsApp now.",
  featuresTitle: "From the first call to the order", features: CRM_FEATURES("Made from the lead, with GST and discount on each line, a last date and a PDF. A changed price is a new version, and the old one stays."),
  builtFor: ["Machine makers and dealers", "Manufacturers who sell to businesses", "Distributors", "Service firms"],
  guide: { title: "Choosing a CRM for a small sales team in India", sections: [
    p("The follow-up nobody made", "A buyer in Ludhiana asked for a price in June and said to call after Diwali. The salesperson wrote it in a diary, and left in September. That order went to someone else, and you never knew it existed. A CRM is worth its price if it does one thing: on the day after Diwali, that name is on somebody's list."),
    ROAD, FROM_EXCEL,
    p("Quotations with GST", "A quotation is made on the lead: items, rate, discount and GST for each line, terms and the last date. It goes out as a PDF. When the customer bargains, you make a new version, so you can always see what you offered first. When they accept, the lead can move to won in the same step."),
    p("The owner's five minutes", "Each evening the daily report shows, for each caller, how many calls were made, how many were positive, which demos were fixed and what was won. It is counted from the calls, so there is no form to fill and nothing to exaggerate."),
    SMALL,
    p("Salespeople on the road", "If your people visit shops and dealers and take orders there, that is a different job. In rice and other mills it is part of [Millingo](/pages/millingo.html), where the order meets the stock and the customer's dues."),
    list("What to ask in any CRM demo", [["Log one call.", "How many taps, from the ring to the next date?"], ["Leave for a week.", "What does the list look like when you come back?"], ["Remove a salesperson.", "Where do their leads go?"], ["Bring your own Excel.", "Your worst sheet, not a clean one."]]),
  ] },
  faqs: [
    { q: "What is CRM software?", a: "Software that keeps your enquiries, the people behind them, each call and the next step in one place, so a sale does not depend on one person's memory." },
    { q: "What does the Svasamm CRM include?", a: "Leads with an owner, the people at each customer, a call log, follow-ups due today and overdue, fixed stages from new to won, quotations and a daily report." },
    { q: "Can we bring in our Excel sheet?", a: "Yes. Each row is checked, and a phone number you already hold is not added twice. You see the result before anything is added." },
    { q: "Can we change the stages?", a: "No. They are the same for every client, so the reports can be trusted. If your sale really has other steps, show us and we will say whether this CRM suits you." },
    { q: "Can a salesperson see everybody's leads?", a: "No. A caller sees their own. The sales head sees all of them." },
    { q: "Is there a GST quotation?", a: "Yes, with GST and discount on each line, a last date, versions and a PDF." },
    { q: "Is it a CRM for small business in India?", a: "Yes. It is for a team of two to fifty people who sell to other businesses by phone and visit: machine makers, manufacturers, distributors and service firms. It does what they use every day and leaves out the rest." },
    { q: "How much does it cost?", a: "Pricing is on request. Tell us how many people sell, and we send a quotation." },
  ],
  cta: { title: "Bring your lead sheet", body: "The Excel you use now, as it is. We show you your own leads, with today's calls on top." },
};

export const CRM_WORLD: Page = {
  title: "CRM Software for Small Business: Calls and Quotes | Svasamm",
  description: "A simple CRM for small business: every lead has an owner, each call a next date, and each quotation its versions. Starts from your spreadsheet.",
  name: "CRM software", badge: "CRM · for any country", tagline: "CRM software for a small business that sells to businesses",
  blurb: "A short list each morning: who to call today, and who should have been called already. Behind it, every call, contact and quotation.",
  featuresTitle: "From the first call to the order", features: CRM_FEATURES("Made from the lead, with a discount on each line, terms, a last date and a PDF. A changed price is a new version, and the old one stays."),
  builtFor: ["Manufacturers who sell to businesses", "Machine makers and dealers", "Distributors and traders", "Service and consulting firms"],
  guide: { title: "Choosing a CRM when you are a small team", sections: [
    p("Most small teams do not need a large CRM", "They need three things to stop happening: a lead that nobody owns, a promise to call back that nobody keeps, and a price that nobody can find. A tool that does those three every day beats one with two hundred features that is opened on Fridays."),
    ROAD,
    p("One day with it", "At nine the list shows eleven calls due and three overdue. Each call ends with a result, a line of notes and the next date. A customer asks for a price, and a quotation goes out before lunch. At six the owner reads one page: calls made, demos fixed, orders won. Nobody wrote a report."),
    FROM_EXCEL, SMALL,
    p("In your country", "Currency, the tax on a quotation and your working week are set up with you. Tell us your country, and we show you the quotation as your customer would see it."),
    list("What to ask in any CRM demo", [["Log one call.", "Count the clicks."], ["Look for what is overdue.", "It should take one."], ["Change a price you have already sent.", "Is the first offer still there?"], ["Take your data out.", "All of it, as a spreadsheet."]]),
    p("What it costs", "Pricing in your currency on request. It follows the number of people who sell."),
  ] },
  faqs: [
    { q: "What is CRM software?", a: "Software that keeps your leads, the people behind them, every call and the next step in one place." },
    { q: "What does the Svasamm CRM include?", a: "Leads with an owner, contacts on each lead, a call log, follow-ups due and overdue, fixed stages, quotations with versions and a daily report." },
    { q: "Can I set my own pipeline stages?", a: "No. The stages are fixed, from new to won or lost, so every report means the same thing. Show us your steps, and we will say honestly whether they fit." },
    { q: "Can I import my existing contacts?", a: "Yes, from a spreadsheet. Numbers you already hold are not added twice." },
    { q: "Does it send marketing e-mail?", a: "No. It is for calls, visits and quotations." },
    { q: "Does it work in my country and currency?", a: "Currency and the tax on your quotations are set up with you. We have pages for [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk)." },
    { q: "Do you serve businesses in India?", a: "Yes. Read the [India CRM page](/pages/crm.html)." },
    { q: "How much does it cost?", a: "Pricing in your currency on request. Send us your country and team size, and we reply with a quotation." },
  ],
  cta: { title: "See it with your own leads", body: "Send us a sample of your present list. We show you tomorrow morning's calls." },
};

export const SERVICE_IN: Page = {
  title: "After-Sales Service Software for Machine Makers | Svasamm",
  description: "After-sales service software for Indian machine makers: complaints, warranty, engineer visits and spare parts on one record. Set up for each client.",
  name: "After-sales service", badge: "Service · for machine makers", tagline: "After-sales service software for machine makers in India",
  blurb: "A customer calls: the machine has stopped. Is it under warranty, who goes, and with which part? We set up the record that answers all three.",
  featuresTitle: "What we set up for you", features: SERVICE_FEATURES,
  builtFor: ["Rice, flour and food machinery makers", "Pump, motor and compressor makers", "Weighbridge and packing machine makers", "Dealers who service what they sell"],
  guide: { title: "After-sales service on one record", sections: [
    DAY, LADDER, PARTS,
    p("What is ready, and what we build", BUILT),
    p("Warranty from the invoice", "The warranty starts on a date, and that date is on your invoice. Joined to the serial number, it settles most calls in a minute: covered until 14 March, bearings excluded. Where the machine went through a dealer, the dealer's sale date can be the start, if that is your rule."),
    HOW,
    p("Who it suits", "Makers and dealers with roughly a hundred machines or more in the field and a few engineers. If you have five customers and one engineer, a phone and a good memory still win."),
  ] },
  faqs: [
    { q: "What is after-sales service software?", a: "Software that keeps each machine you sold, its warranty, each complaint, each visit and the parts used, so the customer is helped quickly and the cost is known." },
    { q: "Is it ready to use today?", a: "It is set up for each client. Customers, invoices, stock and people already run in Svasamm One, and the service record is built on them with your rules." },
    { q: "Can a customer complain by WhatsApp?", a: "Yes, to the number you use now. Your team enters it on the list. Linking the WhatsApp number itself is planned with you." },
    { q: "Can our engineers use a phone?", a: "What an engineer sees on the phone is agreed with you at the start: usually today's visits, the machine's history and the parts used." },
    { q: "Does it cover yearly maintenance contracts?", a: "It can. The contract, its visits and its renewal date are kept with the machine, if you sell them." },
    { q: "Is it a helpdesk for IT teams?", a: "No. It is for makers and dealers of machines. For an IT helpdesk, a tool made for that will serve you better." },
    { q: "How much does it cost?", a: "Pricing is on request, after we have seen how your service works today." },
  ],
  cta: { title: "Tell us about your last ten complaints", body: "The machine, the fault and how long it took. We show you the same ten on one screen." },
};

export const SERVICE_WORLD: Page = {
  title: "After-Sales Service Software for Equipment Makers | Svasamm",
  description: "After-sales service software for equipment makers and dealers: machine records, warranty, complaints, visits and spare parts, set up for each client.",
  name: "After-sales service software", badge: "Service · for any country", tagline: "After-sales service software for equipment makers",
  blurb: "Your machines are in twelve cities and the history is in three engineers' heads. We set up one record for each machine you have sold.",
  featuresTitle: "What we set up for you", features: SERVICE_FEATURES,
  builtFor: ["Industrial machinery makers", "Food and packing equipment", "Pumps, motors and compressors", "Importers and dealers who service"],
  guide: { title: "Service that remembers the machine", sections: [
    p("The second sale is made by service", "A buyer who waited nine days for a part does not ask for your next model. A buyer whose engineer arrived with the right part does. Yet in many firms the sales order is on a system, and the service is in messages. The machine that earned the money has no record of its own."),
    LADDER, PARTS,
    p("What is ready, and what we build", BUILT),
    p("Machines sold abroad", "When a machine is in another country, the first question is whether a visit can be avoided. The machine's history, photos and the list of parts already sent help you answer by phone. If a dealer abroad does the visits, the dealer can have its own list."),
    HOW,
    p("Reading the machine itself", "Some makers want the machine to report its own hours or faults. That is a separate project, and it only reads. See [machine monitoring](/machine-monitoring)."),
    p("What it costs", "Pricing in your currency on request, after we have seen how your service works today."),
  ] },
  faqs: [
    { q: "What is after-sales service software?", a: "Software that keeps each machine you sold, its warranty, each complaint, each visit and the parts used." },
    { q: "Is it ready to use today?", a: "It is set up for each client, on the customers, invoices, stock and people that already run in Svasamm One." },
    { q: "Can we charge for parts after the warranty ends?", a: "Yes. A part issued to a complaint is free or charged, and a charged one goes to an invoice." },
    { q: "Can our dealers use it?", a: "A dealer can be given its own machines and complaints to see. We agree that with you before we build it." },
    { q: "Is it a helpdesk with tickets and timers?", a: "No. It is for people who repair machines. If you need an IT helpdesk, a tool made for that will serve you better." },
    { q: "Do you serve businesses in India?", a: "Yes. Read the [India page](/pages/service-desk.html)." },
    { q: "How much does it cost?", a: "Pricing in your currency on request, after we have seen how your service works today." },
  ],
  cta: { title: "Tell us about your last ten service calls", body: "The machine, the fault and how long it took. We show you the same ten on one record." },
};
