// ⛔ Since svasamm#156 (31 Dec 2026) the industry and country pages show drawn processes, not screens: only the factory-*,
// food-receipts and clients-ageing pictures are on a page. The others below are kept as recipes; run with names, never bare.
// The screens on the industry, country and ERP pages, each with that trade's own goods (Mithun, 31 Dec 2026: "every
// industrial page gives us the same screenshots": the construction page showed gunny bags and paddy).
// It opens a design board of Svasamm One (svasamm-design: materials, finance, production; built by each folder's build.py),
// keeps its layout, buttons and statuses, and puts in the sample rows written below. All names here are made up.
// ⛔ Only a board of something the platform does. ⛔ Totals and counts must add up: they are worked out here where they can be.
//
//   BOARDS=<folder holding bm/ bf/ bp/, each a built <out>/project + support.js + ds/> REACT_DIR=<react.js, react-dom.js> \
//     node scripts/industry-screens.mjs [name ...]      writes public/screens/ind-<name>[-phone][-<currency>].webp
//
// Desk 1600x1000 from a 1204 px board; phone 900x900 from a 480 px card with only the columns that matter.
import { createRequire } from "node:module";
import sharp from "sharp";
const { chromium } = createRequire("/Users/mithunksingh/Projects/web-dev/lucoze-website/package.json")("playwright");
const { routeBoard } = await import("/Users/mithunksingh/Projects/svasamm-platform/scripts/render-canvas-cdn.mjs");
const { BOARDS, REACT_DIR } = process.env;
const OUT = new URL("../public/screens/", import.meta.url).pathname;

