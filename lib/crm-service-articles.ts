// The three CRM guides and the four after-sales guides (Mithun, 31 Dec 2026, svasamm#167: "Correct all seven").
// They REPLACE the generated guides at the same addresses (lib/article-registry.ts), which described custom stages, deals with a value,
// tickets, SLA timers and a customer portal: none of it is in the app. Addresses stay, so an old link still opens the right subject.
// ⛔ What is true is in the header of lib/crm-service.ts. The CRM: fixed stages, calls, dates, quotations. After-sales service is
// set up for each client and every guide says so. No tax advice here: a rate or a rule needs its official source first.
import type { Article, Block, Faq } from "./types";

type Spec = {
  slug: string; crm: boolean; eyebrow: string; title: string; metaTitle: string; meta: string; intro: string;
  sections: Block[]; faqs: Faq[]; related: { title: string; href: string }[]; cta: { title: string; body: string };
};
const DAY = "2026-12-31";
const p = (h: string, text: string): Block => ({ type: "p", h, text });
const list = (h: string, items: [string, string][]): Block => ({ type: "list", h, items: items.map(([b, t]) => ({ b, t })) });
const table = (h: string, cols: string[], rows: string[][]): Block => ({ type: "table", h, cols, rows });
const page = (slug: string) => `/pages/${slug}.html`;

