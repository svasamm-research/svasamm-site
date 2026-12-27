// Long-form guides on the product pages (17 Nov 2026, Mithun: thin pages get longer). Rendered under
// the resources by components/ProductPage, in the guides' prose. Claims as on each product's own
// features and FAQs (checked against svasamm-platform develop): People = lib/people-articles.ts's
// list; Millingo = the Millingo FAQs' code notes; ERP = books, materials, hr. Production (bills of
// material, work orders, batch costing) is "set up during onboarding", never "built in".
import type { Block } from "./types";

export const PRODUCT_GUIDES: Record<string, { title: string; changed: string; sections: Block[] }> = {
  hrms: {
    title: "Choosing HRMS software in India",
    changed: "2026-12-02",
    sections: [
      {
        type: "p",
        h: "What HRMS software does for an Indian firm",
        text: "HRMS software keeps everything about the people who work for you in one record: who they are, what they are paid, when they came to work, what leave they took, and what was deducted and deposited for them. For an Indian employer the hard part is not the staff list. It is turning a month of attendance into a correct payroll with **PF, ESI, professional tax and TDS**, on dates that do not move, and producing the files and forms that prove it. HR and payroll software in India earns its place when the figure on the payslip is the same figure that goes into the return.",
      },
      {
        type: "table",
        h: "Modules of Svasamm People",
        cols: ["Module", "What it does"],
        rows: [
          ["Staff register", "Every employee with joining date, salary and bank details (IFSC checked), added one by one or imported from a spreadsheet. Contract workers have a record without a login."],
          ["Shifts and attendance", "Shift timings and rosters. Punches from a biometric machine, a phone inside the office, or a supervisor's entry, each judged against the shift. A night shift belongs to the day it started."],
          ["Leave and holidays", "Leave types and balances, a supervisor decides each request, loss of pay where there is no balance, encashment as a payslip line, national holidays already set."],
          ["Payroll", "The month's days and overtime paid, with PF and its ECR file, ESI, professional tax and labour welfare fund by state, and TDS on salary."],
          ["Bonus, gratuity, final settlement", "Statutory bonus and gratuity worked out in payroll from the same records; full and final settlement when somebody leaves."],
          ["Returns and certificates", "Form 24Q with its annexures and Form 16 Part B for every employee (Part A comes from TRACES)."],
          ["On the phone", "On the Svasamm One app staff punch in, ask for leave and see their payslips."],
        ],
      },
      {
        type: "table",
        h: "How the Indian statutory rules are handled",
        cols: ["Rule", "What Svasamm People does", "Usual due date"],
        rows: [
          ["Provident fund (PF)", "PF at 12% with the ₹15,000 wage ceiling and the pension split, and the ECR file", "15th of the next month"],
          ["ESI", "ESI with its ₹21,000 wage limit, in the same payroll run", "15th of the next month"],
          ["Professional tax", "All 36 states and union territories, each with its own slabs and due dates, so staff in two states are taxed by two sets of rules", "The state's own date"],
          ["TDS on salary", "Under the old and new regimes, with the section 87A rebate and investment declarations with proof", "7th of the next month"],
          ["Form 24Q and Form 16", "Form 24Q every quarter, Form 16 Part B for each employee", "31 Jul, 31 Oct, 31 Jan, 31 May (24Q)"],
        ],
      },
      {
        type: "p",
        h: "Professional tax differs by state",
        text: "Professional tax is the rule that catches multi-state employers. West Bengal asks for each month's tax by the 21st of the next month. Maharashtra's date is the 15th for an employer who files monthly, or a yearly return by 15 March for a smaller one. Tamil Nadu collects twice a year, by 30 September and 31 March. Svasamm People keeps each state's slabs and dates as dated records, so a rate that changes applies from its own date and earlier months keep the rate they were worked out with. The professional tax due-date guide lists the dates state by state. Check rates with your CA before your first filing.",
      },
      {
        type: "table",
        h: "Spreadsheet payroll or Svasamm People",
        cols: ["", "Machine report + spreadsheet", "Svasamm People"],
        rows: [
          ["Attendance", "Exported and retyped", "Punches arrive and are judged against the shift"],
          ["Overtime", "Counted at month end, if at all", "Counted from punches, paid at your firm's multiple"],
          ["PF and ESI", "A second sheet for the returns", "In the run, with the ECR file"],
          ["Professional tax", "One state's slabs for everyone", "Each state's slabs and due dates"],
          ["Leaving", "Settlement worked out by hand", "Full and final settlement, paid once"],
          ["Payslips", "Printed or sent on WhatsApp", "On each person's phone"],
        ],
      },
      {
        type: "p",
        h: "Who it is for: factories, offices and firms in more than one state",
        text: "A factory needs machine punches, shifts and contract labour; an office needs phone punches and leave; a firm with staff in two states needs each state's professional tax. Svasamm People does all three in one register. The person who keeps the staff register does not see what everybody earns, because the register and pay are separate permissions. The same payroll serves rice mills and food plants, CA and professional firms, hospitals and clinics, shops and services. There are guides for factories, multi-location retail and hospitals and clinics.",
      },
      {
        type: "list",
        h: "How a firm starts on Svasamm People",
        items: [
          { b: "Import —", t: "we import your staff register and salary structures from a spreadsheet and check every bank account's IFSC." },
          { b: "Set up —", t: "your shifts, your leave policy and each state's professional tax, and the connection to your attendance machine." },
          { b: "Run beside your sheet —", t: "one month's payroll runs next to your current sheet. When net pay, PF, ESI, professional tax and TDS agree line by line, the next month runs on Svasamm People alone." },
          { b: "Payslips on the phone —", t: "staff get their payslips on the Svasamm One app." },
        ],
      },
      {
        type: "list",
        h: "What to ask in any HRMS demo",
        items: [
          "Pay one night-shift worker with overtime, one contract worker and one person who left mid-month, from last month's real punches.",
          "Show the PF ECR file and the ESI figures for all three.",
          "Put one employee in another state. Does their professional tax change?",
          "Correct a day after the machine has synced. Does the next sync undo it?",
          "Show the payslip on the employee's phone.",
        ],
      },
      {
        type: "p",
        h: "What it costs",
        text: "Svasamm People is priced on request. Send us your headcount and your states and we reply with a quotation. We will also run one month of your salary sheet through it and show you the PF, ESI, professional tax and TDS it works out, free.",
      },
    ],
  },

  erp: {
    title: "Choosing a cloud ERP in India",
    changed: "2026-12-02",
    sections: [
      {
        type: "p",
        h: "What an ERP is, for an Indian business",
        text: "An ERP is one system of record for the money, the stock and the people: the books and GST, purchase and stores, sales and billing, and payroll, all posting into the same ledger. A business usually needs one when Tally, a billing package and three spreadsheets no longer agree, and the owner finds out about a stock-out or an unpaid bill weeks late. Svasamm One is cloud ERP software: your team signs in from a browser or the phone app, and there is nothing to install on a server.",
      },
      {
        type: "table",
        h: "Modules and how they fit Indian law",
        cols: ["Module", "What it does", "Indian rule it follows"],
        rows: [
          ["Books", "Ledger, receivables and payables, cost centres, budgets, a month locked once its return is filed, trial balance, profit and loss, balance sheet and ageing. Every account is known by its name.", "Statements follow Schedule III's layout; the month lock protects a filed return"],
          ["GST", "GST on every invoice line, with GSTR-1, GSTR-3B and the HSN summary prepared from the same vouchers. Your accountant files on the GST portal.", "GST rules and return formats"],
          ["TDS", "Tax deducted on vendor bills by section, including tax on the purchase of goods, worked out when the bill is booked.", "Income-tax deduction at source"],
          ["Purchase and stores", "Indent, purchase order and receipt with approvals and a budget check, the bill matched three ways, issues, godown transfers, stock counts, reorder levels and a rating for each supplier.", "Input GST and TDS on the bill"],
          ["Sales and billing", "Invoices with GST on every line.", "GST tax invoice"],
          ["Fixed assets", "A register with depreciation charged and the sale or disposal of an asset recorded.", "Companies Act Schedule II lives and income-tax depreciation rates"],
          ["MSME payments", "The payment due day of a micro or small supplier's bill is tracked.", "Section 15 of the MSMED Act"],
          ["People and payroll", "Attendance, leave and payroll with PF, ESI, professional tax and TDS on salary.", "PF, ESI, state professional tax, Form 16 and 24Q"],
        ],
      },
      {
        type: "p",
        h: "ERP for small business in India",
        text: "A small business does not need a year-long project or a team of consultants. It needs the stock, the bills and the payroll to agree with the books, and the GST figures to be ready on the day. Svasamm One suits businesses that have outgrown Tally and spreadsheets: food and grain mills first, manufacturers and traders with one to a few plants or godowns, and service firms that want their books, staff and billing together. Each plant and godown is its own place with its own stock, inside one firm's books. A business that only needs invoicing may be well served by a billing package; a group of many companies with its own IT team may want a larger, customised system.",
      },
      {
        type: "p",
        h: "Your industry's own steps",
        text: "A generic ERP stops where your industry starts. Svasamm builds each industry's steps on the same platform: rice mills run on Millingo, with paddy procurement, milling yield, gunny bags and the government CMR cycle. For other plants, bills of material, production orders and batch costing are set up for your plant during onboarding, from how your floor actually runs. The food industry page shows how this works for mills and food plants.",
      },
      {
        type: "table",
        h: "Tally and spreadsheets, or one ERP",
        cols: ["", "Tally + spreadsheets", "Svasamm One"],
        rows: [
          ["Stock", "A register outside the books", "Posts to the books as it moves"],
          ["Purchase", "Orders on phone and WhatsApp", "Indent, order and receipt, each recorded once"],
          ["GST returns", "Rebuilt from sales registers", "Prepared from the vouchers"],
          ["Payroll", "A separate package or sheet", "In the same system, posting to the books"],
          ["Owner's view", "Ask four people", "One login, every place"],
        ],
      },
      {
        type: "list",
        h: "How a move from Tally goes",
        items: [
          { b: "A clean cut-over date —", t: "we agree the day the old books stop and the new ones start." },
          { b: "Opening balances —", t: "we bring in the trial balance, open bills and stock by godown." },
          { b: "One month in both —", t: "both systems run until the trial balance and the GST summary agree." },
          { b: "Then the switch —", t: "Tally becomes a reference and Svasamm One is the system of record. The ERP implementation guide sets out the 90-day plan." },
        ],
      },
      {
        type: "list",
        h: "What to ask in any ERP demo",
        items: [
          "Raise an indent, order it, receive it with GST, and issue it to the floor. Does each step read the one before?",
          "Show the stock in two godowns and transfer between them.",
          "Post a month and lock it. Can anyone change a locked month?",
          "Show GSTR-1 and GSTR-3B from the vouchers, without an export.",
          "Ask what moving your opening balances costs, and who checks them.",
        ],
      },
      {
        type: "p",
        h: "What it costs",
        text: "Svasamm One is priced on request. Tell us your trade, the modules you want and your team size, and we send a quotation. Purchase and stores can be taken on their own, with the books they post to.",
      },
    ],
  },

  millingo: {
    title: "Choosing rice mill software",
    changed: "2026-11-17",
    sections: [
      {
        type: "p",
        h: "Why a rice mill needs its own software",
        text: "A rice mill is not a trading business with a machine in it. Paddy arrives by weight and leaves as rice, bran, husk and brokens in proportions nobody knows until the batch is milled. Half the paddy in the godown may belong to the government. The gunny bags have two owners. A generic accounting package sees only the purchase bill and the sale invoice, and everything that matters happens between them.",
      },
      {
        type: "list",
        h: "What Millingo records at each step",
        items: [
          { b: "The gate —", t: "a gate pass for every lorry, and the weight typed from the kanta's display; each weighment can go on one entry only, so the same slip is never claimed twice." },
          { b: "The QC bench —", t: "recovery, moisture and dust read for every load; a shortfall takes value off the bill, without touching the weight, and stock posts only after the load passes." },
          { b: "Milling —", t: "each batch's recovery against what was promised, with bran, husk and brokens as stock valued at what they will sell for." },
          { b: "Gunny bags —", t: "the mill's own and the corporation's, in two pools that never mix." },
          { b: "Government CMR —", t: "release orders, camp picks, rice offered and delivered to the depot, the shortfall as a debt, and report 7.1 against the portal." },
          { b: "Sales and the books —", t: "dispatch only against rice the godown holds, tax invoices, and GSTR-1 and GSTR-3B from the books." },
        ],
      },
      {
        type: "p",
        h: "Rules that change by state and season",
        text: "CMR rules are not the same in every state, and they change between seasons: fortified rice, the broken-rice limit and the KMS dates among them. So Millingo keeps them as each season's settings, not as fixed numbers, and covers CMR in all 20 states where the government buys paddy: Andhra Pradesh, Assam, Bihar, Chhattisgarh, Gujarat, Haryana, Himachal Pradesh, Jharkhand, Karnataka, Kerala, Madhya Pradesh, Maharashtra, Odisha, Punjab, Tamil Nadu, Telangana, Tripura, Uttar Pradesh, Uttarakhand and West Bengal. West Bengal's and Uttar Pradesh's figures come filled in; yours are entered with you, from your state's own order, before your season starts.",
      },
      {
        type: "list",
        h: "What to ask any rice mill software vendor",
        items: [
          "Enter one lorry's weighment twice. Does the second one go through?",
          "Grade a load below standard. Does the deduction change the bill or the weight?",
          "Mill a batch. Where are the bran and husk, and at what value?",
          "Show the corporation's gunny bags apart from the mill's own.",
          "Show the shortfall on this season's CMR as a figure, not a spreadsheet.",
        ],
      },
      {
        type: "p",
        h: "Which plan fits your mill",
        text: "Count the rice your mill makes in a day, not the people who will use Millingo. Up to 16 tonnes of rice a day is Starter, up to 40 is Growth and up to 80 is Scale. A larger mill is Enterprise, priced after a discussion and a visit. Every plan has every feature, from the gate and the QC bench to CMR, gunny bags, GST and the books. Every plan also comes with the move from your current registers or Tally, and the nine ready roles, so the gate, the QC bench and the office each see only their own part.",
      },
    ],
  },
  // DMS (19 Nov 2026): claims from svasamm-platform docs/channel/the-requirement-catalogue.md (the
  // spine S1–S15 and the OEM pack O1–O9). Schemes, claims and service tickets are "set up during onboarding".
  dms: {
    title: "How DMS runs an OEM's channel",
    changed: "2026-11-19",
    sections: [
      {
        type: "p",
        h: "One machine's journey, from your factory to the customer's floor",
        text: "Take a maker of inkjet printers in Pune that sells through forty distributors. A distributor in Ludhiana orders three printers and sixty litres of ink. That purchase order is the maker's sales order — one document, seen from both sides. The maker dispatches and invoices from Pune; the printers arrive at the distributor's godown with their serial numbers. The distributor sells one printer to a biscuit factory in Jalandhar and bills it from its own GSTIN in Punjab. Its engineer installs the printer and fills in the Application and Warranty Sheet: the serial, the line it codes, the inks that fit, the warranty start. The maker sees all of it — without a phone call.",
      },
      {
        type: "table",
        h: "What the OEM sees that it could not see before",
        cols: ["Question", "Before", "With DMS"],
        rows: [
          ["Where is printer KCS-2231?", "Ask the distributor", "Installed in Jalandhar since 4 November, warranty to November next year"],
          ["What has the distributor sold this month?", "A Tally export at month end", "Every secondary invoice, the day it is raised"],
          ["Which machines are sitting unsold?", "Nobody knows until the audit", "Two at Ludhiana for 52 days, shown amber"],
          ["What commission do we owe?", "A spreadsheet built at quarter end", "₹38,400 this quarter, from the invoices themselves"],
          ["Did anyone sell outside their area?", "Found out from a complaint", "Flagged on the sale, by pincode"],
        ],
      },
      {
        type: "list",
        h: "What each person in the channel sees",
        items: [
          { b: "Head office —", t: "the whole network: primary and secondary sales, stock and days held at every distributor, the installed base, commission and outstanding." },
          { b: "Zone and region managers —", t: "every distributor under them, read-only, so they can review without changing a distributor's books." },
          { b: "The distributor —", t: "its own orders, stock, invoices, collections and customers, and nothing of any other distributor." },
          { b: "Engineers —", t: "the brand's and the distributor's, assigned by region, with the sheets and installations they own." },
        ],
      },
      {
        type: "p",
        h: "Why the distributor's books live inside your system",
        text: "Most distributor software leaves the distributor's sales in Tally and copies them across on a schedule. The copy is late, it is incomplete, and serial numbers and warranty never make the trip. In DMS each distributor is a legal entity inside your firm, with its own GSTIN, its own invoices and its own ledger, and its people can see only that entity. The distributor gets proper books without a second system, and you get the truth the day it happens.",
      },
      {
        type: "list",
        h: "Rolling out to your distributors",
        items: [
          { b: "Start with one region —", t: "five to ten distributors, their users, customers and pincodes, brought in from Excel." },
          { b: "Bring opening stock by serial —", t: "every machine each distributor holds today, so the installed base and the days held are right from day one." },
          { b: "Set your policy —", t: "commission slabs, the days at which held stock turns amber and red, warranty terms per model." },
          { b: "Then widen —", t: "one region at a time, with your schemes, claims and service process set up during onboarding." },
        ],
      },
    ],
  },
  // CRM and Service desk (19 Nov 2026): Channel catalogue §C (C1–C6) and §H (H1–H2); campaigns, portal,
  // email intake, escalation, assets and quotation printing are "set up during onboarding".
  crm: {
    title: "Choosing CRM software for a small business in India",
    changed: "2026-12-02",
    sections: [
      {
        type: "p",
        h: "Why most CRMs go empty after three months",
        text: "A CRM fails when it asks the salesperson for work and gives nothing back. If logging a visit takes longer than the visit report on WhatsApp, the CRM stays empty and the manager goes back to asking on the phone. A CRM that lasts does three things: it asks for as little as possible, it gives the salesperson a list of what to do today, and it keeps the history so that nothing leaves with the person. For a small business in India, where much of the selling happens on phone calls and visits, that is the whole job of a CRM.",
      },
      {
        type: "table",
        h: "What Svasamm's CRM covers",
        cols: ["Part", "What it does"],
        rows: [
          ["Leads", "Every enquiry is a lead with a source, an owner and a status, followed until it becomes a deal or is closed."],
          ["Contacts and companies", "People are linked to the company they work for, so you see every person you deal with at one customer."],
          ["Deals and a pipeline", "A deal has a value, a stage and an owner, and moves across the stages you name."],
          ["Follow-ups and reminders", "A dated next step on every lead and deal. The person responsible is reminded, and overdue follow-ups are easy to find."],
          ["Activity history", "Calls, meetings, notes and changes in order on every lead, contact, company and deal, so a colleague can pick up where you left off."],
        ],
      },
      {
        type: "table",
        h: "What each stage of a deal should record",
        cols: ["Stage", "What to record", "Why it matters"],
        rows: [
          ["Lead", "Who, which company, where the enquiry came from", "You learn which sources bring business"],
          ["Qualified", "The need, the budget range, who decides", "Time goes to deals that can close"],
          ["Proposal", "What was offered and the deal's value", "The pipeline's value is a sum, not a guess"],
          ["Negotiation", "The last conversation and the next step with a date", "Stuck deals are seen before they die"],
          ["Won or lost", "The outcome and, if lost, the reason", "You learn why deals are lost"],
        ],
      },
      {
        type: "p",
        h: "Who it is for",
        text: "It is for a team of two to fifty people who sell to other businesses and want order without a heavy tool: distributors and traders, service and consulting firms, manufacturers selling to businesses. If your pipeline today is a spreadsheet and a chat group, a simple CRM is the right next step. It does what a small team uses every day and leaves out the rest, so people actually use it. If you need a large marketing suite, this is not the right product, and we will say so.",
      },
      {
        type: "list",
        h: "How a small team uses it",
        items: [
          { b: "Each morning —", t: "the salesperson opens the list of follow-ups that are due." },
          { b: "After each call or visit —", t: "a short note, and the next step with a date." },
          { b: "When a lead is serious —", t: "it becomes a deal with a value and moves along the pipeline." },
          { b: "At the weekly meeting —", t: "the owner looks at the pipeline by stage and sees which deals are stuck and which have no next step." },
        ],
      },
      {
        type: "p",
        h: "How onboarding works",
        text: "We set up your pipeline with you, in your own words for each stage, add your team, and help you bring in your existing contacts and open leads from a spreadsheet.",
      },
      {
        type: "p",
        h: "What to measure in the first ninety days",
        text: "Do not start with a dashboard of twenty charts. Watch three numbers: how many new leads each week and from where, how many deals have not moved in thirty days, and how many deals were won and lost each month with the reason. When those three are filled in honestly, the CRM is working.",
      },
      {
        type: "table",
        h: "Spreadsheet and chat group, or a CRM",
        cols: ["", "Spreadsheet + chat group", "Svasamm's CRM"],
        rows: [
          ["Who owns a lead", "Whoever answered the phone", "One named owner on every lead and deal"],
          ["The next step", "In someone's memory", "A dated follow-up with a reminder"],
          ["A customer's history", "Scattered over phones and inboxes", "One timeline of calls, meetings and notes"],
          ["Several people at one customer", "Separate rows, no link", "Contacts linked to their company"],
          ["When a salesperson leaves", "The knowledge leaves too", "The record stays with the company"],
          ["The owner's view", "Ask each person", "The pipeline by stage, with the stuck deals visible"],
        ],
      },
      {
        type: "list",
        h: "What to ask in any CRM demo",
        items: [
          "Enter a new enquiry from a phone call. How many fields must you fill before you can save it?",
          "Turn it into a deal and move it two stages. Can you rename the stages in your own words?",
          "Set a follow-up for tomorrow and then look for what is overdue today. How long does it take?",
          "Open one company and see every person you deal with there, and everything said to each.",
          "Ask how your existing contact list comes in, and who checks it.",
        ],
      },
      {
        type: "p",
        h: "What it costs",
        text: "Svasamm's CRM is priced on request. Tell us your team size and we send a quotation.",
      },
    ],
  },
  "service-desk": {
    title: "Choosing helpdesk software in India",
    changed: "2026-12-02",
    sections: [
      {
        type: "p",
        h: "A helpdesk is a promise with a clock on it",
        text: "Every ticket carries a promise: we will answer within this long, and fix it within that long. A ticketing system earns its place by keeping those promises visible: to the agent, who sees what is about to breach; to the manager, who sees which tickets are falling behind; and to the customer, who sees where their request stands. A shared inbox cannot do that, because two people answer the same email and a third request is never answered.",
      },
      {
        type: "table",
        h: "What Svasamm's helpdesk covers",
        cols: ["Part", "What it does"],
        rows: [
          ["Tickets by email or portal", "A customer writes to your support address or uses the portal, and a ticket is created. Replies stay on the same ticket."],
          ["Assignment", "Each ticket has one owner and can be handed to a colleague, so nobody has to guess who is dealing with a request."],
          ["SLA timers", "A target for the first reply and for the fix, with a running timer on every ticket that shows what is due and what is late."],
          ["Customer portal", "Customers sign in to raise a ticket, follow its progress and see their earlier requests."],
          ["Ticket history", "Every reply, note, assignment and status change in order, so anyone can pick up a ticket."],
        ],
      },
      {
        type: "table",
        h: "A simple set of service levels to start with",
        cols: ["Priority", "First response", "Resolution target"],
        rows: [
          ["Urgent: work has stopped", "30 minutes", "4 working hours"],
          ["High: work is slowed", "2 hours", "1 working day"],
          ["Normal: a request or a question", "1 working day", "3 working days"],
          ["Low: a suggestion", "2 working days", "When planned"],
        ],
      },
      {
        type: "p",
        h: "What an SLA is, and why the timer matters",
        text: "SLA stands for service level agreement. In a helpdesk it is a promise about time, such as the table above. A promise only means something if someone can see whether it is being kept. The timer on each ticket does that: the agent sees how long is left, and the manager sees the tickets about to miss their time while there is still time to act. The figures in the table are a starting point. You set your own, with your working hours and holidays.",
      },
      {
        type: "p",
        h: "Who it is for",
        text: "It suits a support team of two to fifty people: an IT or software services firm, a manufacturer or distributor with an after-sales team, a facilities or internal IT desk in a company in India. It does the core of a helpdesk well and leaves out what a small team rarely uses.",
      },
      {
        type: "p",
        h: "How onboarding works",
        text: "We set up your support email address, your ticket categories, your SLA targets with your working hours and holidays, and your customer portal, and we bring in your existing customer list from a spreadsheet.",
      },
      {
        type: "p",
        h: "What to watch every week",
        text: "Three numbers tell you whether the desk is healthy: tickets that breached their service level, tickets open longer than a week, and the share of tickets solved at first contact. When breaches rise, look at the queue, not the agent. Most breaches come from tickets that sat unassigned.",
      },
      {
        type: "table",
        h: "A shared inbox, or a ticketing system",
        cols: ["", "Shared inbox", "Svasamm's helpdesk"],
        rows: [
          ["Who is dealing with it", "Whoever replied first, or nobody", "One named owner on every ticket"],
          ["How late it is", "Found out when the customer chases", "A running SLA timer on every ticket"],
          ["The customer's view", "Waits for a reply", "Signs in to the portal and sees the ticket's progress"],
          ["What was said", "Spread over several threads", "Every reply, note and change on one timeline"],
          ["Handing it over", "Forwarded with a note", "Reassigned, with the whole history"],
          ["The manager's view", "Ask each agent", "Open tickets, owners and the ones about to be late"],
        ],
      },
      {
        type: "list",
        h: "What to ask in any helpdesk demo",
        items: [
          "Send an email to the support address. Does a ticket appear, and does your reply stay on it?",
          "Raise a ticket from the customer portal and follow it as the customer would.",
          "Assign it, then reassign it. Is the history kept?",
          "Set a first-reply time of two hours. Where do you see which tickets are about to miss it?",
          "Close a ticket and open it again from the customer's side. What does the record show?",
        ],
      },
      {
        type: "p",
        h: "Choosing categories and priorities",
        text: "Start with few ticket categories, five or six that match how your team is organised, and three or four priorities with a different service level for each. A long list of categories makes agents guess and makes the reports useless. After a month, look at the tickets that landed under the wrong category and merge or rename them. We set up your first categories and priorities with you, and they are yours to change.",
      },
      {
        type: "p",
        h: "What it costs",
        text: "Svasamm's helpdesk is priced on request. Tell us your team size and we send a quotation.",
      },
    ],
  },
};
