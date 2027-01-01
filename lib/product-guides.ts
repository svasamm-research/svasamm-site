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
};