function build(s: Spec): Article {
  const url = `https://svasamm.com${page(s.slug)}`, home = s.crm ? "crm" : "service-desk", name = s.crm ? "CRM Platform" : "After-sales service";
  return {
    slug: s.slug, type: "guide", parentProduct: home, eyebrow: s.eyebrow, title: s.title, intro: s.intro, sections: s.sections, faqs: s.faqs, changed: DAY,
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · 31 December 2026",
    related: [...s.related, { title: s.crm ? "CRM software for small sales teams" : "After-sales service for machine makers", href: page(home) }],
    cta: { ...s.cta, productHref: page(home), productLabel: s.crm ? "See the CRM" : "See after-sales service" },
    seo: { metaTitle: `${s.metaTitle} | Svasamm`, metaDescription: s.meta, canonical: url, ogType: "article", ogTitle: s.title, ogDescription: s.meta },
    jsonLd: [
      { "@context": "https://schema.org", "@type": "Article", headline: s.title, description: s.meta, mainEntityOfPage: url, datePublished: "2026-07-16", dateModified: DAY,
        author: { "@type": "Person", name: "Mithun K. Singh", jobTitle: "Co-Founder", worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" } }, publisher: { "@type": "Organization", name: "Svasamm Research Pvt Ltd", url: "https://svasamm.com" } },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", "https://svasamm.com/"], [name, `https://svasamm.com${page(home)}`], [s.title, url]].map(([n, item], i) => ({ "@type": "ListItem", position: i + 1, name: n, item })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
}

const PIPELINE = { title: "Building a sales pipeline that closes", href: page("sales-pipeline-guide") };
const B2B = { title: "CRM for B2B sales teams", href: page("crm-for-b2b-sales") }, SERVICES = { title: "CRM for services firms", href: page("crm-for-services-firms") };
const PROCESS = { title: "The after-sales service process", href: page("itsm-fundamentals-guide") }, CALL = { title: "Handling a customer's complaint", href: page("service-desk-for-customer-support") };
const SPARES = { title: "Spare parts for service", href: page("service-desk-for-internal-it") }, AMC = { title: "Yearly maintenance contracts", href: page("service-desk-for-msps") };
const SETUP: Block = { type: "note", text: "In Svasamm One, after-sales service is set up for each client. It is not a ready screen you switch on. Customers, invoices, stock and people already run in the software, and the service record is built on them with your rules." };

const SPECS: Spec[] = [
  {
    slug: "crm-for-b2b-sales", crm: true, eyebrow: "CRM Guide · B2B sales", title: "CRM for B2B Sales Teams",
    metaTitle: "CRM for B2B Sales Teams: Long Deals, Many People", meta: "What a CRM must hold when a sale takes six months and four people decide it: who is who, what was said, the next date, and every version of the price.",
    intro: "A sale to a factory takes months, and several people say yes before one of them signs. A CRM for B2B sales has one job: nobody at the customer is forgotten, and no promised call is missed.",
    sections: [
      p("A six-month sale, step by step", "An equipment maker's salesperson meets a plant head at a trade fair in January. The plant head likes the machine. The purchase head asks for a price in February. The finance head asks for longer credit in April. In June the plant head moves to another company, and the new one has never heard of you. The sale lives or dies on what was written down before June."),
      table("Who decides, and what each one asks", ["Person", "What they care about", "What to write down"], [
        ["Plant head", "Will it run, and who repairs it?", "The present machine, its problem, the output needed"], ["Purchase head", "Is the price right, and who else quoted?", "Rates offered, discount given, last date"],
        ["Finance head", "When do we pay?", "Credit days, advance, bank papers"], ["Owner", "Can I trust these people?", "Who introduced you, which plant they can visit"],
      ]),
      p("One lead, all its people", "In the Svasamm CRM the customer is one lead with one owner. The plant head, the purchase head and the accountant are contacts on it, each with a phone number. Every call has a result, a note and the next date. When a salesperson leaves, the sales head hands the lead to somebody else, and the new person reads the whole story first."),
      p("The price that changed three times", "In a long sale the price moves. The first quotation had freight, the second did not, the third had a new motor. If each one is a file on somebody's laptop, the argument in June is about which one is real. A quotation made on the lead keeps its versions, so you can always see what was offered first and what changed."),
      list("Rules that keep a long sale alive", [["Never end a call without a date.", "\"I will call you\" is not a date. The 14th is."], ["Know two people, not one.", "People change jobs more often than factories change machines."], ["Ask what happens if they do nothing.", "If the answer is \"not much\", it is not yet a sale."], ["Write down why you lost.", "Price, timing, a competitor, or no decision. After twenty lost sales the reason is plain."]]),
      p("What our CRM does not do", "The stages are fixed, from new to won, lost or junk. You cannot rename them. It does not put a chance of winning on a lead, and it does not send mass e-mail. If your sale needs those, a larger tool will suit you better, and we will say so."),
    ],
    faqs: [
      { q: "Can one customer have several contacts?", a: "Yes. Each person is a contact on the same lead, with a name and a number, so the plant head and the purchase head are in one place." },
      { q: "Can we set our own deal stages?", a: "No. The stages are the same for everyone, so a number means the same thing in every report." },
      { q: "What happens when a salesperson leaves?", a: "The sales head gives the lead to another person. The calls, notes, contacts and quotations stay with it." },
      { q: "Can it hold more than one price for the same customer?", a: "Yes. A changed quotation is a new version, and the earlier one stays." },
    ],
    related: [PIPELINE, SERVICES], cta: { title: "Bring one long sale", body: "Tell us about a sale that took too long. We show you what the record would have looked like in month four." },
  },
  {
    slug: "crm-for-services-firms", crm: true, eyebrow: "CRM Guide · Services", title: "CRM for Services Firms",
    metaTitle: "CRM for Services Firms: Enquiry to Proposal", meta: "How a consulting, engineering or contract services firm keeps enquiries, proposals and follow-ups in one place, and what a small CRM should leave out.",
    intro: "A services firm sells a promise. The proposal goes out, the client goes quiet, and the partner is busy with last month's work. A CRM keeps the silence from becoming a lost client.",
    sections: [
      p("The proposal nobody followed up", "An enquiry comes on Tuesday, sent by an old client. The partner meets them on Thursday and sends a proposal on Saturday. Then a deadline takes the next two weeks. By the time the partner calls, the client has signed with a firm that called on Monday. The work was not lost on price. It was lost on a phone call."),
      table("What to record, from the first call to the signed letter", ["Moment", "Write down", "Next date"], [
        ["Enquiry", "Who sent them, and what they asked in their own words", "The first meeting"], ["Meeting", "The problem, who decides, when it must be solved", "The day the proposal goes"],
        ["Proposal", "The fee, the scope and what is left out", "Two days after it is sent"], ["Silence", "Whom you called and what they said", "Next week, never \"later\""], ["Yes or no", "The reason, in one line", "If no, a call in six months"],
      ]),
      p("Proposals with versions", "Clients of services firms cut the scope, not only the price. In the Svasamm CRM a quotation is made on the lead with its lines, discount and terms, and goes out as a PDF. When the client removes a part, you make a new version. Six months later, when they ask why that part was not done, the answer is on the record."),
      p("Where good clients come from", "Most small firms believe their work comes from their website, or from one friend. Ask every new client who sent them, and write it in the first note. After fifty leads you will know whom to thank, and where to stop spending."),
      list("Four habits for a firm of five to fifty", [["One owner for each enquiry.", "Two partners on one enquiry means each waits for the other."], ["The next date is set before you leave the room.", "Not in the taxi."], ["Ten minutes every Monday.", "Look only at what is overdue."], ["Say no early.", "Work you should not take costs more than work you lose."]]),
      p("After the client says yes", "The CRM ends at won. The work itself, its hours and its billing are a different job: see [projects and timesheets](/project-management-software). For chartered accountants and compliance firms there is [T4Suite](https://t4suite.com), made for that work."),
    ],
    faqs: [
      { q: "Is a CRM worth it for a firm of ten people?", a: "Yes, if more than one person talks to new clients. If one partner takes every call and remembers it, a diary is enough." },
      { q: "Can it record who sent a client?", a: "Yes. Write it in the first note on the lead, so it stays with the client's history." },
      { q: "Can we send a proposal from it?", a: "You can make a quotation with lines, discount, terms and a last date, and send it as a PDF. A long written proposal is still a document of your own." },
      { q: "Does it track the project after we win?", a: "No. The CRM ends when the lead is won. Projects, hours and billing are separate." },
    ],
    related: [PIPELINE, B2B], cta: { title: "Bring your last ten proposals", body: "We put them on the list with you and show which ones are waiting for a call today." },
  },
  {
    slug: "crm-for-distribution", crm: true, eyebrow: "CRM Guide · Distribution", title: "CRM for Distribution Businesses",
    metaTitle: "CRM for Distribution: New Dealers and Follow-ups", meta: "What a CRM does for a distributor, and what it does not: finding new dealers and contractors by phone, against taking repeat orders on the road.",
    intro: "A distributor does two kinds of selling. One is finding a new dealer or contractor. The other is taking the next order from a shop that already buys. They need two different tools, and most bad CRM purchases come from mixing them up.",
    sections: [
      table("Two jobs that look alike", ["", "Finding new accounts", "Selling to the shops you have"], [
        ["Who does it", "A caller or a sales head", "A salesperson on the road"], ["Asks each morning", "Who must be called today?", "Which shops do I visit today?"],
        ["Needs to know", "What was said last time", "What the shop owes, and what is in stock"], ["Ends with", "A first order", "An order every week"], ["The right tool", "A CRM", "Order taking joined to stock and dues"],
      ]),
      p("The first job: new dealers and contractors", "You have a list of two hundred electrical shops in three districts. Somebody must call them, note who is interested, send a rate list and call again. That is what the Svasamm CRM does. The list comes in from Excel, a number you already hold is not added twice, and each morning shows who is due and who is overdue."),
      p("The second job: orders from the road", "A salesperson standing in a shop needs to know two things before writing the order: is it in stock, and has this shop paid for the last one? No CRM can answer that by itself, because the answer is in the stock and the accounts. In rice and other mills it is part of [Millingo](/pages/millingo.html). For other distributors, see [distribution software](/distribution-management-software)."),
      p("From a lead to a customer who pays", "Decide the credit limit before the first order, not after the first late payment. Ask for the GST number, the address for delivery and the name of the person who signs for goods. Write them on the lead. Whoever opens the account then has everything, and does not call the shop again."),
      list("What to ask any seller of CRM for distributors", [["Show me a shop's dues beside its order.", "If they cannot, it is a CRM only. That may be fine, but know it."], ["Add the same phone number twice.", "Does it stop you?"], ["Log a call in front of me.", "Count the seconds."], ["Give one salesperson's shops to another.", "Does the history go too?"]]),
      p("How many calls make one dealer?", "Count your own. Suppose a caller makes forty calls a day, ten people talk, two ask for rates, and one in four of those places an order within a month. That is one new dealer every two days. If the figure falls, look first at the overdue list: most orders are lost in the second call, not the first."),
    ],
    faqs: [
      { q: "Can salespeople log shop visits in the CRM?", a: "They can write a note on a lead. Planned visits, dues and orders on the phone are not in the CRM. For rice and other mills they are part of Millingo." },
      { q: "Can it show what a customer owes?", a: "No. Dues are in the accounts. The CRM holds the enquiry, the calls and the quotation." },
      { q: "Can we load our list of shops from Excel?", a: "Yes. Each row is checked, and a number you already hold is not added a second time." },
      { q: "Can a manager see every caller's follow-ups?", a: "Yes. A caller sees their own leads, and the sales head sees all of them and the daily report." },
    ],
    related: [PIPELINE, B2B], cta: { title: "Tell us which of the two jobs hurts", body: "New accounts or repeat orders. We show you the right part, and leave out the other." },
  },
  {
    slug: "itsm-fundamentals-guide", crm: false, eyebrow: "Service Guide · The process", title: "The After-Sales Service Process, From Complaint to Close",
    metaTitle: "After-Sales Service Process for Machine Makers", meta: "The after-sales service process for a machine maker in seven steps: what to ask on the first call, who decides on warranty, and which figures to watch.",
    intro: "A machine you sold has stopped. Between that call and the machine running again there are seven steps. Most firms do all seven, and write down two.",
    sections: [
      table("The seven steps", ["Step", "The question", "Who answers it"], [
        ["1. The call", "Which machine, and what does it do or not do?", "Whoever picks up the phone"], ["2. Warranty", "Is it covered today, and is this part covered?", "The record, not a person's memory"],
        ["3. Try by phone", "Can the customer's own operator fix it with help?", "A senior engineer"], ["4. Parts", "Which part will be needed, and is it here?", "The store"],
        ["5. The visit", "Who is nearest and knows this model?", "The service head"], ["6. The repair", "What was found, and what was changed?", "The engineer, before leaving"], ["7. The close", "Is the customer satisfied, and is there a bill?", "The office, the same day"],
      ]),
      p("Where the days go", "Take one complaint that lasted nine days. The repair took three hours. The other days went like this: one day because the call reached a salesperson on leave, two days finding the invoice, one visit without the right bearing, four days waiting for it, and one day because nobody told the customer. Not one of those days needed a better engineer."),
      p("Ask for the serial number first", "The serial number answers the next four questions: which model, which customer, when it was supplied and what has been repaired before. A photo of the machine's plate is the easiest way to get it. Put a sticker with your service number beside the plate when the machine leaves your factory."),
      p("One complaint, one number, one owner", "Give each complaint a number and tell the customer. Give it one owner in your office. The engineer changes, the part changes, but one person answers when the customer asks what is happening. If a machine fails twice for the same reason, it is a new complaint that points to the old one, so the repeat is seen."),
      list("Five figures to look at every month", [["Days from call to running.", "The customer feels only this one."], ["Repaired on the first visit.", "Repairs done in one visit ÷ all repairs × 100."], ["Free parts given.", "Their cost, by model. This is a design figure as much as a service figure."], ["Complaints for each hundred machines.", "Compare models, not months."], ["Complaints older than a week.", "Read each one aloud. It takes five minutes."]]),
      p("Start with a sheet, and know when it fails", "For thirty complaints a month a shared spreadsheet is enough: date, serial number, fault, owner, next step, closed on. It fails when two people edit it at once, when parts are not in it, and when nobody can say what a model cost you last year. That is the time for a system."),
      SETUP,
    ],
    faqs: [
      { q: "What are the steps of after-sales service?", a: "The call, the warranty check, a try by phone, the parts, the visit, the repair and the close. Each needs one line written down." },
      { q: "What should we ask on the first call?", a: "The serial number, what the machine does or does not do, since when, and whether production has stopped. Ask for a photo of the plate and of the fault." },
      { q: "How is the first-visit repair rate worked out?", a: "Repairs finished in one visit, divided by all repairs, times one hundred. If 34 of 50 were finished in one visit, it is 68%." },
      { q: "Is this guide about IT helpdesks?", a: "No. It is for makers and dealers of machines. Our software is for them too." },
    ],
    related: [CALL, SPARES], cta: { title: "Walk one complaint with us", body: "Pick one that took too long. We go through its seven steps and show where the days went." },
  },
  {
    slug: "service-desk-for-customer-support", crm: false, eyebrow: "Service Guide · The first call", title: "Handling a Machine Customer's Complaint: The First Ten Minutes",
    metaTitle: "How to Handle a Machine Complaint: The First Call", meta: "What to ask when a customer calls about a stopped machine, how to rank complaints by what has stopped, and what to promise. With a call sheet to copy.",
    intro: "The customer is standing beside a stopped machine, and their workers are waiting. What you ask in the next ten minutes decides whether the engineer goes once or twice.",
    sections: [
      table("A call sheet you can copy", ["Ask", "Why"], [
        ["The serial number, or a photo of the plate", "Model, date supplied and past repairs follow from it"], ["What does it do, and what should it do?", "\"Not working\" is not a fault. \"Trips after ten minutes\" is"],
        ["Since when, and what changed before that?", "A new operator, new material, a power cut"], ["Has production stopped?", "It decides who goes first"], ["A short video with sound", "An engineer often knows from the noise"], ["Who will be there, and on what number?", "The caller is often not the person at the machine"],
      ]),
      p("Rank by what has stopped, not by who shouts", "Three calls come before lunch. A packing line has stopped and forty people are idle. A second machine runs at half its speed. A third customer, your largest, wants a setting explained. The order is one, two, three. Write the rule down, so that the person at the phone does not have to be brave."),
      table("Four levels are enough", ["Level", "When", "What you do"], [
        ["Stopped", "No production at all", "A senior engineer calls back at once"], ["Slowed", "Running, but below normal", "A call the same day, a visit if needed"], ["Waiting", "A fault that does not hurt output yet", "Joined to the next visit nearby"], ["Question", "How to do something", "Answered by phone or a short video"],
      ]),
      p("Promise the next call, not the repair", "\"It will be running by tomorrow\" is a promise you do not control. \"I will call you by four, with the engineer's name\" is one you do. A customer who is told the truth at four forgives a repair on Thursday. A customer who hears nothing does not."),
      p("Solve by phone when it is safe", "Many calls end without a visit: a sensor to clean, a belt to tighten, a setting to put back. Keep a short list of the ten commonest faults for each model, with photos. Never guide a customer by phone through work inside a live electrical panel or with a guard removed. Send a person."),
      p("Tell the customer how it ended", "Close each complaint with one message: what was found, what was changed, what it cost and what to watch. It takes a minute, and it is the message they forward to their owner."),
      SETUP,
    ],
    faqs: [
      { q: "Which complaint should be handled first?", a: "The one where production has stopped, whoever the customer is. Then machines that run below normal, then faults that can wait, then questions." },
      { q: "Can customers send complaints on WhatsApp?", a: "Yes, to the number you use now. Your team puts it on the list with a serial number and an owner. Linking the number itself is planned with you." },
      { q: "What should we tell a customer while they wait?", a: "When you will call next, and who. Then call at that time, even if there is no news." },
      { q: "Is there a portal where customers follow their complaint?", a: "Not as a ready feature. Most machine customers want a call. If yours need a page, we plan it with you." },
    ],
    related: [PROCESS, SPARES], cta: { title: "Show us your last five calls", body: "We put them on one list with you, in the order they should have been answered." },
  },
  {
    slug: "service-desk-for-internal-it", crm: false, eyebrow: "Service Guide · Spare parts", title: "Spare Parts for Service: What to Stock, What to Charge, What Goes Missing",
    metaTitle: "Spare Parts Management for Machine Service Teams", meta: "Which spare parts a machine maker should keep for service, how to count the parts in the engineer's van, and a worked example of what free parts cost.",
    intro: "A visit without the right part is a visit made twice. A part given free after the warranty ended is money given away. Both are found in the same place: the store's record.",
    sections: [
      p("The van is a store", "An engineer leaves on Monday with twelve bearings, four belts and two sensors. On Saturday five bearings come back. Were seven used, or five? If the van is not counted as a store of its own, nobody knows, and nobody is accused, and the same thing happens next week. Move the parts to the van as you would to another warehouse, and issue each one from there to a complaint."),
      table("Which parts to keep, and where", ["Kind of part", "Example", "Keep it"], [
        ["Wears out on every machine", "Belts, bearings, seals", "In the van and in the store"], ["Fails sometimes, stops everything", "Sensors, contactors, a drive", "In the store, always at least one"],
        ["Fails rarely, costs much", "Main motor, gearbox", "With the supplier, with the delivery days written down"], ["Old model only", "A control card no longer made", "Decide once: last purchase, or a changeover kit"],
      ]),
      p("Free, charged, or argued about", "Decide it before the engineer opens the box. The record says when the machine was supplied and which parts are covered. If the warranty ended in March and it is June, the customer hears the price on the phone, not on site. If you give the part free all the same, to keep a good customer, write down who allowed it."),
      p("What free parts cost: a worked example", "A maker has 400 machines in the field. In a year the store issued 260 parts to service, worth ₹5,20,000 at cost. Of these, 150 parts worth ₹3,00,000 were under warranty. The other 110, worth ₹2,20,000, were not. Bills were raised for ₹90,000 worth of them. So ₹1,30,000 of parts left without a bill, and that is before the engineers' travel."),
      list("Three rules that stop most of the loss", [["No part without a complaint number.", "The store asks for it, and nothing else."], ["The old part comes back.", "It proves the change, and it shows the designer why it failed."], ["Count the van on the last Saturday.", "Fifteen minutes, two people."]]),
      p("How much to keep", "Look at last year's issues for each part and the days your supplier takes. The [reorder level formula](/pages/reorder-level-formula.html) gives the point at which to order. For parts that fail rarely the formula is of little use. Ask instead what one day of a stopped customer costs you."),
      SETUP,
    ],
    faqs: [
      { q: "Should each engineer's van be a separate store?", a: "Yes. Parts are moved to it, and issued from it to a complaint. Then a count shows what is missing, and whose van it was." },
      { q: "How do we know whether a part is free?", a: "From the date the machine was supplied and the parts your warranty covers. Both should be on the machine's record before anybody travels." },
      { q: "Can Svasamm One bill a charged part?", a: "Yes. A part issued to a complaint is free or charged, and a charged one goes to an invoice. This is set up with you, on the stock and invoices that already run." },
      { q: "Why ask for the old part back?", a: "It proves the part was changed, and it shows why it failed. Ten failed seals on a table teach a designer more than a report." },
    ],
    related: [PROCESS, { title: "Reorder level: the formula", href: page("reorder-level-formula") }], cta: { title: "Bring last year's parts list", body: "Issues from your store, as they are. We show you what went free, what was billed and what was neither." },
  },
  {
    slug: "service-desk-for-msps", crm: false, eyebrow: "Service Guide · Contracts", title: "Yearly Maintenance Contracts (AMC) for Machine Makers",
    metaTitle: "AMC for Machine Makers: Price, Visits, Renewals", meta: "How to price and run yearly maintenance contracts (AMC) for machines you sold: what to include, a worked price, the visit plan and renewals that are not missed.",
    intro: "A yearly maintenance contract turns a customer you hear from in a crisis into one you visit on a date. It is steady income, if you know what each contract costs you to keep.",
    sections: [
      table("Two kinds of contract", ["", "Visits only", "Visits and parts"], [
        ["The customer pays for", "Planned visits and labour", "Visits, labour and the parts named in the contract"], ["The risk of a broken part", "Is the customer's", "Is yours"],
        ["Suits", "Machines with a careful operator", "Machines that must not stop"], ["Watch", "Breakdown calls made in the name of a visit", "Which parts are left out: say it in the first line"],
      ]),
      p("Pricing one contract: a worked example", "A packing machine needs four planned visits a year. Each takes an engineer one day, at ₹2,500 for the day and ₹1,500 for travel: ₹16,000 a year. From past years you expect one breakdown call, another ₹4,000. Belts and seals cost ₹6,000. Your cost is ₹26,000. At ₹32,000 you keep ₹6,000. If the machine calls you three times and not once, two more calls cost ₹8,000, and you have lost ₹2,000."),
      p("Look at the machine before you sign", "A contract on a neglected machine is a repair sold at the price of a check-up. Visit first. List what is worn, and repair it at the customer's cost. Then begin the contract, with photos of the state it was in."),
      list("What the contract should say, in plain words", [["Which machine.", "Model and serial number, not \"all machines\"."], ["How many visits, and in which months.", "Not in the customer's busiest week."], ["Which parts are included.", "And a short list of those that are not."], ["What stops the cover.", "Repairs by others, a machine that was moved, a flood."], ["The last date.", "And who will call before it."]]),
      p("The visit nobody made", "The commonest failure is quiet. The customer paid for four visits, and got two. Nobody complained, because the machine ran. At renewal the customer remembers. Spread the visits over the year on the day the contract is signed, and look each month at the ones that are late."),
      p("Renew sixty days before, with the record in hand", "Do not send a renewal letter alone. Send what was done: four visits, one breakdown repaired in a day, two belts and a seal changed. A customer who sees the year on one page seldom argues about the price. If the contract lost money, you have the figures to say why it must cost more."),
      SETUP,
    ],
    faqs: [
      { q: "What is an AMC?", a: "An annual maintenance contract. For a yearly price the maker or dealer visits the machine on planned dates and attends to breakdowns, with or without parts." },
      { q: "How do I price an AMC?", a: "Add the cost of the planned visits, the breakdown calls you expect and the parts included. Then add your margin. Use last year's calls for that model, not a percentage of the machine's price." },
      { q: "Should parts be included?", a: "Include the ones that wear out on every machine. Leave out the main motor, the gearbox and damage by misuse, and say so clearly." },
      { q: "Can Svasamm One remind us of visits and renewals?", a: "The contract, its visits and its last date can be kept with the machine. It is set up for each client, with your dates and rules." },
    ],
    related: [PROCESS, SPARES], cta: { title: "Bring three of your contracts", body: "One that earned, one that lost and one that lapsed. We work out what each one cost you." },
  },
];

export const CRM_SERVICE_ARTICLE_BY_SLUG: Record<string, Article> = Object.fromEntries(SPECS.map((s) => [s.slug, build(s)]));
