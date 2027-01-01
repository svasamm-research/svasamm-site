// Phone app, WhatsApp, e-invoice and Tally (Mithun, 26 Dec 2026, 20:42: the site must show them). They are in every plan and
// the platform's plan has a release for each, but none works yet, so each is shown WITH the version it starts in, the
// way he approved for the WhatsApp counts. ⛔ Never "available now" before it is: a mill that must e-invoice would buy on it.
// WHEN ONE GOES LIVE (production, not UAT): set its `from` to "" here; the line disappears everywhere. A date that slips
// is changed here too. Rows: phone #2898 #3605 #3606 · e-invoice #3600 · WhatsApp #3601 · Tally file #3609 (a live Tally
// link, #3614, has no release: do not say it). llms.txt says the same by hand.
export type NextFeature = { id: string; icon: string; name: string; body: string; feature: string; from: string };

export const MILLINGO_NEXT: NextFeature[] = [
  { id: "phone", icon: "ph-device-mobile", name: "Phone app", body: "The owner approves and sees the day's figures. Sales and purchase staff enter orders from the field.", feature: "Phone app for the owner, sales, purchase and staff", from: "0.18.0" },
  { id: "whatsapp", icon: "ph-chat-circle-dots", name: "WhatsApp", body: "Send an order, bill, challan or invoice from its own page.", feature: "Orders, bills and invoices sent on WhatsApp", from: "0.18.0" },
  { id: "tally", icon: "ph-book-open", name: "Tally", body: "Vouchers and ledgers as a file for Tally, in your accountant's own ledger names.", feature: "Vouchers and ledgers to Tally, as a file", from: "0.19.0" },
  { id: "einvoice", icon: "ph-file-text", name: "E-invoice", body: "Raised from the invoice itself, with no second typing on the portal.", feature: "E-invoice raised from the invoice itself", from: "0.20.0" },
];

// Versions read from the platform's milestones, 31 Dec 2026: "The phone app and WhatsApp start with version 0.18.0, Tally with 0.19.0 and e-invoice with 0.20.0."
const SAID: Record<string, string> = { phone: "the phone app", whatsapp: "WhatsApp", einvoice: "e-invoice", tally: "Tally" };
const and = (l: string[]) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`);
const groups = [...new Set(MILLINGO_NEXT.map((x) => x.from).filter(Boolean))].map((v) => [v, and(MILLINGO_NEXT.filter((x) => x.from === v).map((x) => SAID[x.id]))]);
const starts = and(groups.map(([v, names], i) => (i ? `${names} with ${v}` : `${names} ${names.includes(" and ") ? "start" : "starts"} with version ${v}`)));
const STARTS = starts && ` ${starts[0].toUpperCase()}${starts.slice(1)}.`;
export const NEXT_LINE = `In every plan.${STARTS}`;
export const NEXT_FAQ = {
  q: "Does Millingo have a phone app, WhatsApp, e-invoice and Tally?",
  a: `Yes, all four are part of every plan.${STARTS} Tell us which one you need first, and we will show you where it stands in the walkthrough.`,
};
