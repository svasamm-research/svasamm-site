// A guide's "product moment": one short box, placed right after the section where the reader
// meets the problem the product solves, not only at the foot of the page.
//
// Why (web-dev docs/seo-operating-plan.md, 10 Nov 2026): the rice-mill guides brought ~80 visits
// in 28 days and no demo request; the only requests came from millingo.html. Each guide had one
// product link, in the closing card, which most readers never reach.
//
// `after` is the heading of the section the box follows, word for word (the build fails if a
// heading is renamed and the box would silently vanish — tests/e2e/svasamm.spec.ts). Each line
// claims only what that guide's own closing card already says Millingo does.
// When the boxes last changed: the sitemap gives each such guide this date as its lastmod at
// least, so a resubmitted sitemap tells Google the page moved.
export const MOMENTS_CHANGED = "2026-12-15";

// `see` is the words of the link to the product page: what the reader gets, never "Explore X".
// Left out, the box says "See how <product> does it" (the food guides, which lead to the hub).
export type ProductMoment = { after: string; text: string; see?: string };

// WS-18 (15 Dec 2026, svasamm#118): the rice-mill guides brought most of the site's Google visitors
// and no demo request. A Millingo guide's box and closing card now lead with the demo request
// (a link into the contact form, which the tracker counts as "Demo CTA Click" with these words),
// and the product link says what the reader gets. WhatsApp: the guide bar carries it, and the
// floating button shows once the closing card is on screen.
export const DEMO_LABEL: Record<string, string> = { millingo: "Book a Millingo demo" };
export const SEE_DEFAULT: Record<string, string> = { millingo: "See how Millingo runs your rice mill" };