// Sample money is written in rupees, as {1234} or {1234.} for two decimals, and scaled at round rates, not market rates.
const CUR = { usd: ["$", 0.01], aed: ["AED ", 0.04], sar: ["SAR ", 0.04], sgd: ["S$", 0.0125], gbp: ["£", 0.008], inr: ["₹", 1] };
const ALL = Object.keys(CUR);
const cash = (t, c) => String(t).replace(/\{(\d+)(\.?)\}/g, (_, n, d) => {
  const v = +n * CUR[c][1], dec = d || (v < 100 && v % 1) ? 2 : 0;
  return CUR[c][0] + v.toLocaleString(c === "inr" ? "en-IN" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
});

// rows: [which of the board's own rows to copy, its words in order]. tabs: label -> count, the others are hidden.
const order = (t, no, day, vendor, terms, item, kind, qty, got, amt, rate, ...rest) => [t, [`PO/27/${no}`, `${day} · Stores`, vendor, terms, item, kind, qty, got, `{${amt}.}`, `at {${rate}.}`, ...rest]];
const ageing = (rows, bills = 5) => ({ board: "bf:Ageing", drop: [], phone: ["p", "t", "u"], ageing: rows, tabs: { "Customers owe us": rows.length, "We owe vendors": bills } });
const FACTORY_AGE = [["Modern Office Stores", "2% in 10, net 30", [1462300, 0, 0], 24], ["City Furniture House", "Net 45", [904000, 640000, 640000], 52, 18], ["Hillside School Supplies", "Net 30", [980000, 0, 0], 28], ["Metro Storage Mart", "Net 30", [400000, 212000, 0], 36, 9], ["Park Lane Interiors", "Net 21", [636000, 0, 0], 19]];

export const SHOTS = {
  "factory-orders": {
    board: "bm:Orders", cur: ALL, phone: ["Vendor", "Amount", "Status"],
    stats: [["{777000}", "pending delivery"], ["1", "waits for approval"], ["{96000}", "received, not yet billed"], ["12", "closed this month"]],
    tabs: { All: 16, "To approve": 1, Open: 2, "Not billed": 1, Closed: 12 },
    rows: [
      order(0, "0433", "14 Oct", "Eastern Steel Supply", "Net 30", "Steel sheet, 1.2 mm", "Raw material", "8,000 kg", "—", 624000, 78, "To release", "Approve"),
      order(1, "0431", "11 Oct", "Metro Paints", "Net 45", "Powder paint, grey", "Consumables", "600 kg", "—", 126000, 210, "Released", "Receive"),
      order(2, "0428", "6 Oct", "Fastener House", "Net 30", "Bolt M8, box", "Hardware", "400 boxes", "250 boxes", 72000, 180, "Part received", "Receive"),
      order(4, "0418", "9 Oct", "Prime Cartons", "Net 21", "Carton, large", "Packing", "2,000 nos", "2,000 nos", 96000, 48, "Received, not billed"),
      order(5, "0405", "2 Oct", "Eastern Steel Supply", "Net 30", "Square tube, 25 mm", "Raw material", "3,500 kg", "3,500 kg", 287000, 82, "Billed"),
      order(6, "0404", "30 Sep", "Hinge and Slide Co", "Net 45", "Drawer slide, 450 mm", "Hardware", "1,200 pairs", "1,200 pairs", 186000, 155, "Billed"),
    ],
  },
  "factory-receipts": {
    board: "bm:Receipts", cur: ALL, drop: ["Lorry"], phone: ["Item", "Accepted", "Bill"],
    stats: [["18", "Receipts this month"], ["{96000}", "received, not yet billed"], ["1", "bills that differ"], ["14", "matched three ways"]],
    tabs: { All: 18, "Waiting for Quality": 1, "Not in the books yet": 1, "Not billed": 1, "Bill differs": 1, Matched: 14 },
    rows: [
      [5, ["MR/27/0031", "11 Oct · PO/27/0428", "Fastener House", "Bolt M8, box", "Hardware store", "—", "250 boxes", "{45000.} at {180.}", "Not checked", "Differs", "Claim"]],
      [2, ["Gate GP/27/0121", "14 Oct · PO/27/0419", "Eastern Steel Supply", "Coil 5812", "Steel sheet, 1.2 mm", "Sheet yard", "—", "4,000 kg", "at {78.}", "Waiting for Quality", "Not in stock yet", "Check"]],
      [3, ["MR/27/0036", "14 Oct · PO/27/0405", "Eastern Steel Supply", "Lot 5790 · Grade A", "Square tube, 25 mm", "Sheet yard", "—", "3,500 kg", "{287000.} at {82.}", "Passed · A", "Matched"]],
      [4, ["MR/27/0035", "13 Oct · PO/27/0418", "Prime Cartons", "Carton, large", "Packing store", "—", "2,000 nos", "{96000.} at {48.}", "Not checked", "Not billed", "Bill"]],
      [1, ["MR/27/0033", "13 Oct · PO/27/0404", "Hinge and Slide Co", "Drawer slide, 450 mm", "Hardware store", "—", "1,200 pairs", "{186000.} at {155.}", "Not checked", "Matched"]],
      [0, ["MR/27/0030", "10 Oct · PO/27/0410", "Metro Paints", "Powder paint, white", "Paint store", "—", "300 kg", "at {215.}", "Passed · A", "Not in the books yet", "Post"]],
    ],
  },
  "factory-stock": {
    board: "bm:Overview", cur: ALL, title: "What each store holds",
    chart: [["Finished goods", 2908248], ["Sheet yard", 2729100], ["Work in progress", 1950900], ["Hardware store", 874720], ["Paint store", 744790], ["On the road", 633730]],
    cols: ["Sheet yard", "Hardware", "Paint", "Floor", "Finished", "On the road"],
    items: [["Steel sheet, 1.2 mm", "kg", [18400, 0, 0, 2600, 0, 4000]], ["Square tube, 25 mm", "kg", [9250, 0, 0, 1100, 0, 0]], ["Drawer slide, 450 mm", "pairs", [0, 1640, 0, 220, 0, 0]], ["Powder paint, grey", "kg", [0, 0, 380, 45, 0, 600]], ["Storage rack, five shelves", "nos", [0, 0, 0, 36, 412, 60]], ["Office cabinet, two doors", "nos", [0, 0, 0, 18, 195, 0]], ["Steel locker, six doors", "nos", [0, 0, 0, 12, 88, 24]]],
  },
  "factory-reorder": {
    board: "bm:Reorder", phone: ["Material", "Stock on hand", "Status"], tabs: { All: 46 },
    rows: [
      [0, ["Powder paint, grey", "PT-GREY", "380 kg", "500 kg", "Below reorder", "Not yet"]],
      [2, ["Welding wire, 0.8 mm", "CN-WIRE-08", "14 spools", "25 spools", "Below reorder", "30 spools on order already", "—"]],
      [0, ["Drill bit, 8 mm", "TL-DRILL-8", "9 nos", "20 nos", "Below reorder", "Not yet"]],
      [0, ["Carton, large", "PK-CTN-L", "310 nos", "600 nos", "Below reorder", "Not yet"]],
      [0, ["Bearing 6308 ZZ", "SP-BRG-6308", "3 nos", "6 nos", "Below reorder", "Not yet"]],
      [8, ["Bolt M8, box", "HW-BOLT-M8", "340 boxes", "150 boxes", "Above level", "—"]],
      [8, ["Drawer slide, 450 mm", "HW-SLIDE-450", "1,640 pairs", "800 pairs", "Above level", "—"]],
      [8, ["Steel sheet, 1.2 mm", "RM-SHEET-12", "18,400 kg", "10,000 kg", "Above level", "—"]],
    ],
  },
  "factory-ageing": { ...ageing(FACTORY_AGE), cur: ALL },
  "factory-count": {
    board: "bm:Counts", phone: ["Stock count", "Differences", "Status"],
    rows: [
      [0, ["CNT/27/0012", "12 Oct", "Hardware store", "48", "2", "To approve", "Approve"]],
      [0, ["CNT/27/0011", "10 Oct", "Paint store", "17", "1", "To approve", "Approve"]],
      [1, ["CNT/27/0010", "30 Sep", "Finished goods", "36", "—", "Closed"]],
      [1, ["CNT/27/0009", "30 Sep", "Sheet yard", "22", "—", "Closed"]],
      [1, ["CNT/27/0008", "31 Aug", "Packing store", "14", "—", "Closed"]],
      [1, ["CNT/27/0007", "31 Aug", "Hardware store", "48", "—", "Closed"]],
    ],
  },
  "factory-batches": {
    board: "bp:Batches", phone: ["Batch", "Quantity in", "Status"], tabs: { "Planned and running": 6, "Made, to approve": 1, Closed: 14, All: 21 },
    head: { "Quantity in": "Quantity" },
    rows: [
      [0, ["PB/27/0231", "Storage rack, five shelves", "240 nos", "19 Dec, 06:00 → 22 Dec, 14:00", "56 h on Cut, weld, paint", "Orders, Dec", "Running"]],
      [0, ["PB/27/0232", "Steel locker, six doors", "60 nos", "21 Dec, 06:00 → 23 Dec, 14:00", "40 h on Cut, bend, weld", "Orders, Dec", "Running"]],
      [2, ["PB/27/0233", "Office cabinet, two doors", "120 nos", "23 Dec, 06:00 → 26 Dec, 20:30", "62.5 h on Cut, bend, weld", "Orders, Dec", "Planned", "Waits for the press"]],
      [1, ["PB/27/0234", "Drawer unit, three drawers", "150 nos", "24 Dec, 06:00 → 26 Dec, 14:00", "40 h on Cut, bend, weld", "Stock, Jan", "Planned"]],
      [1, ["PB/27/0235", "Work bench, 1.8 m", "45 nos", "26 Dec, 14:00 → 28 Dec, 14:00", "32 h on Cut, weld, paint", "Orders, Jan", "Planned"]],
      [3, ["PB/27/0236", "Wall bracket, grey", "800 nos", "27 Dec, 06:00 → 27 Dec, 16:00", "10 h on Cut, bend, paint", "Off the plan", "Off the plan"]],
    ],
  },
  "food-receipts": {
    board: "bm:Receipts", cur: ALL, drop: ["Lorry"], phone: ["Item", "Accepted", "Quality"],
    stats: [["24", "Receipts this month"], ["{84000}", "received, not yet billed"], ["1", "bills that differ"], ["20", "matched three ways"]],
    tabs: { All: 24, "Waiting for Quality": 1, "Not in the books yet": 1, "Not billed": 1, "Bill differs": 1, Matched: 20 },
    rows: [
      [2, ["Gate GP/27/0344", "14 Oct · PO/27/0512", "Green Meadow Dairy", "Lot MP-2210", "Milk powder", "Dry store", "—", "400 kg", "at {340.}", "Waiting for Quality", "Not in stock yet", "Check"]],
      [3, ["MR/27/0181", "14 Oct · PO/27/0509", "Northern Flour Supply", "Lot FL-0931 · Grade A", "Wheat flour", "Dry store", "—", "5,000 kg", "{160000.} at {32.}", "Passed · A", "Matched"]],
      [3, ["MR/27/0180", "13 Oct · PO/27/0507", "Cocoa and Spice Co", "Lot CC-118 · Grade A", "Cocoa powder", "Cool store", "—", "250 kg", "{152500.} at {610.}", "Passed · A", "Matched"]],
      [4, ["MR/27/0179", "13 Oct · PO/27/0506", "Prime Cartons", "Biscuit carton, 24 packs", "Packing store", "—", "6,000 nos", "{84000.} at {14.}", "Not checked", "Not billed", "Bill"]],
      [5, ["MR/27/0176", "11 Oct · PO/27/0501", "Sunrise Sugar", "Sugar, fine", "Dry store", "—", "2,000 kg", "{84000.} at {42.}", "Not checked", "Differs", "Claim"]],
      [0, ["MR/27/0175", "10 Oct · PO/27/0498", "Golden Drop Oils", "Palm oil", "Oil tank 1", "—", "1,800 kg", "at {118.}", "Passed · A", "Not in the books yet", "Post"]],
    ],
  },
  "construction-issues": {
    board: "bm:Issues", cur: ALL, phone: ["Material", "Issued to", "Value"], tabs: { All: 8, "To a cost centre": 7, "To a machine": 1 },
    rows: [
      [0, ["ISS/27/0214", "14 Oct", "Cement, 50 kg bag", "320 bags", "Tower A — slab, level 4", "{118400.}"]],
      [0, ["ISS/27/0213", "14 Oct", "Steel bar, 12 mm", "4,200 kg", "Tower A — columns, level 5", "{243600.}"]],
      [0, ["ISS/27/0212", "13 Oct", "River sand", "36 t", "Site B — boundary wall", "{57600.}"]],
      [0, ["ISS/27/0211", "13 Oct", "Shuttering plywood, 12 mm", "60 sheets", "Tower B — slab, level 2", "{84000.}"]],
      [2, ["ISS/27/0210", "12 Oct", "Concrete mixer blade", "2 nos", "Mixer 3 — SITE-MIX3", "{6400.}"]],
      [0, ["ISS/27/0209", "12 Oct", "Electrical conduit, 25 mm", "400 m", "Tower A — wiring, level 3", "{22000.}"]],
      [0, ["ISS/27/0208", "11 Oct", "Floor tile, 600 mm", "180 sq m", "Tower A — finishing, level 1", "{117000.}"]],
      [0, ["ISS/27/0207", "10 Oct", "Safety helmet", "45 nos", "Site B — common", "{11250.}"]],
    ],
  },
  "retail-transfers": {
    board: "bm:Transfers", phone: ["From → to", "Qty out", "Status"],
    stats: [["180 nos", "on the road now · 1 van"], ["2 nos", "arrived short"], ["1,120 nos", "kept outside the main warehouse"], ["24 racks", "lent to a trade fair"]],
    tabs: { All: 6, "On the road": 1, "Arrived short": 1, Done: 4 },
    rows: [
      [0, ["TRF/27/0126", "14 Oct · DC/27/0150", "Main warehouse", "→ Station Road shop", "Cotton shirt, blue, M", "To another place", "180 nos", "—", "On the road", "Receive"]],
      [1, ["TRF/27/0125", "13 Oct · DC/27/0149", "Main warehouse", "→ Lake Mall shop", "Running shoes, size 9", "To another place", "120 nos", "118 nos", "Arrived short", "Settle"]],
      [5, ["TRF/27/0124", "12 Oct · DC/27/0148", "Lake Mall shop", "→ High Street shop", "Denim jeans, 32", "To another place", "40 nos", "40 nos", "Done"]],
      [2, ["TRF/27/0123", "11 Oct · no challan", "Main warehouse", "→ Loading bay", "School bag, 30 L", "Same building", "60 nos", "60 nos", "Done"]],
      [5, ["TRF/27/0121", "9 Oct · DC/27/0146", "Main warehouse", "→ High Street shop", "Raincoat, L", "To another place", "150 nos", "150 nos", "Done"]],
      [5, ["TRF/27/0120", "8 Oct · DC/27/0145", "High Street shop", "→ Main warehouse", "Winter jacket, XL", "To another place", "35 nos", "35 nos", "Done"]],
    ],
  },
  "distribution-stock": {
    board: "bm:Overview", cur: ALL, title: "What each godown holds",
    chart: [["Main godown", 4186400], ["North godown", 2650300], ["City godown", 1874900], ["Rented godown", 918200], ["On the road", 602700], ["Returned goods", 141500]],
    cols: ["Main", "North", "City", "Rented", "On the road", "Returned"],
    items: [["Bath soap, 100 g, box of 48", "boxes", [1240, 610, 385, 200, 120, 6]], ["Washing powder, 1 kg", "nos", [5200, 2900, 1750, 0, 600, 24]], ["Tea, 250 g", "nos", [3600, 1450, 980, 0, 0, 12]], ["Biscuits, carton of 60", "cartons", [860, 420, 310, 150, 90, 4]], ["Sunflower oil, 1 L", "nos", [4100, 2250, 1320, 900, 0, 0]], ["Instant noodles, carton", "cartons", [720, 380, 265, 0, 60, 2]], ["Shampoo, 180 ml", "nos", [2350, 1100, 890, 0, 240, 18]]],
  },
  "hospital-reorder": {
    board: "bm:Reorder", phone: ["Material", "Stock on hand", "Status"], tabs: { All: 84 },
    rows: [
      [0, ["Examination gloves, medium", "CS-GLOVE-M", "42 boxes", "60 boxes", "Below reorder", "Not yet"]],
      [2, ["Normal saline, 500 ml", "CS-NS-500", "180 bottles", "400 bottles", "Below reorder", "600 bottles on order already", "—"]],
      [0, ["IV cannula, 20G", "CS-CAN-20", "310 nos", "500 nos", "Below reorder", "Not yet"]],
      [0, ["Bed sheet, white", "LN-SHEET-W", "36 nos", "50 nos", "Below reorder", "Not yet"]],
      [0, ["ECG paper roll", "CS-ECG-ROLL", "9 rolls", "15 rolls", "Below reorder", "Not yet"]],
      [8, ["Syringe, 5 ml", "CS-SYR-5", "2,600 nos", "2,000 nos", "Above level", "—"]],
      [8, ["Surgical mask, box of 50", "CS-MASK-50", "145 boxes", "80 boxes", "Above level", "—"]],
      [8, ["Hand rub, 500 ml", "CS-RUB-500", "96 bottles", "60 bottles", "Above level", "—"]],
    ],
  },
  "consulting-budgets": {
    board: "bf:Budgets", cur: ALL, phone: ["Ledger and department", "Actual", "%"],
    words: { "Power and fuel": "Travel and site visits", Wages: "Salaries", "Repairs and spares": "Software licences", "Mill line 1": "Strategy team", "Mill line 2": "Design team", Boiler: "Audit team" },
  },
  "clients-ageing": { ...ageing([["Bright Path Schools", "2% in 10, net 30", [1462300, 0, 0], 24], ["Riverside Hotels", "Net 45", [904000, 640000, 640000], 52, 18], ["Green Field Exports", "Net 30", [980000, 0, 0], 28], ["Open Door Clinic", "Net 30", [400000, 212000, 0], 36, 9], ["Lakeview Homes", "Net 21", [636000, 0, 0], 19]]), cur: ALL },
  "uae-ageing": { ...ageing([["Blue Dune Trading", "2% in 10, net 30", [1462300, 0, 0], 24], ["Creek Side Catering", "Net 45", [904000, 640000, 640000], 52, 18], ["Harbour Building Supplies", "Net 30", [980000, 0, 0], 28], ["Palm Corner Grocery", "Net 30", [400000, 212000, 0], 36, 9], ["City Tower Fit-out", "Net 21", [636000, 0, 0], 19]]), only: "aed" },
  "saudi-orders": {
    board: "bm:Orders", only: "sar", phone: ["Vendor", "Amount", "Status"],
    stats: [["{1158000}", "pending delivery"], ["1", "waits for approval"], ["{147000}", "received, not yet billed"], ["9", "closed this month"]],
    tabs: { All: 13, "To approve": 1, Open: 2, "Not billed": 1, Closed: 9 },
    rows: [
      order(0, "0287", "14 Oct", "Desert Star Cables", "Net 30", "Copper cable, 4 mm", "Electrical", "12,000 m", "—", 720000, 60, "To release", "Approve"),
      order(1, "0285", "12 Oct", "Gulf Air Parts", "Net 45", "Air filter, 600 mm", "Spare parts", "450 nos", "—", 288000, 640, "Released", "Receive"),
      order(2, "0281", "8 Oct", "Oasis Pipe Supply", "Net 30", "Water pipe, 50 mm", "Plumbing", "2,000 m", "1,000 m", 300000, 150, "Part received", "Receive"),
      order(4, "0278", "6 Oct", "Bright Coat Paints", "Net 21", "Wall paint, 20 L", "Finishing", "70 pails", "70 pails", 147000, 2100, "Received, not billed"),
      order(5, "0270", "1 Oct", "Desert Star Cables", "Net 30", "Switch board, 24 way", "Electrical", "15 nos", "15 nos", 187500, 12500, "Billed"),
      order(6, "0266", "28 Sep", "Tile Court", "Net 45", "Floor tile, 600 mm", "Finishing", "900 sq m", "900 sq m", 585000, 650, "Billed"),
    ],
  },
  "singapore-receipts": {
    board: "bm:Receipts", only: "sgd", drop: ["Lorry"], phone: ["Item", "Accepted", "Bill"],
    stats: [["21", "Receipts this month"], ["{68000}", "received, not yet billed"], ["1", "bills that differ"], ["17", "matched three ways"]],
    tabs: { All: 21, "Waiting for Quality": 1, "Not in the books yet": 1, "Not billed": 1, "Bill differs": 1, Matched: 17 },
    rows: [
      [2, ["Gate GP/27/0202", "14 Oct · PO/27/0338", "Straits Circuit Boards", "Lot CB-4410", "Control board, rev C", "Component store", "—", "500 nos", "at {960.}", "Waiting for Quality", "Not in stock yet", "Check"]],
      [3, ["MR/27/0149", "14 Oct · PO/27/0335", "Island Sensors", "Lot TS-092 · Grade A", "Temperature sensor", "Component store", "—", "1,000 nos", "{240000.} at {240.}", "Passed · A", "Matched"]],
      [5, ["MR/27/0147", "13 Oct · PO/27/0331", "Harbour Plastics", "Enclosure, small", "Main store", "—", "800 nos", "{144000.} at {180.}", "Not checked", "Differs", "Claim"]],
      [4, ["MR/27/0146", "13 Oct · PO/27/0330", "Clear Print Labels", "Label roll, 50 mm", "Packing store", "—", "400 rolls", "{68000.} at {170.}", "Not checked", "Not billed", "Bill"]],
      [1, ["MR/27/0143", "11 Oct · PO/27/0326", "Eastern Cable Works", "Power cord, 1.8 m", "Main store", "—", "1,200 nos", "{132000.} at {110.}", "Not checked", "Matched"]],
      [0, ["MR/27/0141", "10 Oct · PO/27/0322", "Island Sensors", "Display, 3.5 inch", "Component store", "—", "350 nos", "at {820.}", "Passed · A", "Not in the books yet", "Post"]],
    ],
  },
  "uk-stock": {
    board: "bm:Overview", only: "gbp", title: "What each warehouse holds",
    chart: [["Leeds warehouse", 3920500], ["Bristol warehouse", 2814300], ["Cold store", 1466000], ["On the road", 728400], ["Trade counter", 512900], ["Returned goods", 98600]],
    cols: ["Leeds", "Bristol", "Cold store", "Counter", "On the road", "Returned"],
    items: [["Olive oil, 1 L", "nos", [3200, 1850, 0, 140, 480, 6]], ["Pasta, 500 g, case of 24", "cases", [940, 610, 0, 35, 120, 2]], ["Ground coffee, 1 kg", "nos", [1650, 900, 0, 85, 0, 4]], ["Cheddar, 5 kg block", "nos", [0, 0, 420, 18, 60, 0]], ["Butter, case of 40", "cases", [0, 0, 385, 12, 45, 1]], ["Tomatoes, tin, case of 12", "cases", [1480, 1120, 0, 60, 200, 5]], ["Oat biscuits, case of 18", "cases", [760, 530, 0, 42, 0, 3]]],
  },
};

const b = await chromium.launch();
async function shoot(name, s, cur, phone) {
  const [dir, board] = s.board.split(":");
  const p = await b.newPage({ viewport: { width: 1204, height: 1400 }, deviceScaleFactor: 2 });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message.split("\n")[0]));
  await routeBoard(p, `${BOARDS}/${dir}/project`, REACT_DIR, errs);
  await p.goto(`http://board.test/${board}.dc.html`);
  await p.waitForSelector("table tbody tr");
  await p.waitForTimeout(1200);
  const spec = JSON.parse(cash(JSON.stringify(s), cur));
  const sym = CUR[cur];
  // The bar charts carry plain numbers; their money is written here so a bar always fits its figure.
  const m = (n, d = "") => cash(`{${n}${d}}`, cur);
  if (s.ageing) spec.ageing = s.ageing.map(([who, terms, a, days, late]) => ({ who, days, late, sum: a.reduce((x, y) => x + y), a, t: m(a.reduce((x, y) => x + y)), od: late ? a[1] : 0,
    texts: [who, ...(a[2] ? ["On hold"] : []), late ? `${terms} · late ${late} days on ${m(a[1])}` : terms, ...a.map((x) => (x ? m(x, ".") : "—")), "—", m(a.reduce((x, y) => x + y), "."), `${days} days`, ...(late ? ["Remind"] : [])] }));
  if (s.chart) {
    const all = s.chart.reduce((x, [, v]) => x + v, 0);
    spec.chart = s.chart.map(([w, v]) => [w, m(v), (v / s.chart[0][1]) * 100]);
    spec.say = `${s.chart[0][0]} holds the most: ${m(s.chart[0][1])} of the ${m(all)} in stock, ${Math.round((s.chart[0][1] / all) * 100)}%.`;
  }
  const left = await p.evaluate(({ spec, phone, rate, sign, inr }) => {
    const nodes = (e) => { const w = document.createTreeWalker(e, 4), o = []; let x; while ((x = w.nextNode())) if (x.data.trim() && !x.parentElement.closest(".svs-sr-only")) o.push(x); return o; };
    const board = document.querySelector(".fin-board"), bad = [];
    board.querySelectorAll(".fin-note").forEach((n) => n.remove());
    const set = (el, texts) => { const n = nodes(el); if (n.length !== texts.length) bad.push(`${texts[0]}: ${texts.length} words for ${n.length} places`); n.forEach((x, i) => { if (texts[i] !== undefined) x.data = texts[i]; }); return el; };
    const table = [...board.querySelectorAll("table")].find((t) => !t.classList.contains("svs-chart-table"));
    const heads = () => [...table.tHead.rows[0].cells];
    const rows = [...table.tBodies[0].rows];
    if (spec.rows) table.tBodies[0].replaceChildren(...spec.rows.map(([t, texts]) => set(rows[t].cloneNode(true), texts)));
    if (spec.ageing) {
      const pick = (r) => rows[r.texts.includes("On hold") ? 1 : r.late ? 3 : 0];
      table.tBodies[0].replaceChildren(...spec.ageing.map((r) => set(pick(r).cloneNode(true), r.texts)));
      table.tFoot?.remove();
      const bars = [...board.querySelectorAll(".fin-barrow")], one = bars.find((x) => x.textContent.includes("late"));
      const top = [...spec.ageing].sort((x, y) => y.sum - x.sum), max = top[0].sum;
      one.parentElement.replaceChildren(...top.map((r) => {
        const e = one.cloneNode(true); set(e, [r.late ? `${r.who} — late ${r.late} days` : r.who, r.t]);
        if (!r.late) e.querySelector(".fin-dot").style.background = "var(--success)";
        const [g, d] = e.querySelector(".fin-track").children; g.style.width = `${((r.sum - r.od) / max) * 100}%`; d.style.width = `${(r.od / max) * 100}%`;
        return e;
      }));
    }
    if (spec.stats) [...board.querySelectorAll(".fin-stat")].forEach((e, i) => { const n = nodes(e); n[0].data = spec.stats[i][0]; n[1].data = spec.stats[i][1]; n.slice(2).forEach((x) => (x.data = "")); });
    if (spec.tabs) board.querySelectorAll(".svs-strip-tabs .svs-tab").forEach((t) => { const c = t.querySelector(".svs-tab-count"), k = nodes(t)[0].data.trim(); if (k in spec.tabs) c.textContent = spec.tabs[k]; else t.remove(); });
    if (spec.chart) {
      board.querySelector(".svs-chart h2").textContent = spec.title;
      board.querySelector(".svs-chart p").textContent = spec.say;
      const one = board.querySelector(".svs-barlist-row");
      board.querySelector(".svs-barlist").replaceChildren(...spec.chart.map(([w, v, pc]) => { const e = set(one.cloneNode(true), [w, v]); e.querySelector(".svs-barlist-bar").style.width = `${pc}%`; return e; }));
      const h = table.tHead.rows[0], hc = [...h.cells], cell = rows[0].cells;
      h.replaceChildren(hc[0], ...spec.cols.map((c) => { const x = hc[1].cloneNode(true); x.textContent = c; return x; }), hc[hc.length - 1]);
      table.tBodies[0].replaceChildren(...spec.items.map(([name, unit, q]) => {
        const r = rows[0].cloneNode(false), a = cell[0].cloneNode(true), n = nodes(a); n[0].data = name; n[1].data = unit;
        const num = (t) => { const x = cell[1].cloneNode(true); x.textContent = t; return x; };
        r.append(a, ...q.map((v) => num(v ? v.toLocaleString("en-US") : "—")), num(q.reduce((x, y) => x + y).toLocaleString("en-US")));
        return r;
      }));
    }
    board.querySelector(".svs-chart-table")?.remove();
    // The board's own count under the list, the mill's ear of paddy on a tile, and a star copied onto every row.
    if (spec.rows) {
      const reg = table.closest(".svs-reg"), box = rows.map((r) => r.querySelector(".fin-tile-ic")).filter(Boolean), plain = rows.map((r) => r.querySelector('.svs-rowstar[aria-pressed="false"]')).find(Boolean);
      for (let e = reg; e && e !== board; e = e.parentElement) while (e.nextSibling) e.nextSibling.remove();
      if (spec.board === "bm:Receipts") table.querySelectorAll("tbody .fin-tile-ic").forEach((t) => t.replaceWith(box[4].cloneNode(true)));
      if (plain) [...table.tBodies[0].rows].slice(1).forEach((r) => r.querySelector('.svs-rowstar[aria-pressed="true"]')?.replaceWith(plain.cloneNode(true)));
    }
    if (spec.words) nodes(board).forEach((x) => { for (const [a, z] of Object.entries(spec.words)) x.data = x.data.replaceAll(a, z); });
    if (spec.head) nodes(table.tHead).forEach((x) => { x.data = spec.head[x.data.trim()] ?? x.data; });
    // What is still in rupees (a board's own figures that `words` kept) follows the currency too.
    if (!inr) nodes(board).forEach((x) => { x.data = x.data.replace(/₹([\d,]+)(\.\d\d)?/g, (_, n, d) => sign + (+n.replaceAll(",", "") * rate).toLocaleString("en-US", d ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 })); });
    const hide = (keep) => { const h = heads(), off = h.map((c, i) => (keep(c.textContent.trim(), c.dataset.col, i) ? -1 : i)).filter((i) => i >= 0); [...table.rows].forEach((r) => { const c = [...r.cells]; off.forEach((i) => c[i]?.remove()); }); };
    if (spec.drop?.length) hide((t) => !spec.drop.includes(t));
    if (phone) {
      board.style.width = "480px"; board.style.overflow = "hidden"; board.style.paddingInline = "18px"; board.style.boxSizing = "border-box";
      const names = spec.phone?.map((x) => spec.head?.[x] ?? x);
      if (names) hide((t, k) => names.includes(t) || names.includes(k));
      board.querySelectorAll(".svs-strip-side, .svs-strip-more, .svs-pagehead-actions, .fin-tools").forEach((e) => e.remove());
      [...(board.querySelector(".fin-stats")?.children ?? [])].slice(2).forEach((e) => e.remove());
      const grid = board.querySelector(".fin-stats"); if (grid) grid.style.gridTemplateColumns = "1fr 1fr";
      [...board.querySelectorAll(".svs-strip-tabs .svs-tab")].slice(2).forEach((e) => e.remove());
      if (spec.chart) hide((t, k, i) => i < 3 || t === "In stock");
      board.querySelectorAll("th, td").forEach((e) => { e.style.position = "static"; e.style.boxShadow = "none"; e.style.minWidth = "0"; e.style.width = "auto"; e.style.paddingInline = "8px"; });
      table.style.minWidth = "0"; table.style.width = "100%";
    }
    return { bad, mill: (board.innerText.match(/paddy|gunny|\bmill\b|\brice\b|husk|WB \d\d/gi) ?? []).join(), wide: [...board.querySelectorAll(".svs-reg, .fin-scrollx")].some((e) => e.scrollWidth > e.clientWidth + 2) };
  }, { spec, phone, rate: sym[1], sign: sym[0], inr: cur === "inr" });
  await p.waitForTimeout(300);
  const [w, h] = phone ? [480, 480] : [1204, 752];
  const file = `ind-${name}${phone ? "-phone" : ""}${cur === "usd" || s.only || !s.cur ? "" : `-${cur}`}.webp`;
  const png = await p.screenshot({ clip: { x: 0, y: 0, width: w, height: h } });
  await sharp(png).resize(phone ? 900 : 1600, phone ? 900 : 1000).webp({ quality: 80, effort: 6 }).toFile(OUT + file);
  if (left.bad.length || left.mill || errs.length || left.wide) console.log("CHECK", file, JSON.stringify(left), errs[0] ?? "");
  await p.close();
}
const jobs = [];
for (const [name, s] of Object.entries(SHOTS)) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(name)) continue;
  for (const cur of s.only ? [s.only] : (process.env.ONLY_USD ? ["usd"] : (s.cur ?? ["usd"]))) for (const phone of [false, true]) jobs.push([name, s, cur, phone]);
}
await Promise.all(Array.from({ length: 6 }, async () => { for (let j; (j = jobs.shift()); ) await shoot(...j); }));
await b.close();
