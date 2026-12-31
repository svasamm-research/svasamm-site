// What the laptop shows as a product page scrolls (Mithun, 31 Dec 2026, svasamm#154; components/ScreenWalk.tsx).
// `zoom` = the part to ring and move in on: left, top, width, height in % of the picture, then how close.
// ⛔ The words say only what the picture beside them shows. A new picture means reading its step again.
import { SCREENS, type Screen } from "./site";
import { screenUrl } from "./screen-currency";

export type Walk = { title: string; note: string; steps: { stop: string; h: string; p: string; screen: Screen; zoom: [number, number, number, number, number] }[] };
const mod = (id: string, caption: string): Screen => ({ src: screenUrl(`mod-${id}`), caption: `Millingo · ${caption}`, phone: screenUrl(`mod-${id}-phone`) });

export const WALKS: Record<string, Walk> = {
  millingo: {
    title: "Follow the paddy, from the gate to the books",
    note: "Millingo's screens, with a sample mill's figures.",
    steps: [
      { stop: "Gate", h: "The lorry is weighed at the gate", p: "The weight comes up beside the lorry's number and its slip. You see what is in the yard and which lorry has waited longest.", screen: mod("gate", "lorries at the gate"), zoom: [1.5, 23, 27, 22, 1.7] },
      { stop: "Quality", h: "The bench decides the deduction", p: "Moisture and dust are read once. The butta is worked out from them, load by load, and a failed load is stopped.", screen: mod("quality", "inspections at the bench"), zoom: [62, 29, 27, 69, 1.36] },
      { stop: "Milling", h: "What went in must come out", p: "Rice, brokens, bran, husk and wastage are weighed against what the batch should have given. A loss shows on that batch, not at the year's end.", screen: mod("production", "one batch, expected against weighed"), zoom: [1.5, 46, 97, 22, 1] },
      { stop: "Government rice", h: "What you still owe the government", p: "Paddy taken in, rice the depot has accepted, and the rice still to deliver, with the days left.", screen: mod("cmr", "CMR owed to the government"), zoom: [1.5, 16, 56, 34, 1.5] },
      { stop: "Books", h: "The money, from the same entries", p: "Cash, what customers owe, what you owe vendors and the GST that is due. Nobody types it a second time.", screen: mod("accounts", "the accountant's morning"), zoom: [1.5, 19, 58, 31, 1.45] },
    ],
  },
  erp: {
    title: "Follow one order through the factory",
    note: "Svasamm One's screens, with a sample factory's figures.",
    steps: [
      { stop: "Order", h: "The order goes to the vendor", p: "Every purchase order in one list: what waits for approval, what is still to come, and what came but is not billed.", screen: SCREENS.materialsOrders, zoom: [20, 9, 77, 15, 1.25] },
      { stop: "Goods in", h: "The bill must match the goods", p: "Order, goods received and the vendor's bill are matched. The one that differs is marked, before anybody pays it.", screen: SCREENS.materialsGrn, zoom: [20.5, 51, 77, 12, 1.25] },
      { stop: "Stock", h: "Every store, on one page", p: "What lies in each warehouse, item by item, and the total you own.", screen: SCREENS.materialsByWarehouse, zoom: [20, 17, 74, 80, 1.15] },
      { stop: "Reorder", h: "You hear before it runs out", p: "An item that falls below its level is marked, with the indent already raised for it.", screen: SCREENS.materialsReorder, zoom: [20.5, 28, 76, 10, 1.3] },
      { stop: "Money", h: "Who owes you, and for how long", p: "Every customer's dues by age, so you call the oldest one first.", screen: SCREENS.financeAgeing, zoom: [20, 13, 77, 30, 1.25] },
    ],
  },
  hrms: {
    title: "Follow one month, from the shift to the salary",
    note: "Svasamm People's screens, with a sample firm's figures.",
    steps: [
      { stop: "Shift", h: "Everybody has a shift", p: "Who works which shift, and from what date.", screen: SCREENS.peopleShifts, zoom: [42, 18, 52, 78, 1.3] },
      { stop: "Attendance", h: "The month fills itself in", p: "Present, absent, half day, leave and holiday, for each person and each day, with the days to be paid at the end of the row.", screen: SCREENS.peopleAttendance, zoom: [20, 34, 78, 63, 1.2] },
      { stop: "Month end", h: "What must be settled first", p: "A missing salary or a correction still waiting is listed before the run, not found after it.", screen: SCREENS.peopleMonthEnd, zoom: [20, 26, 55, 34, 1.4] },
      { stop: "Payroll", h: "The salary comes out of it", p: "Gross, deductions and net for every person. Someone who cannot be paid yet is marked, with the reason.", screen: SCREENS.peoplePayrollRun, zoom: [20, 13, 77, 16, 1.25] },
    ],
  },
  "manufacturing-erp-software": {
    title: "Follow one material through the factory",
    note: "Svasamm One's screens, with a sample factory's figures.",
    steps: [
      { stop: "Stock", h: "Every store, on one page", p: "What lies in each warehouse, item by item, and the total you own.", screen: SCREENS.materialsByWarehouse, zoom: [20, 17, 74, 80, 1.15] },
      { stop: "Shift", h: "The people who will use it", p: "Who works which shift, and from what date.", screen: SCREENS.peopleShifts, zoom: [42, 18, 52, 78, 1.3] },
      { stop: "Money", h: "Who owes you, and for how long", p: "Every customer's dues by age, so you call the oldest one first.", screen: SCREENS.financeAgeing, zoom: [20, 13, 77, 30, 1.25] },
    ],
  },
};