// Keyed by the article's slug (Article.slug: no ".html").
export const PRODUCT_MOMENTS: Record<string, ProductMoment> = {
  // The buyer guide (4 Dec 2026 audit): most buyer-search clicks land here, and the only Millingo box
  // was the closing card. The line says only what its "Where Millingo fits" section says.
  "best-rice-mill-software": {
    after: "The must-have checklist",
    text: "Millingo is rice mill software built for this checklist: recovery per batch, by-products booked separately, gunny-bag accounting and the CMR cycle, on one system.",
    see: "See Millingo against the checklist",
  },
  // WS-18 (15 Dec 2026): the guides that had no box. Every line below is a thing Millingo's code does
  // (svasamm-platform modules/millingo, develop): gate/arrival.go (gate sample moisture off the pass),
  // gate/delivery.go (rice due at the season's out-turn, the five return reasons), gate/rice_profile.go
  // (a season's rice profile), book/entry.go + book/sales.go + gate/cmr.CLAUDE.md (FRK blend, FRK
  // stock, report 7.1 counts blended and unblended apart, fortification a season's switch),
  // mill/mill.go + mill/stock.go (by-products as outputs, rice costed less their value).
  "cmr-out-turn-shortfall-moisture": {
    after: "What a defensible CMR record captures per lot",
    text: "Millingo takes the gate sample's moisture off each lorry's pass and works out the rice due on your paddy at the season's out-turn, 67% raw or 68% parboiled. When rice comes back it asks which rule failed: brokens, moisture, kernel, damaged grain or bags. The record this section lists is made as you work.",
    see: "See how Millingo keeps the CMR record per lot",
  },
  "broken-rice-10-percent-cmr-improved-rice": {
    after: "What a mill should do now",
    text: "Millingo lets you choose, season by season, whether your CMR rice is judged on the Grade A / Common column or the Improved Rice column, and holds the brokens limit for that choice. A season you leave on Grade A / Common keeps the limits you have always had.",
    see: "See how Millingo handles the rice profile",
  },
  "frk-blending-cmr-records": {
    after: "Records to keep for seasons when blending was required",
    text: "Millingo records each FRK blend as its own stage, keeps FRK bought and used as stock, and counts blended and unblended rice apart in report 7.1. Whether a season needs fortification is a switch on the season's rates form, so a season with no blending is not made to show any.",
    see: "See how Millingo keeps the FRK records",
  },
  "rice-mill-byproduct-accounting": {
    after: "Account for by-products as separate stock and sales",
    text: "In Millingo the by-products come out of each milling as lines of their own, each with its own stock and sale, and the rice is costed at what the paddy cost less what the by-products are worth. Your cost per quintal of rice is worked out, not guessed.",
    see: "See how Millingo books by-products",
  },
  "rice-mill-software-odisha": {
    after: "What Odisha millers need from software",
    text: "Millingo covers this list on one system: your CMR position against the paddy allotted, recovery against the figure you expect for each paddy type, by-products booked separately, moisture taken at the gate, and GST on open-market sales.",
    see: "See how Millingo runs an Odisha rice mill",
  },
  // The rice mill owner guides (25 Dec 2026, svasamm#127).
  "rice-mill-setup-cost": {
    after: "What 100 tonnes of paddy gives you",
    text: "Millingo records paddy in and rice, broken, bran and husk out for each batch, so a new mill knows its own recovery from the first week.",
    see: "See how Millingo records a batch",
  },
  "rice-mill-machines": {
    after: "After it is fitted: check it by the batch",
    text: "Millingo shows each batch's recovery against the figure you expect for that paddy type, so a machine set wrong shows up as a number.",
    see: "See how Millingo records a batch",
  },
  "weighbridge-software": {
    after: "What 100 kg a lorry costs",
    text: "In Millingo each weighment goes on one entry only, and the net weight goes straight into the purchase, the bill and the batch.",
    see: "See what Millingo does after the gate",
  },
  // The food owner guides (17 Nov 2026): each line says only what the food hub says.
  "flour-mill-business": {
    after: "Yield: what 100 kg of wheat should give you",
    text: "Svasamm One runs a flour mill's purchase, stores, payroll and books today, so stock and sales are entered once. Your grinding steps, and the yield for each lot, are set up for your mill during onboarding.",
  },
  "dal-mill-business": {
    after: "Yield: how much dal comes from 100 kg of tur",
    text: "Svasamm One runs a dal mill's purchase, stores, payroll, GST bills and books. Your oiling, resting and splitting steps, and the yield for each lot, are set up for your mill during onboarding.",
  },
  "oil-mill-business": {
    after: "Yield: oil and cake from 100 kg of mustard seed",
    text: "Svasamm One runs an oil mill's purchase, stores, payroll, GST bills and books. Your pressing steps, and the oil and cake from each lot, are set up for your mill during onboarding.",
  },
  "jaggery-plant": {
    after: "Yield: about 10 kg of jaggery from 100 kg of cane",
    text: "Svasamm One runs a jaggery plant's purchase, stores, season payroll and books, and your cane intake and boiling batches are set up for your plant during onboarding.",
  },
  "poha-mill-business": {
    after: "Yield: 65 to 70 kg of poha from 100 kg of paddy",
    text: "A poha mill starts where a rice mill starts: paddy by weight. Svasamm One runs your purchase, stores, payroll and books today. Your soak, roast and flake steps are set up for your mill during onboarding.",
  },
  "punjab-custom-milling-policy-2026-27": {
    after: "What the 90% line asks of your records",
    text: "Millingo keeps your delivered share against allotted paddy current as each lot is delivered, so you see the 90% line during the season, not after it.",
    see: "See how Millingo keeps your 90% figure",
  },
  "punjab-release-order-paddy-allotment": {
    after: "What a mill should keep per release order",
    text: "Millingo keeps linked and release-order paddy apart and your position current lorry by lorry, so each release order's figures are ready when they are asked for.",
    see: "See how Millingo keeps each release order",
  },
  "up-paddy-procurement-cmr-2026-27": {
    after: "What a UP mill should keep, agency by agency",
    text: "Millingo keeps paddy received and rice delivered per agency current as this season's paddy arrives, so what you owe each agency is one look away.",
    see: "See how Millingo keeps each agency's position",
  },
  "custom-milled-rice-cmr-process": {
    after: "Where mills lose money and fall out of compliance",
    text: "Millingo tracks out-turn lot by lot against the 67% norm, so a shortfall surfaces the day it happens instead of at reconciliation.",
    see: "See how Millingo tracks CMR out-turn",
  },
  "rice-mill-yield-recovery": {
    after: "How to measure it accurately (not guess it)",
    text: "Millingo tracks yield per lot, machine and shift as you mill — head rice, broken, bran and husk — so recovery is a measured figure, not a guess.",
    see: "See how Millingo measures recovery",
  },
  "rice-mill-accounting-software": {
    after: "Whose paddy is it?",
    text: "Millingo keeps your own paddy and rice apart from the government's, each in its own daily stock register, and books the CMR milling charge to its own income account.",
    see: "See how Millingo keeps the government's paddy apart",
  },
  "gunny-bags-cmr-state-by-state": {
    after: "What the mill records for its gunny",
    text: "Millingo counts the mill's own gunny and the government's in two pools, asks who supplies the gunny at the camp when a season opens, and writes off bags a camp never returns against the release order.",
    see: "See how Millingo counts gunny in two pools",
  },
  "gst-for-rice-mills": {
    after: "By-products: each has its own treatment",
    text: "Millingo carries the right HSN and rate per item, tells pre-packaged from loose sales, and books by-products separately, so the invoice is right the first time.",
    see: "See how Millingo sets GST on each item",
  },
};
