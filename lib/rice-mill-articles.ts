// Hand-authored rice-mill articles that have no .dc.html prototype (the extractor is gone;
// lib/articles.ts is the frozen generated set). New Millingo cluster content lives here and is
// merged in lib/article-registry.ts — same pattern as lib/digital-articles.ts. Shaped to `Article`.
import type { Article } from "./types";
import { plainLinks } from "./outside-india";

const RAW_ARTICLES: Article[] = [
  {
    slug: "punjab-custom-milling-policy-2026-27",
    type: "guide",
    parentProduct: "millingo",
    eyebrow: "Punjab · KMS 2026-27",
    title: "Punjab Custom Milling Policy 2026-27: What Changed for Rice Millers",
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · 8 October 2026",
    intro:
      "Punjab's cabinet approved the Custom Milling Policy for Kharif 2026-27 on 5 September 2026. The change most millers will feel: a mill that has delivered 90% of the rice due from its 2025-26 paddy can take fresh paddy this season, instead of first clearing every last tonne. Here is what changed, why the state did it, and what it asks of a mill's own records.",
    sections: [
      {
        type: "p",
        h: "What the cabinet approved",
        text: "On 5 September 2026 the Punjab cabinet approved three policies for the 2026-27 paddy season together: the Punjab Custom Milling Policy for Kharif 2026-27, the Punjab Foodgrains Transportation Policy 2027, and the Punjab Foodgrains Labour & Cartage Policy 2027. The milling policy is the one that decides which mills get paddy, and on what terms.",
      },
      {
        type: "p",
        h: "The 90% rule",
        text: "Under the new policy, **millers who have delivered up to 90% of the rice from the paddy allotted to them in 2025-26 are eligible to receive fresh paddy** for milling. Before, a mill had to finish last season's delivery first. The reason is storage: the **state's 280 LMT of foodgrain storage was reported full**, so rice from 2025-26 could not move out fast enough for mills to clear their dues on time.",
      },
      {
        type: "table",
        h: "The numbers behind it",
        cols: ["", "Figure", "Source"],
        rows: [
          ["Punjab's foodgrain storage", "280 LMT, reported full", "The Tribune, 5 Sep 2026"],
          ["2025-26 rice delivery deadline", "Extended to 31 Oct 2026 (normally 31 March)", "The Tribune, 5 Sep 2026"],
          ["2025-26 CMR due", "105.64 LMT", "The Tribune, 3 Oct 2026"],
          ["2025-26 CMR delivered by end-September", "99.50 LMT — 94%", "The Tribune, 3 Oct 2026"],
          ["2026-27 paddy procurement target", "About 180 LMT of 185 LMT produced", "The Tribune, 5 Sep 2026"],
          ["Peak paddy arrivals", "Expected around 10 October", "The Tribune, 3 Oct 2026"],
        ],
      },
      {
        type: "p",
        h: "How paddy reaches a mill in Punjab",
        text: "Paddy is bought in the mandis by the state agencies — Pungrain, Markfed, Punsup and the Punjab State Warehousing Corporation — and stored at eligible rice mills for custom milling. Allotment is online: since the 2024-25 policy, mills are linked to mandis on the state's portal and paddy is allotted under the release-order (RO) scheme. Miller registration and FRK letters run through the Anaaj Kharid portal, and the movement of grain is monitored through Anaaj Kharid, the Vaahan application and vehicle tracking.",
      },
      {
        type: "note",
        text: "This is a summary of the government's announcements and of reporting on them, dated above. The policy text itself is the Department of Food, Civil Supplies & Consumer Affairs, Punjab's — read the current notification before acting on any figure here.",
      },
      {
        type: "list",
        h: "What the 90% line asks of your records",
        items: [
          { b: "Per allotment, per agency", t: "— paddy received, rice due at the out-turn ratio, rice delivered and accepted, and the share delivered." },
          { b: "The date of each delivery", t: "— 31 October 2026 is the extended deadline for 2025-26 rice." },
          { b: "Two seasons side by side", t: "— 2025-26 rice still owed while 2026-27 paddy is arriving, stacked and counted separately." },
          { b: "FRK", t: "— the fortified rice kernels blended into each delivery, against the letters issued on the portal." },
        ],
      },
      {
        type: "p",
        h: "Why a mill should know its own figure",
        text: "**Eligibility for fresh paddy now turns on one number**: how much of last season's rice you have delivered. The portal will tell you that figure eventually. A mill that keeps its own book of every allotment and delivery knows it first — which lots are still pending, how many tonnes stand between it and 90%, and whether the rice that is ready can be delivered before the deadline.",
      },
      {
        type: "p",
        h: "Where Millingo fits",
        text: "Millingo keeps a mill's own record of the CMR cycle: each allotment, the paddy received against it, the rice delivered, and the out-turn against the norm, lot by lot. It does not replace Anaaj Kharid, and it does not file anything on the portal — the portal remains the government's record. Millingo is the mill's own book, so the 90% figure, the pending lots and the deadline are in front of you before anyone asks.",
      },
      {
        type: "list",
        h: "Sources",
        items: [
          { b: "The Tribune, 5 September 2026", t: "— “Punjab's new policy for millers: Deliver 90% rice from 2025-26, be eligible for fresh paddy batch”. [Read the report](https://www.tribuneindia.com/news/punjab/punjabs-new-policy-for-millers-deliver-90-rice-from-2025-26-be-eligible-for-fresh-paddy-batch/)" },
          { b: "The Tribune, 3 October 2026", t: "— “Punjab CM Bhagwant Mann seeks urgent clearance of stocks ahead of paddy arrivals”. [Read the report](https://www.tribuneindia.com/news/punjab/punjab-cm-bhagwant-mann-seeks-urgent-clearance-of-stocks-ahead-of-paddy-arrivals/)" },
          { b: "The Tribune, 9 October 2024", t: "— “Cabinet gives nod to online allocation of paddy to millers” (the 2024-25 policy). [Read the report](https://www.tribuneindia.com/news/punjab/cabinet-gives-nod-to-online-allocation-of-paddy-to-millers)" },
          { b: "The Tribune, 29 July 2022", t: "— “Punjab cabinet nod to tech-driven rice milling policy” (agencies and monitoring). [Read the report](https://www.tribuneindia.com/news/punjab/punjab-cabinet-nod-to-tech-driven-rice-milling-policy-416571)" },
          { b: "anaajkharid.in", t: "— Punjab's procurement portal: miller registration and FRK letters. [Open the portal](https://anaajkharid.in/)" },
        ],
      },
    ],
    faqs: [
      {
        q: "What is Punjab's 90% rule for rice millers in 2026-27?",
        a: "Under the Punjab Custom Milling Policy for Kharif 2026-27, approved on 5 September 2026, a miller who has delivered up to 90% of the rice due from the paddy allotted in 2025-26 is eligible to receive fresh paddy for milling.",
      },
      {
        q: "What is the deadline for delivering 2025-26 custom milled rice in Punjab?",
        a: "It was extended to 31 October 2026, from the usual 31 March, because the state's foodgrain storage was full.",
      },
      {
        q: "How is paddy allotted to rice mills in Punjab?",
        a: "Online. Mills are linked to mandis on the state's portal and paddy is allotted under the release-order (RO) scheme; miller registration and FRK letters run through the Anaaj Kharid portal.",
      },
      {
        q: "Does Millingo connect to the Anaaj Kharid portal?",
        a: "No. Anaaj Kharid remains the government's record. Millingo is the mill's own book of allotments, deliveries and out-turn, so the mill knows where it stands before the portal or an inspector tells it.",
      },
    ],
    related: [
      { title: "Custom Milled Rice (CMR): the complete process", href: "Guide-CMR.dc.html" },
      { title: "Why CMR out-turn drops below 67%", href: "/pages/cmr-out-turn-shortfall-moisture.html" },
      { title: "Release orders in Punjab", href: "/pages/punjab-release-order-paddy-allotment.html" },
      { title: "Millingo — rice-mill ERP", href: "Millingo.dc.html" },
    ],
    cta: {
      title: "Where does your mill stand against 90%?",
      body: "Tell us your 2025-26 allotments and deliveries and we will walk through where you stand, and how Millingo keeps that figure current as you deliver. Free, no obligation.",
      productHref: "Millingo.dc.html",
      productLabel: "Explore Millingo",
    },
    seo: {
      metaTitle: "Punjab Custom Milling Policy 2026-27: What Changed | Millingo",
      metaDescription:
        "Punjab's 2026-27 milling policy lets mills that delivered 90% of 2025-26 rice take fresh paddy. The rule, the deadline, the figures, and what to track.",
      canonical: "https://svasamm.com/pages/punjab-custom-milling-policy-2026-27.html",
      ogType: "article",
      ogTitle: "Punjab Custom Milling Policy 2026-27: the 90% rule for millers",
      ogDescription:
        "What Punjab's 2026-27 custom milling policy changed, why storage forced it, and what a mill should track to stay eligible for fresh paddy.",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Punjab Custom Milling Policy 2026-27: What Changed for Rice Millers",
        description:
          "Punjab's 2026-27 custom milling policy, the 90% delivery rule for fresh paddy, the extended 2025-26 deadline, and what a mill should track.",
        author: {
          "@type": "Person",
          name: "Mithun K. Singh",
          jobTitle: "Co-Founder",
          worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" },
        },
        publisher: { "@type": "Organization", name: "Svasamm" },
        datePublished: "2026-10-08",
        dateModified: "2026-10-08",
        mainEntityOfPage: "https://svasamm.com/pages/punjab-custom-milling-policy-2026-27.html",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
          { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
          { "@type": "ListItem", position: 3, name: "Punjab Custom Milling Policy 2026-27", item: "https://svasamm.com/pages/punjab-custom-milling-policy-2026-27.html" },
        ],
      },
    ],
  },
  {
    slug: "cmr-out-turn-shortfall-moisture",
    type: "guide",
    parentProduct: "millingo",
    eyebrow: "Rice Mill Guide",
    title:
      "Why CMR Out-Turn Drops Below 67%: Moisture, Drying & Defending the Shortfall",
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · 28 July 2026",
    intro:
      "A miller under CMR must return 67 kg of raw rice (or 68 kg parboiled) for every 100 kg of paddy — the prescribed out-turn ratio. When paddy arrives wet, above the 17% moisture limit, drying it down for milling removes weight, so the actual out-turn can fall toward 62%. That gap is what triggers a shortfall notice — and this guide explains why it happens and how to defend it with data.",
    sections: [
      {
        type: "p",
        h: "The out-turn ratio is a hard line",
        text: "Under Custom Milled Rice (CMR), the paddy isn't yours — a state agency or FCI hands it to you to mill and you return the rice. The out-turn ratio (OTR) fixes how much: 67% for raw rice, 68% for parboiled. Return less and, on paper, you owe the shortfall — regardless of why it happened.",
      },
      {
        type: "p",
        h: "Why moisture quietly eats your out-turn",
        text: "**The prescribed moisture limit for paddy is 17%**. But paddy — especially in a wet kharif — often arrives at 22–27% moisture, and has to be dried down to roughly 13% before it can be milled. That drying removes water weight the OTR never accounted for. The physics is simple: wetter paddy in means less rice weight out, and the out-turn slips from 67% toward the low 60s.",
      },
      {
        type: "note",
        text: "Moisture limits and out-turn rates are re-notified each marketing season and can differ by state and paddy grade — always work from the current KMS notification, and treat any single out-turn figure as indicative, not a fixed rule.",
      },
      {
        type: "p",
        h: "How the gap becomes a dispute",
        text: "**This is where millers get hurt.** The agency sees a number below the OTR and issues a shortfall notice. You know the real cause was moisture, not diversion — but “I dried wet paddy” is hard to prove after the fact without the intake readings, the drying record and the milled output tied together, batch by batch. A verbal explanation rarely wins against a spreadsheet that only shows the shortfall.",
      },
      {
        type: "p",
        h: "The fix isn't more milling — it's evidence",
        text: "You can't change the physics of wet paddy. **What you can change is whether you can prove what happened.** The millers who defend shortfalls successfully are the ones who can show, per lot: the moisture at intake, what it was dried to before milling, the paddy-in and rice-out for that batch, and the resulting out-turn next to the norm. With that trail, a shortfall stops being an accusation and becomes an accounting fact you can stand behind.",
      },
      {
        type: "list",
        h: "What a defensible CMR record captures per lot",
        items: [
          {
            b: "Moisture at intake",
            t: "— dated, at the gate, before anything else.",
          },
          {
            b: "Drying step",
            t: "— what the lot was brought down to before milling.",
          },
          {
            b: "Paddy in / rice out",
            t: "— the actual weights for that specific batch.",
          },
          {
            b: "Out-turn vs norm",
            t: "— computed against the 67% / 68% obligation, automatically.",
          },
        ],
      },
      {
        type: "p",
        h: "How Millingo helps here",
        text: "Millingo is built for the CMR world, so it records moisture at intake, the drying step and the paddy-in/rice-out for every lot, then computes out-turn against the norm automatically. When a shortfall notice arrives, you're not reconstructing months of registers — you have the batch-level evidence ready. Millingo doesn't change your yield; it gives you the record to explain and defend it.",
      },
    ],
    faqs: [
      {
        q: "What is the out-turn ratio for CMR?",
        a: "67% for raw rice and 68% for parboiled rice, per 100 kg of paddy — the rice a miller must return to the government agency. Rates are re-notified each season and can vary by state.",
      },
      {
        q: "Why does CMR out-turn fall below 67%?",
        a: "Most often, high paddy moisture. Paddy above the 17% limit — often 22–27% in a wet season — must be dried to about 13% before milling, and that lost water weight pulls the out-turn down toward the low 60s.",
      },
      {
        q: "Can a miller claim a shortfall due to moisture?",
        a: "Millers do attribute shortfalls to moisture drying, but the claim holds only with evidence: dated intake moisture, the drying record, and batch-level paddy-in/rice-out. Without that trail it is hard to defend.",
      },
      {
        q: "How do I avoid CMR shortfall penalties?",
        a: "You cannot change wet-paddy physics, but you can keep a defensible, lot-level record — intake moisture, drying and out-turn against the norm — so a shortfall is documented and explainable rather than assumed to be diversion.",
      },
    ],
    related: [
      {
        title: "Custom Milled Rice (CMR): the complete process",
        href: "Guide-CMR.dc.html",
      },
      {
        title: "How to calculate rice-mill yield & milling recovery",
        href: "Guide-YieldRecovery.dc.html",
      },
      { title: "Millingo — rice-mill ERP", href: "Millingo.dc.html" },
    ],
    cta: {
      title: "Get a free out-turn shortfall review",
      body: "Tell us where your out-turn is landing and we'll walk through what's driving the shortfall — moisture, drying, variety — and how Millingo records moisture and per-lot out-turn as you work, so you can defend a notice with batch-level evidence. Free, no obligation.",
      productHref: "Millingo.dc.html",
      productLabel: "Explore Millingo",
    },
    seo: {
      metaTitle:
        "Why CMR Out-Turn Drops Below 67%: Moisture and Shortfall | Millingo",
      metaDescription:
        "High paddy moisture drives CMR out-turn below the 67% norm and triggers shortfall notices. Why it happens — and how to document and defend the shortfall with data.",
      canonical:
        "https://svasamm.com/pages/cmr-out-turn-shortfall-moisture.html",
      ogType: "article",
      ogTitle: "Why CMR Out-Turn Drops Below 67% — Moisture & the Shortfall",
      ogDescription:
        "How high paddy moisture lowers your CMR out-turn, why it becomes a shortfall dispute, and how to defend it with a lot-level record.",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline:
          "Why CMR Out-Turn Drops Below 67%: Moisture, Drying & Defending the Shortfall",
        description:
          "Why high paddy moisture lowers CMR out-turn below the 67% norm, and how to document and defend the shortfall.",
        author: {
          "@type": "Person",
          name: "Mithun K. Singh",
          jobTitle: "Co-Founder",
          worksFor: {
            "@type": "Organization",
            name: "Svasamm Research Pvt Ltd",
          },
        },
        publisher: { "@type": "Organization", name: "Svasamm" },
        datePublished: "2026-07-28",
        dateModified: "2026-07-28",
        mainEntityOfPage:
          "https://svasamm.com/pages/cmr-out-turn-shortfall-moisture.html",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://svasamm.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Millingo - Rice Mill ERP",
            item: "https://svasamm.com/pages/millingo.html",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "CMR Out-Turn & Shortfall",
            item: "https://svasamm.com/pages/cmr-out-turn-shortfall-moisture.html",
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the out-turn ratio for CMR?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "67% for raw rice and 68% for parboiled rice, per 100 kg of paddy, re-notified each season and varying by state.",
            },
          },
          {
            "@type": "Question",
            name: "Why does CMR out-turn fall below 67%?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most often high paddy moisture: paddy above the 17% limit must be dried to about 13% before milling, and the lost water weight pulls out-turn down toward the low 60s.",
            },
          },
          {
            "@type": "Question",
            name: "Can a miller claim a shortfall due to moisture?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, but only with evidence — dated intake moisture, the drying record, and batch-level paddy-in/rice-out. Without that trail it is hard to defend.",
            },
          },
          {
            "@type": "Question",
            name: "How do I avoid CMR shortfall penalties?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Keep a defensible lot-level record — intake moisture, drying and out-turn against the norm — so a shortfall is documented and explainable rather than assumed to be diversion.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "up-paddy-procurement-cmr-2026-27",
    type: "guide",
    parentProduct: "millingo",
    eyebrow: "Uttar Pradesh · KMS 2026-27",
    title: "Uttar Pradesh Paddy Procurement and CMR 2026-27: Dates, Agencies and What the Mill Must Keep",
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · 14 October 2026 · Updated 30 November 2026",
    intro:
      "The MSP of paddy for 2026-27 in Uttar Pradesh is ₹2,441 a quintal for common paddy and ₹2,461 for Grade A, as fixed by the Union Cabinet (PIB). Uttar Pradesh's cabinet approved the paddy procurement policy for Kharif Marketing Season 2026-27 in early October, with buying in western UP opening this month and eastern UP from 1 November. For a mill doing custom milling, the season is set by four facts — the price, the windows, the agencies and the bags — and decided by one record: how much of the state's paddy it holds, and how much rice it still owes. Here is what has been announced, with sources, and what is not yet published.",
    sections: [
      // MSP (23 Nov 2026, for the search "msp of paddy 2026-27 in up"): PIB, "Cabinet approves Minimum
      // Support Prices (MSP) for Kharif Crops for Marketing Season 2026-27" (PRID 2260617/2260618), table rows
      // Paddy Common ₹2,441 and Paddy Grade 'A' ₹2,461 a quintal; the same ₹2,441 in PIB's PM-AASHA note.
      // Cross-checked: the previous year's ₹2,369 / ₹2,389 (PIB PRID 2131983) is what this page already cited.
      // MSP is set by the Union government on CACP's recommendation and is the same in every state.
      {
        type: "p",
        h: "Paddy MSP in Uttar Pradesh for 2026-27",
        text: "The minimum support price for paddy in Kharif Marketing Season 2026-27 is ₹2,441 a quintal for common paddy and ₹2,461 a quintal for Grade A, ₹72 more than the ₹2,369 and ₹2,389 of 2025-26. The Union Cabinet fixed these on the recommendation of the Commission for Agricultural Costs and Prices, and they are the same in Uttar Pradesh as in every other state. UP's agencies buy from registered farmers at this price at their purchase centres; the paddy then goes to mills for custom milling, and the rice comes back as CMR.",
      },
      {
        type: "table",
        h: "What has been announced for 2026-27",
        cols: ["", "2026-27", "Source"],
        rows: [
          ["Paddy MSP — common / Grade A", "₹2,441 / ₹2,461 a quintal (₹72 more than 2025-26)", "Union Cabinet (CCEA), PIB release, May 2026"],
          ["Buying in western UP", "From mid-October 2026 (reported as 12 and as 15 Oct) to 15 Feb 2027", "Kisan India, UNI, 9 Oct 2026"],
          ["Buying in eastern UP", "1 Nov 2026 to 28 Feb 2027", "Kisan India, UNI, 9 Oct 2026"],
          ["Target", "65 lakh tonnes, at about 4,500 centres (62 lakh tonnes bought last season)", "Kisan India 9 Oct; Whalesbook 13 Oct 2026"],
          ["Buying agencies", "PCF, PCU, UPSS, Mandi Parishad, FPOs, FPCs, NCCF and NAFED", "Kisan India, 9 Oct 2026"],
          ["Farmer payment", "Through PFMS, reported within 48 hours; AgriStack Farmer ID avoids a second registration", "Whalesbook, 13 Oct 2026"],
          ["Bags", "₹200 crore sanctioned for 40,000 bales of jute bags for procurement and CMR", "Patrika, 23 Aug 2026"],
        ],
      },
      {
        type: "note",
        text: "Two figures disagree in the reporting: the western UP start date (12 or 15 October) and the target (65 lakh tonnes in state reports, a lower central figure elsewhere). **The government order on fcs.up.gov.in is the authority** — read it before acting on either.",
      },
      {
        type: "p",
        h: "Paddy registration in UP for 2026-27",
        text: "UP's agencies buy paddy at the MSP from registered farmers, and farmer registration runs through fcs.up.gov.in. For 2026-27 it was reported on 13 October 2026 that an AgriStack Farmer ID avoids a second registration, and that payment goes through PFMS within 48 hours. The registration dates and documents are not on this page, so read the government order on fcs.up.gov.in before relying on either.",
      },
      {
        type: "list",
        h: "Not yet published for 2026-27 (14 October 2026)",
        items: [
          { b: "The milling charge and delivery incentive", t: "— in 2025-26 a reported ₹35 a quintal for rice at the named depot within 15 days, ₹30 within 25 days (one secondary source)." },
          { b: "The out-turn, FRK and delivery depot", t: "— which depot, FCI's or the state's, and the blending terms for fortified rice." },
          { b: "Security from millers and the CMR deadline", t: "— the bank guarantee or other security, and the last date for delivery." },
        ],
      },
      {
        type: "p",
        h: "What changed from 2025-26",
        text: "Last season's policy, approved on 26 September 2025, bought at ₹2,369 and ₹2,389 through six agencies including FCI and the Food Department's own marketing wing, at about 3,300 centres against a 60 lakh tonne target. This season the list is eight agencies, with farmer producer organisations, NCCF and NAFED in and FCI and the marketing wing not named; the centres rise to about 4,500. **More agencies means a mill may hold the state's paddy for more than one of them in the same season** — each with its own account to settle.",
      },
      {
        type: "list",
        h: "What a UP mill should keep, agency by agency",
        items: [
          { b: "Paddy received per agency and per centre", t: "— each lot's weight and moisture at the mill gate, against what the centre dispatched." },
          { b: "Rice owed per agency", t: "— paddy received times the out-turn the order fixes, less rice already accepted at the depot." },
          { b: "Bags in and bags out", t: "— the state's jute bags are counted separately from the mill's own stock." },
          { b: "Two seasons apart", t: "— 2025-26 rice still owed kept separate from 2026-27 paddy arriving." },
          { b: "Delivery dates", t: "— if the 2025-26 pattern holds, the day a lot reaches the depot decides the incentive it earns." },
        ],
      },
      {
        type: "p",
        h: "Where the portal stops and your books start",
        text: "Farmer registration and procurement run through fcs.up.gov.in, and payments through PFMS. That is the government's record of what it bought. The mill's own record is what it holds and owes — per agency, per season, per bag — and that is the record an officer asks for at the end of the season.",
      },
    ],
    faqs: [
      { q: "When does paddy procurement start in UP in 2026-27?", a: "In western UP from mid-October 2026 (reported as 12 and 15 October) to 15 February 2027; in eastern UP from 1 November 2026 to 28 February 2027." },
      { q: "What is the paddy MSP for 2026-27?", a: "₹2,441 a quintal for common paddy and ₹2,461 for Grade A, ₹72 more than in 2025-26." },
      { q: "How do farmers register for paddy procurement in UP in 2026-27?", a: "Farmer registration runs through fcs.up.gov.in, and UP's agencies buy at the MSP from registered farmers. It was reported on 13 October 2026 that an AgriStack Farmer ID avoids a second registration. Read the government order on fcs.up.gov.in for the dates." },
      { q: "Which agencies buy paddy in UP in 2026-27?", a: "PCF, PCU, UPSS, Mandi Parishad, farmer producer organisations and companies, NCCF and NAFED, as reported on 9 October 2026." },
      { q: "What is the milling charge for CMR in UP for 2026-27?", a: "Not published as of 14 October 2026. Read the government order on fcs.up.gov.in." },
    ],
    related: [
      { title: "Rice-mill software for Uttar Pradesh", href: "/pages/rice-mill-software-uttar-pradesh.html" },
      { title: "Custom Milled Rice (CMR): the complete process", href: "Guide-CMR.dc.html" },
      { title: "Millingo — rice-mill ERP", href: "Millingo.dc.html" },
    ],
    cta: {
      title: "What does your mill owe, agency by agency?",
      body: "Send last season's paddy received and rice delivered per agency — we will show you your position and how Millingo keeps it current as this season's paddy arrives. Free, no obligation.",
      productHref: "Millingo.dc.html",
      productLabel: "Explore Millingo",
    },
    seo: {
      metaTitle: "MSP of Paddy 2026-27 in UP: ₹2,441, Dates and CMR",
      metaDescription:
        "MSP of paddy 2026-27 in UP: ₹2,441 common, ₹2,461 Grade A a quintal (PIB). Buying windows, agencies, farmer registration and what a CMR mill keeps.",
      canonical: "https://svasamm.com/pages/up-paddy-procurement-cmr-2026-27.html",
      ogType: "article",
      ogTitle: "UP paddy procurement and CMR 2026-27, for rice millers",
      ogDescription:
        "Dates, agencies, MSP and bags for UP's 2026-27 season, what is not yet published, and the records a CMR mill should keep.",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Uttar Pradesh Paddy Procurement and CMR 2026-27: Dates, Agencies and What the Mill Must Keep",
        description:
          "UP's 2026-27 paddy procurement — MSP, windows, agencies, bags — what is not yet published, and the records a CMR mill should keep.",
        author: {
          "@type": "Person",
          name: "Mithun K. Singh",
          jobTitle: "Co-Founder",
          worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" },
        },
        publisher: { "@type": "Organization", name: "Svasamm" },
        datePublished: "2026-10-14",
        dateModified: "2026-11-30",
        mainEntityOfPage: "https://svasamm.com/pages/up-paddy-procurement-cmr-2026-27.html",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
          { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
          { "@type": "ListItem", position: 3, name: "UP paddy procurement and CMR 2026-27", item: "https://svasamm.com/pages/up-paddy-procurement-cmr-2026-27.html" },
        ],
      },
    ],
  },
  {
    slug: "punjab-release-order-paddy-allotment",
    type: "guide",
    parentProduct: "millingo",
    eyebrow: "Punjab · KMS 2026-27",
    title: "Release Orders in Punjab: How Paddy Reaches a Mill Beyond Its Own Mandi",
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · 14 October 2026",
    intro:
      "A Punjab rice mill gets government paddy two ways: its own linked share from the mandis it is attached to, and extra paddy lifted under a release order — the department's permission to take paddy from somewhere else. With 2025-26 rice still being delivered and the 2026-27 crop arriving, which of the two a mill is working on, and against which season, is the record that decides its next allotment. Here is how release orders have worked, with each rule dated, because the 2026-27 terms are not yet public.",
    sections: [
      {
        type: "p",
        h: "Linked paddy and release-order paddy",
        text: "Each season a mill is linked online to mandis, and the paddy bought there by the state agencies — Pungrain, Markfed, Punsup and the Punjab State Warehousing Corporation — is stored at the mill for custom milling. That linked share is the mill's own entitlement. **A release order (RO) lets a mill lift further paddy, often from another mandi or district, for a per-tonne fee.** District officers are expected to supply mills in their own area first and only then consider release orders that send paddy to mills elsewhere.",
      },
      {
        type: "table",
        h: "What has been reported, year by year",
        cols: ["Season", "What changed", "Source"],
        rows: [
          ["2018-19", "Free paddy decided by last season's performance; 5% bank guarantee on the paddy's cost; small mills up to 5,000 t exempt from the guarantee", "The Tribune, 31 Aug 2018; Hindustan Times, 26 Sep 2018"],
          ["2020-21", "Allotment, RO applications, the RO fee and security deposits moved onto the online portal", "Global Agriculture report"],
          ["2024-25", "Mills linked to mandis online and paddy allotted under the RO scheme; RO fee cut from ₹75 to ₹15 a tonne; a lien on land records replaced the bank guarantee for storage above 5,000 MT", "The Tribune, 9 and 22 Oct 2024; PTI, 5 Oct 2024"],
          ["2025-26", "After the floods, ROs taking Majha's paddy (Amritsar, Tarn Taran, Gurdaspur, Pathankot) to other districts were stopped", "The Tribune, 27 Oct 2025"],
          ["2026-27", "Policy of 5 Sep 2026: the state is one unit for milling and delivery; a mill that delivered 90% of its 2025-26 rice is eligible for fresh paddy", "Punjab policy memo, 5 Sep 2026; The Tribune, 5 Sep 2026"],
        ],
      },
      {
        type: "note",
        text: "The 2026-27 release-order fee, the free-paddy formula and the security per tonne **had not been published when this was written (14 October 2026)**. The figures above are from the seasons named. Read the current notification on the Anaaj Kharid portal before acting on any of them.",
      },
      {
        type: "p",
        h: "Why 2026-27 is a tight season for allotment",
        text: "On 2 October 2026 the Chief Minister wrote to the Union food minister that **only 99.50 of 105.64 LMT of 2025-26 rice — 94% — had been delivered by 29 September**, that about 17 LMT of 2026-27 wheat was still lying in rice mills and mandi yards, and that millers might not come forward for allotment and storage of the new paddy. Peak arrivals were expected around 10 October. In a season like this, **the mills that can show their delivery position quickly are the ones the department can rely on**.",
      },
      {
        type: "list",
        h: "What a mill should keep per release order",
        items: [
          { b: "The RO itself", t: "— its number, date, the agency, the mandi or district the paddy comes from, and the quantity." },
          { b: "Lifting against it", t: "— each lorry's weight at the mill, so what was lifted can be set against what was ordered." },
          { b: "Linked and RO paddy kept apart", t: "— the same agency, different terms; mixing them hides which quantity is behind." },
          { b: "Two seasons side by side", t: "— 2025-26 rice still owed, counted separately from 2026-27 paddy arriving, because the 90% line is measured on the old season." },
          { b: "Fees and security", t: "— the RO fee paid and the security or lien behind the paddy stored." },
        ],
      },
      {
        type: "p",
        h: "Where the portal stops and your books start",
        text: "Registration, FRK letters, allotment and RO applications run through anaajkharid.in, and grain movement is tracked through its apps. The portal is the government's record. A mill also needs its own: which lorry carried which RO's paddy, how much of each season's rice is still owed, and what milling those lots actually yielded — so it knows where it stands before an officer tells it.",
      },
    ],
    faqs: [
      {
        q: "What is a release order (RO) in Punjab paddy allotment?",
        a: "The food department's order letting a mill lift government paddy beyond its own linked share, often from another mandi or district, for a per-tonne fee. Since 2020-21 RO applications and fees have run through the Anaaj Kharid portal.",
      },
      {
        q: "What is the release-order fee in Punjab?",
        a: "It was cut from ₹75 to ₹15 a tonne in October 2024. The 2026-27 fee had not been published on 14 October 2026; check the current notification.",
      },
      {
        q: "Can a Punjab mill get fresh paddy in 2026-27 with 2025-26 rice still pending?",
        a: "Yes, if it has delivered 90% of the rice due from its 2025-26 paddy — the rule in the policy of 5 September 2026.",
      },
    ],
    related: [
      { title: "Punjab Custom Milling Policy 2026-27: what changed", href: "/pages/punjab-custom-milling-policy-2026-27.html" },
      { title: "Custom Milled Rice (CMR): the complete process", href: "Guide-CMR.dc.html" },
      { title: "Millingo — rice-mill ERP", href: "Millingo.dc.html" },
    ],
    cta: {
      title: "Where does your mill stand, season by season?",
      body: "Send your linked and RO paddy and your 2025-26 deliveries — we will show you your position against the 90% line, and how Millingo keeps it current lorry by lorry. Free, no obligation.",
      productHref: "Millingo.dc.html",
      productLabel: "Explore Millingo",
    },
    seo: {
      metaTitle: "Punjab Release Order (RO) Paddy Allotment for Millers | Millingo",
      metaDescription:
        "How Punjab allots paddy to rice mills under release orders: linked vs RO paddy, fee, security, changes each season to 2026-27, and what a mill should record.",
      canonical: "https://svasamm.com/pages/punjab-release-order-paddy-allotment.html",
      ogType: "article",
      ogTitle: "Release orders in Punjab: how paddy reaches a mill",
      ogDescription:
        "Linked paddy, release-order paddy, the fee and security — dated season by season — and what a Punjab mill should keep per RO.",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Release Orders in Punjab: How Paddy Reaches a Mill Beyond Its Own Mandi",
        description:
          "How Punjab allots paddy to rice mills under release orders, dated season by season to 2026-27, and what a mill should record per RO.",
        author: {
          "@type": "Person",
          name: "Mithun K. Singh",
          jobTitle: "Co-Founder",
          worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" },
        },
        publisher: { "@type": "Organization", name: "Svasamm" },
        datePublished: "2026-10-14",
        dateModified: "2026-10-14",
        mainEntityOfPage: "https://svasamm.com/pages/punjab-release-order-paddy-allotment.html",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
          { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
          { "@type": "ListItem", position: 3, name: "Release orders in Punjab", item: "https://svasamm.com/pages/punjab-release-order-paddy-allotment.html" },
        ],
      },
    ],
  },
  // Broken rice: 10%, not 15% (17 Nov 2026; drafted 13 Nov from press, rewritten from the OFFICIAL
  // documents before it was ever published — checking-the-official-rule):
  //  - DFPD letter F.No. 8-1/2022-S&I (E-381310), 17 Aug 2026, "Uniform specifications … KMS 2026-27",
  //    read in full by the Millingo session (Odisha FS&CW forwarding, letter 14453 of 21 Aug 2026;
  //    svasamm-millingo docs/handbook/11-milling-a-batch.md, build sheet CR2/CR4): FOUR columns,
  //    Grade A, Common, Improved Rice, Segregated Broken Rice. Brokens 25 raw / 16 parboiled stay in
  //    Grade A and Common; 10 / 5 is an ADDED Improved Rice column, not a replacement.
  //  - PIB 2280307, 2 Jul 2026 (CCEA): 10% raw / 5% parboiled for Improved Rice under PMGKAY;
  //    procurement "will commence immediately" and reach all procuring States by KMS 2027-28, phased;
  //    broken rice separated, "auctioned directly from millers' premises", stored in HDPE bags;
  //    QR-code tagging of bags. Its pilot-state list is left out (Mithun, 13 Nov: name none).
  //  - PIB 2305725, 1 Sep 2026 (State Food Secretaries, 1 Sep): procurement "will commence from
  //    KMS 2026–27 and will be progressively expanded"; States to assess milling capacity and
  //    prepare a phased roadmap.
  //  - The 85 + 15 split is Rural Voice 26 Jul 2025 ONLY; no official figure, so it stays "reported".
  //    No official document says distilleries; PIB says "other purposes" / "industrial uses".
  // Millingo claims: only that a lot passes when every reading is within its limit (mill/lots.go
  // JudgeLot) and each limit carries its order (millingo_rice_spec.note, migrations 0096/0130).
  // The Improved Rice profile (CR2) is on develop but NOT released — never say Millingo has it until
  // a Millingo release ships it.
  {
    slug: "broken-rice-10-percent-cmr-improved-rice",
    type: "guide",
    parentProduct: "millingo",
    eyebrow: "CMR · Improved Rice",
    title: "Broken Rice: 10%, Not 15%. What the New CMR Rule Means for Your Mill",
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · 17 November 2026",
    intro:
      "The trade says the broken-rice limit for CMR is going from 25% to 15%. That is wrong twice. The government's new limit is 10% broken grains for raw rice and 5% for parboiled, and it is for a new kind of rice called Improved Rice; the old 25% has not gone for the rest. The 15% is something else again. Here is what the official documents say, where the 15% comes from, and what a mill should do before its state's order arrives.",
    sections: [
      {
        type: "p",
        h: "What changed",
        text: "On 2 July 2026 the Cabinet Committee on Economic Affairs approved **Improved Rice** for PMGKAY and the other welfare schemes: the first change to the broken-grain limit in nearly thirty years. **Raw Improved Rice may contain up to 10% broken grains**, against 25% until now, and **parboiled Improved Rice up to 5%**, against 16%. The broken rice taken out in milling is kept apart and sold separately.",
      },
      {
        type: "p",
        h: "The old limits have not gone",
        text: "The Department of Food and Public Distribution's letter of 17 August 2026 (F.No. 8-1/2022-S&I), the **uniform specification for KMS 2026-27**, has four columns for rice: Grade A, Common, Improved Rice and Segregated Broken Rice. **The 25% and 16% limits are still there, in the Grade A and Common columns.** The 10% and 5% are an added column for Improved Rice. So which limit your rice is judged against depends on whether your state procures Improved Rice from your mill this season.",
      },
      {
        type: "table",
        h: "The broken-grain limits for KMS 2026-27",
        cols: ["Rice", "Grade A and Common", "Improved Rice"],
        rows: [
          ["Raw", "25%", "10%"],
          ["Parboiled", "16%", "5%"],
        ],
      },
      {
        type: "p",
        h: "Where the 15% comes from",
        text: "The 15% is not a limit. It comes from the model reported in July 2025, during the pilot: **for every 100 quintals of CMR, about 85 quintals of rice with no more than 10% brokens go to the depot as one lot, and about 15 quintals of fully broken rice leave as another**. The official documents confirm the second lot but give no fixed share. The government says the broken rice will be **auctioned directly from the millers' premises**, stored in HDPE bags, and used for other purposes. Under CMR the rice is the government's, so the broken lot is too: the mill sorts it out, keeps it apart and counts it, but does not own it or sell it.",
      },
      {
        type: "p",
        h: "It is coming in phases",
        text: "The Cabinet decision says procurement of Improved Rice starts at once and reaches **all procuring states by KMS 2027-28**, in phases. At the meeting of State Food Secretaries on 1 September 2026, the Department said it **starts from KMS 2026-27 and will be expanded state by state**, and asked states to assess their milling capacity, plan the upgrades and prepare a phased roadmap. No official document we have read says which states procure it this season, so do not assume yours is in or out.",
      },
      {
        type: "note",
        text: "**Read your own state's order for KMS 2026-27 before you change anything at the mill**: it says whether your CMR is Grade A, Common or Improved Rice, and from when. Keep a copy with the season's papers.",
      },
      {
        type: "list",
        h: "What a mill should do now",
        items: [
          { b: "Check your sorting capacity.", t: "Getting brokens down to 10% (or 5% for parboiled) is a job for the grader and the colour sorter. Run a test lot and measure what your plant gives today." },
          { b: "Plan for the broken lot.", t: "The broken rice sorted out will leave as a separate lot, auctioned from your premises. It needs its own space, its own HDPE bags and its own count until it leaves the mill." },
          { b: "Expect QR codes on bags.", t: "The reform plans QR-code tagging of rice bags for tracking through the supply chain. Ask your agency what it will need from the mill." },
          { b: "Test every lot before it leaves for the depot.", t: "A lot over the limit is rejected at the godown and comes back to the mill. That costs a second delivery." },
          { b: "Read your own state's order.", t: "It decides when the new limits apply to your mill, and for which kind of rice. Until it reaches you, the Grade A and Common limits still apply." },
        ],
      },
      {
        type: "p",
        h: "Where Millingo fits",
        text: "In Millingo, **every CMR lot is tested against the FCI limits before it can be passed**, reading by reading, and **each limit is stored with the order it comes from**. So when a lot is questioned at the depot, the readings and the order they were judged against are on the record.",
      },
      {
        type: "list",
        h: "Sources",
        items: [
          { b: "Department of Food and Public Distribution, letter F.No. 8-1/2022-S&I, 17 August 2026", t: "— uniform specifications for Grade A, Common and Improved Rice, KMS 2026-27 (the four columns and their broken-grain limits). [Open Odisha government's copy](https://www.foododisha.in/Download/uniform-specification-of-paddy-rice-and-coarse-grains.pdf)" },
          { b: "Press Information Bureau, 2 July 2026", t: "— “Government approves supply of improved-quality rice under PMGKAY” (the Cabinet decision, the limits, the phasing to KMS 2027-28, the broken rice auctioned from millers' premises, QR codes). [Open the release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2280307)" },
          { b: "Press Information Bureau, 1 September 2026", t: "— “States/UTs Food Secretaries Conference reviews various issues” (from KMS 2026-27, expanded state by state, the phased roadmap). [Open the release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2305725)" },
          { b: "Rural Voice, 26 July 2025", t: "— “Broken rice to be separated from FCI stock for ethanol market use” (the reported 85 + 15 split). [Read the report](https://eng.ruralvoice.in/national/broken-rice-to-be-separated-from-fci-stock-for-ethanol-market-use.html)" },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the new broken-rice limit for CMR rice?",
        a: "For Improved Rice, up to 10% broken grains in raw rice and 5% in parboiled rice (Cabinet decision of 2 July 2026). For Grade A and Common rice, the KMS 2026-27 specification still allows 25% raw and 16% parboiled. Your state's order says which kind your mill delivers.",
      },
      {
        q: "Is the broken-rice limit 15% now?",
        a: "No. The 15% is the reported share of fully broken rice sorted out under the Improved Rice model: about 85 quintals of rice with at most 10% brokens and about 15 quintals of broken rice per 100 quintals of CMR. The broken lot is auctioned from the mill's premises.",
      },
      {
        q: "When does the 10% broken-rice limit apply to my mill?",
        a: "Improved Rice procurement starts from KMS 2026-27 and is to reach all procuring states by KMS 2027-28, in phases. It applies to your mill when your state's order says your CMR is Improved Rice.",
      },
      {
        q: "Who owns the broken rice sorted out of CMR?",
        a: "Under CMR the rice is the government's, and so is the broken lot. The mill sorts it out, keeps it apart and counts it; the government auctions it directly from the mill's premises.",
      },
    ],
    related: [
      { title: "Custom Milled Rice (CMR): the complete process", href: "Guide-CMR.dc.html" },
      { title: "Why CMR out-turn drops below 67%", href: "/pages/cmr-out-turn-shortfall-moisture.html" },
      { title: "Fortified rice (FRK) paused: what changes for CMR millers", href: "/pages/frk-blending-cmr-records.html" },
      { title: "Millingo — rice-mill ERP", href: "Millingo.dc.html" },
    ],
    cta: {
      title: "Is every lot tested before it leaves for the depot?",
      body: "Ask us how a CMR lot is tested and passed in Millingo: every reading against the FCI limits, and each limit stored with the order it comes from. A 20-minute demo, free, no obligation.",
      productHref: "Millingo.dc.html",
      productLabel: "Explore Millingo",
    },
    seo: {
      metaTitle: "Broken Rice in CMR: 10%, Not 15% (Improved Rice) | Millingo",
      metaDescription:
        "Improved Rice allows 10% brokens in raw CMR rice and 5% in parboiled; Grade A and Common keep 25% and 16% for KMS 2026-27. Where the 15% comes from.",
      canonical: "https://svasamm.com/pages/broken-rice-10-percent-cmr-improved-rice.html",
      ogType: "article",
      ogTitle: "Broken rice: 10%, not 15%. What the new CMR rule means",
      ogDescription:
        "The official Improved Rice limits for CMR, why 25% has not gone, the broken lot, the phased roll-out, and what a mill should check now.",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Broken Rice: 10%, Not 15%. What the New CMR Rule Means for Your Mill",
        description:
          "The official Improved Rice broken-grain limits for CMR, the KMS 2026-27 specification, where the 15% comes from, and what a mill should do now.",
        author: {
          "@type": "Person",
          name: "Mithun K. Singh",
          jobTitle: "Co-Founder",
          worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" },
        },
        publisher: { "@type": "Organization", name: "Svasamm" },
        datePublished: "2026-11-17",
        dateModified: "2026-11-17",
        mainEntityOfPage: "https://svasamm.com/pages/broken-rice-10-percent-cmr-improved-rice.html",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
          { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
          { "@type": "ListItem", position: 3, name: "Broken rice: 10%, not 15%", item: "https://svasamm.com/pages/broken-rice-10-percent-cmr-improved-rice.html" },
        ],
      },
    ],
  },
  // Fortified rice (FRK) paused (rewritten in place 13 Nov 2026, Mithun's choice: same URL; first
  // published 26 Oct 2026 as "FRK in CMR: the 1:100 blend…", which said fortification was required to
  // Dec 2028 — overtaken by the 27 Feb 2026 pause). OFFICIAL SOURCE (read 17 Nov 2026, replacing the
  // press reports of the 13 Nov draft): PIB 2233779, Ministry of Consumer Affairs, Food & Public
  // Distribution, 27 Feb 2026 9:41 PM, "Recalibration of Nutrition Intervention – Temporary
  // Discontinuation of Rice Fortification": "temporarily discontinue … until a more effective
  // mechanism for delivery of nutrients … is identified"; IIT Kharagpur shelf-life study; "rice
  // remains in storage for two to three years"; no reduction in entitlements, PDS/ICDS/Mid-Day Meal
  // unaffected; for KMS 2025-26 and pending KMS 2024-25 receipts States/UTs may supply fortified or
  // non-fortified rice "at their discretion". The press dated it 28 Feb (the morning after).
  // WB/Odisha "no FRK" is mills' word to Mithun (12 Nov), stated as
  // reported; Odisha's RFP cancellation had no source and is left out. FSSAI clause 24C (FRK only
  // for making fortified rice) and BIS IS 17780:2021 kept from the first version. Rule from the
  // Millingo session (13 Nov): "fortification where the state requires it"; never sell FRK blending;
  // never say Millingo switches FRK off by state (v0.12.0, not shipped).
  {
    slug: "frk-blending-cmr-records",
    type: "guide",
    parentProduct: "millingo",
    eyebrow: "CMR · Fortified rice",
    title: "Fortified Rice (FRK) Paused: What Changes for CMR Millers",
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · Updated 17 November 2026 (first published 26 October 2026)",
    intro:
      "On 27 February 2026 the Ministry of Consumer Affairs, Food and Public Distribution announced that it would temporarily stop fortifying rice under PMGKAY and the schemes that go with it. For a CMR mill that changes the blend, the FRK it bought, and what its state's order asks of it this season. Here is what the government said, why, what FRK was, and what a mill should do now, including the records it still owes for past seasons.",
    sections: [
      {
        type: "p",
        h: "What the Centre decided",
        text: "In its release of 27 February 2026, the Ministry said it had decided to **temporarily discontinue the fortification of rice under PMGKAY and allied schemes** until “a more robust and effective nutrient delivery mechanism is developed and operationalised”. It said foodgrain entitlements are not reduced, and that the PDS, ICDS and the Mid-Day Meal Scheme are not affected. As of 17 November 2026 we have seen no announcement that fortification has resumed.",
      },
      {
        type: "p",
        h: "Why it was paused",
        text: "The government had asked IIT Kharagpur to study how long fortified rice kernels and fortified rice keep in real storage. The study found that **moisture, storage conditions, temperature, humidity and packaging all affect them, and that their micronutrients fall during long storage and handling**. The Ministry noted that rice in the central pool stays in storage for two to three years, so much of it would lose what fortification added before it was eaten.",
      },
      {
        type: "p",
        h: "What your state may ask for",
        text: "As a transitional step, the Ministry gave states the choice to **supply either fortified or non-fortified rice, at their discretion**, for KMS 2025-26 and the KMS 2024-25 rice still being received. Mills in West Bengal and Odisha tell us that their CMR no longer needs FRK blending. So fortification now applies **where the state requires it**, and only your state's order tells you whether yours does.",
      },
      {
        type: "note",
        text: "This is from the Ministry's own release of 27 February 2026, cited below. The Union Cabinet's 2024 decision to supply fortified rice until December 2028 came before this pause. **Read your state's order for KMS 2026-27** before you buy FRK or set your blender, and keep a copy with the season's papers.",
      },
      {
        type: "p",
        h: "What FRK was",
        text: "Fortified rice kernels are rice-shaped kernels made by extrusion from rice flour and a vitamin-mineral premix, so they look and cook like rice. They were blended into CMR rice at **one part in a hundred**: one kilogram of kernels to every 100 kg of rice. FSSAI's standard for them (clause 24C of the cereals standards) sets the iron, folic acid and vitamin B12 they must carry, and allows FRK to be sold **only for making fortified rice**, never loose and never to a consumer.",
      },
      {
        type: "table",
        h: "The 1:100 blend, where a state still requires it",
        cols: ["Rice to fortify", "FRK at exactly 1:100", "Inside ±10% (BIS IS 17780:2021)"],
        rows: [
          ["100 kg", "1.00 kg", "0.90 – 1.10 kg"],
          ["100 quintals", "100 kg", "90 – 110 kg"],
          ["1,000 quintals", "1,000 kg", "900 – 1,100 kg"],
        ],
      },
      {
        type: "list",
        h: "What a mill should do now",
        items: [
          { b: "Read your state's KMS 2026-27 order.", t: "It says whether this season's CMR is fortified or not, and from when. Do not buy FRK for the season until you know." },
          { b: "Settle what happens to the FRK you hold.", t: "Because FSSAI allows FRK to be sold only for making fortified rice, it is not stock you can simply sell as rice. Ask your procuring agency and your FRK manufacturer what they will accept, get it in writing, and record what you do with it." },
          { b: "Keep fortified and plain rice apart.", t: "If your godown still holds fortified rice from earlier blends, keep it and count it apart from rice that was never blended." },
          { b: "Keep your past seasons' records.", t: "Blending was required in those seasons, and a past season is judged by its own rules. The records below still answer an inspector's questions about it." },
        ],
      },
      {
        type: "list",
        h: "Records to keep for seasons when blending was required",
        items: [
          { b: "FRK purchase bills", t: "— the manufacturer, the batch, the quantity, and the batch's test certificate." },
          { b: "The FRK stock register", t: "— received, used in each blend, and the balance, including what is left over now." },
          { b: "A blend record per batch", t: "— the date, the rice in, the FRK in, the fortified rice out, and the ratio it worked out to." },
          { b: "Rice split by kind", t: "— fortified and not yet fortified; West Bengal's report 7.1, for one, asks for the two figures apart." },
          { b: "Deliveries and rejections", t: "— each lot sent to the depot, accepted or rejected, and what happened to a rejected lot." },
        ],
      },
      {
        type: "p",
        h: "Where Millingo fits",
        text: "Millingo keeps a mill's own record of the CMR cycle, lot by lot. **Every CMR lot is tested against the FCI limits before it can be passed**, and **each limit is stored with the order it comes from**.",
      },
      {
        type: "list",
        h: "Sources",
        items: [
          { b: "Press Information Bureau, 27 February 2026", t: "— Ministry of Consumer Affairs, Food & Public Distribution, “Recalibration of Nutrition Intervention – Temporary Discontinuation of Rice Fortification” (the decision, the IIT Kharagpur study, storage of two to three years, states' discretion). [Open the release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2233779)" },
          { b: "Press Information Bureau, 9 October 2024", t: "— the Cabinet's approval to supply fortified rice from July 2024 to December 2028, which the pause overtook. [Open the release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2063447)" },
          { b: "FSSAI cereals standards, clause 24C; BIS IS 17780:2021", t: "— FSSAI: the FRK standard and its sale only for making fortified rice. BIS: the ±10% blend band. [Open the FSSAI standard](https://fssai.gov.in/upload/uploadfiles/files/Chapter%202_4_Cereals_and_Cereal_products.pdf)" },
        ],
      },
    ],
    faqs: [
      { q: "Is FRK blending still required in CMR rice?", a: "Only where your state requires it. On 27 February 2026 the Centre temporarily discontinued rice fortification under PMGKAY and allied schemes, and gave states the choice to supply fortified or non-fortified rice. Read your state's KMS 2026-27 order." },
      { q: "Why was rice fortification paused?", a: "An IIT Kharagpur study for the government found that the micronutrients in fortified rice kernels and fortified rice fall over time with moisture, temperature, humidity and packaging, while central-pool rice is often stored for two to three years." },
      { q: "What should a mill do with the FRK it already holds?", a: "FSSAI allows FRK to be sold only for making fortified rice, so it is not ordinary rice to sell. Ask your procuring agency and your FRK manufacturer what they will accept, get it in writing, and record what you do with it." },
      { q: "Should a mill keep its FRK records from past seasons?", a: "Yes. Blending was required in those seasons and a past season is judged by its own rules: keep the FRK bills with test certificates, the stock register, the blend records, the fortified and unfortified rice figures, and every delivery and rejection." },
    ],
    related: [
      { title: "Broken rice: 10%, not 15%. What the new CMR rule means", href: "/pages/broken-rice-10-percent-cmr-improved-rice.html" },
      { title: "Custom Milled Rice (CMR): the complete process", href: "Guide-CMR.dc.html" },
      { title: "Why CMR out-turn drops below 67% (moisture & shortfall)", href: "/pages/cmr-out-turn-shortfall-moisture.html" },
      { title: "Millingo — rice-mill ERP", href: "Millingo.dc.html" },
    ],
    cta: {
      title: "Has your state's KMS 2026-27 order reached your mill?",
      body: "Ask us how Millingo keeps a CMR season: every lot tested against the FCI limits before it can be passed, and each limit stored with the order it comes from. A 20-minute demo, free, no obligation.",
      productHref: "Millingo.dc.html",
      productLabel: "Explore Millingo",
    },
    seo: {
      metaTitle: "Fortified Rice (FRK) Paused: What Changes for CMR Millers",
      metaDescription:
        "Rice fortification under PMGKAY was paused on 27 Feb 2026. What changed, why, what FRK was, and what a CMR mill should do with its FRK and records.",
      canonical: "https://svasamm.com/pages/frk-blending-cmr-records.html",
      ogType: "article",
      ogTitle: "Fortified rice (FRK) paused: what changes for CMR millers",
      ogDescription: "The pause of 27 February 2026, the reason, states' discretion, and what a mill should do now.",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Fortified Rice (FRK) Paused: What Changes for CMR Millers",
        description: "The pause of rice fortification under PMGKAY, why, states' discretion, and what a CMR mill should do with its FRK and its records.",
        author: {
          "@type": "Person",
          name: "Mithun K. Singh",
          jobTitle: "Co-Founder",
          worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" },
        },
        publisher: { "@type": "Organization", name: "Svasamm" },
        datePublished: "2026-10-26",
        dateModified: "2026-11-17",
        mainEntityOfPage: "https://svasamm.com/pages/frk-blending-cmr-records.html",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
          { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
          { "@type": "ListItem", position: 3, name: "Fortified rice (FRK) paused", item: "https://svasamm.com/pages/frk-blending-cmr-records.html" },
        ],
      },
    ],
  },
  {
    slug: "rice-mill-accounting-software",
    type: "guide",
    parentProduct: "millingo",
    eyebrow: "Rice Mill Guide · Accounts",
    title: "Rice Mill Accounting Software: What a Mill's Books Need That General Software Doesn't",
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · 11 December 2026 · Updated 18 December 2026",
    intro:
      "A rice mill's books are not a trader's books. Some of the paddy in the shed is not yours. Some of the money you earn is a milling charge, not a sale. Bran, husk and broken rice come out of one batch and have to share its cost. General accounting software can post a purchase and a sale, but it has no place for any of this. Here is what a mill's books need, and what to check before you pick software.",
    sections: [
      {
        type: "p",
        h: "Whose paddy is it?",
        text: "This is the first thing a general package gets wrong. A mill handles two kinds of paddy. **Paddy you buy** from farmers and arhtiyas is yours: it is stock, and you paid for it. **Paddy a state agency gives you for custom milling (CMR)** belongs to the government. You mill it and deliver rice against it. It is never your purchase and never your stock, and no purchase bill exists for it. A mill that books it as stock shows profit it does not have. The same mix-up also puts a false figure on the balance sheet.",
      },
      {
        type: "list",
        h: "What a mill's books need",
        items: [
          { b: "Two pools of grain", t: "— your own paddy and rice, and the government's paddy and rice, counted apart every day, so that neither shows up in the other's stock." },
          { b: "Milling charges as income", t: "— what the government pays you for milling is a service you supply. It has its own income account, not the sales account." },
          { b: "By-products with a value", t: "— bran, husk and broken rice come from the same batch. Each needs a value, or the rice carries the whole cost of the paddy." },
          { b: "Yield on every batch", t: "— rice out of paddy in. A drop of one or two points in recovery moves your cost per quintal by more than most price changes." },
          { b: "Stock by lot", t: "— paddy and rice by lot and by godown, so the register opens, adds up and closes on the same figures as the books." },
          { b: "Gunny bags", t: "— who supplied them, how many went out and how many came back. The rule differs by state and by season." },
          { b: "Tax on purchases", t: "— the deduction at source on large purchases, and reverse charge on the few supplies where you pay the GST yourself." },
        ],
      },
      {
        type: "p",
        h: "Paddy purchase: exempt goods, real costs",
        text: "Paddy bought from a farmer carries no GST: the GST position on paddy and loose rice is in our guide to GST for rice mills. That does not make the purchase simple. The cost of a lot is the price plus what it took to land it: weighing, hamali, freight and the market fee or cess where your state charges one. The books must carry all of it onto the lot, or the cost per quintal of rice is wrong from the start. Your own accountant knows your state's fee. The software only has to let it ride on the lot.",
      },
      {
        type: "table",
        h: "Rice: the GST line that follows the pack",
        cols: ["Item", "GST", "Source"],
        rows: [
          ["Rice, pre-packaged and labelled (heading 1006)", "5%", "Notification 9/2025-Integrated Tax (Rate), Schedule I, S. No. 48, in force from 22 September 2025"],
          ["Rice bran (other than de-oiled rice bran), heading 2302", "5%", "The same notification, Schedule I, S. No. 155"],
          ["Rice sold loose and unpackaged", "Nil", "Our GST guide; confirm against the nil-rate notification for your goods"],
        ],
      },
      {
        type: "p",
        h: "Why the pack decides the tax",
        text: "The test for rice is 'pre-packaged and labelled'. It has been so since Notification 6/2022-Central Tax (Rate), dated 13 July 2022, in force from 18 July 2022. Before that the test was 'put up in a unit container and bearing a brand name'. The same variety of rice can go out nil-rated on one invoice and at 5% on the next, so your books must hold loose and packed rice as separate items. The September 2025 notification above still lists pre-packaged and labelled rice at 5%.",
      },
      {
        type: "p",
        h: "Milling charges and CMR income",
        text: "For CMR you are paid a milling charge, usually a rate per quintal of paddy, and the state sets the rate. This is your income. The paddy and the rice are not. A mill's books should show the milling charge in its own income account, tied to the paddy milled, and keep the government's paddy and rice out of your stock and your cost. The GST on milling is a service-side question: our GST guide covers it, and your chartered accountant should confirm it for your case.",
      },
      {
        type: "p",
        h: "By-products and the cost of rice",
        text: "One batch of paddy gives rice, broken rice, bran and husk. Each is sold. The cost of the batch has to be shared between them. The usual accounting rule is that by-products are taken at what they can fetch, and the main product, rice, carries the balance. Husk is worth far less than bran, so one rate for all by-products spoils the figures. Wastage carries no value. Our guide on by-product accounting works this through with figures.",
      },
      {
        type: "p",
        h: "Out-turn is a money figure, not a note on the side",
        text: "Yield decides cost. If 100 quintals of paddy give 66 quintals of rice instead of 68, the same paddy bill is spread over less rice. On CMR the stake is higher: the rice you owe the government is fixed by an out-turn norm, so a shortfall in your own yield is rice you must buy or a deduction you must bear. Books that cannot show yield by batch cannot show where the loss sits.",
      },
      {
        type: "p",
        h: "TDS on purchases: section 194Q and what replaced it",
        text: "A buyer whose turnover in the previous year passed ₹10 crore must deduct tax at 0.1% on the part of the payments to one seller that exceeds ₹50 lakh in a year. The threshold runs per seller and per year, not per bill. The first bill that crosses it is taxed only on the excess. For payments made from 1 April 2026, the Income-tax Act, 2025 governs, and this rule sits in section 393 of that Act (Table item 8(ii)); the Income Tax Department says the rates and thresholds were carried over. The old section 206C(1H), which taxed the seller's side, no longer applies, so a mill collects no tax at source on rice under it. Check your mill's own turnover first: below ₹10 crore the rule does not bind you, and deducting anyway takes money from a farmer who must then claim it back.",
      },
      {
        type: "p",
        h: "Where Millingo fits",
        text: "Millingo is a rice mill's own set of books, not an add-on to a general package. It keeps your paddy and rice apart from the government's, with a daily stock register for each, in which opening, receipts, issues and closing add up. It books the milling charge on CMR to its own government income account. It values each batch's by-products and lets the rice carry the balance. It calculates tax on a purchase bill under section 194Q when the mill's tax settings say it applies, at 0.1% above ₹50 lakh per vendor per year. It has a self-invoice series for reverse-charge purchases, and records, per season, who supplies the gunny at the camp. It does not link to Tally. It is a full set of books, so you do not need one.",
      },
      {
        type: "list",
        h: "Questions to put to any vendor",
        items: [
          "Take one lorry of CMR paddy from the gate to delivery. Where does it sit, and does it ever touch my stock?",
          "Show me the milling charge in the books. Which account is it in, and on what quantity is it worked out?",
          "Mill one batch. Where do bran, husk and broken rice go, and what does the rice cost after that?",
          "Show a vendor who has crossed ₹50 lakh. What does the bill deduct, and on which part?",
          "Can I see paddy and rice by lot, with the day's closing figure matching the books?",
        ],
      },
      {
        type: "list",
        h: "Sources",
        items: [
          { b: "CBIC", t: "— Notification No. 9/2025-Integrated Tax (Rate), 17 September 2025, in force from 22 September 2025 (Schedule I, S. Nos. 48 and 155); cbic.gov.in. [Open a reprint on CBIC's site](https://courier.cbic.gov.in/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20%28RATE%29%20-1759486719.pdf)" },
          { b: "CBIC", t: "— Notification No. 6/2022-Central Tax (Rate), 13 July 2022, in force from 18 July 2022: the 'pre-packaged and labelled' test; cbic-gst.gov.in. [Open the notification](https://cbic-gst.gov.in/pdf/central-tax-rate/06_2022-ctr-eng.pdf)" },
          { b: "Income Tax Department", t: "— Section 194Q (TDS on purchase of goods) and the TDS rate chart for the Income-tax Act, 2025, section 393; incometaxindia.gov.in." },
          { b: "Income Tax Department", t: "— FAQs on interplay and transition between the 1961 and 2025 Acts: payments from 1 April 2026 fall under the 2025 Act; incometaxindia.gov.in." },
        ],
      },
      {
        type: "note",
        text: "This is general information, dated above, not tax advice. Rates and section numbers change; confirm the current position for your mill with your chartered accountant.",
      },
    ],
    faqs: [
      {
        q: "Can a rice mill use Tally or general accounting software?",
        a: "A mill can post purchases and sales in any package. What general software lacks is the mill's own structure: government paddy kept out of your stock, milling charges as income, by-products valued out of one batch, and yield by batch. Without these the mill ends up keeping them in separate sheets.",
      },
      {
        q: "Is CMR paddy the mill's stock?",
        a: "No. Paddy given by a state agency for custom milling belongs to the government. The mill mills it and delivers rice against it, and earns a milling charge. It is neither a purchase nor the mill's stock.",
      },
      {
        q: "What is the GST on rice in 2026?",
        a: "Pre-packaged and labelled rice is taxed at 5% under Schedule I of Notification 9/2025-Integrated Tax (Rate), in force from 22 September 2025. Rice sold loose is nil-rated. Confirm your own goods with your chartered accountant.",
      },
      {
        q: "Does a rice mill have to deduct TDS on paddy purchases?",
        a: "Only if its own turnover in the previous year passed ₹10 crore. Then 0.1% is deducted on the part of purchases from one seller that exceeds ₹50 lakh in the year (section 194Q of the 1961 Act; section 393 of the Income-tax Act, 2025 from 1 April 2026).",
      },
      {
        q: "Does Millingo link to Tally?",
        a: "No. Millingo is a complete set of books for the mill, so it is used instead of Tally, not beside it.",
      },
    ],
    related: [
      { title: "GST for rice mills: paddy, rice, bran & milling", href: "Guide-GST.dc.html" },
      { title: "By-product accounting: bran, husk & broken rice", href: "Guide-ByproductAccounting.dc.html" },
      { title: "Custom Milled Rice (CMR): the complete process", href: "Guide-CMR.dc.html" },
      { title: "Best rice-mill software: how to choose", href: "Guide-BestSoftware.dc.html" },
      { title: "Millingo — rice-mill ERP", href: "Millingo.dc.html" },
    ],
    cta: {
      title: "See your mill's books in Millingo",
      body: "Tell us how your mill buys, mills and sells, and we will walk one lot through Millingo from the gate to the invoice. Free, no obligation.",
      productHref: "Millingo.dc.html",
      productLabel: "Explore Millingo",
    },
    seo: {
      metaTitle: "Rice Mill Accounting Software: What a Mill's Books Need | Millingo",
      metaDescription:
        "What rice mill accounting software must handle: government CMR paddy, milling charges, by-products, yield, GST on rice and TDS on purchases.",
      canonical: "https://svasamm.com/pages/rice-mill-accounting-software.html",
      ogType: "article",
      ogTitle: "Rice mill accounting software: what a mill's books need",
      ogDescription:
        "Government paddy, milling charges, by-products, yield, GST on rice and TDS on purchases: the checklist for a rice mill's books.",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Rice Mill Accounting Software: What a Mill's Books Need That General Software Doesn't",
        description:
          "What a rice mill's books need beyond general accounting software: CMR paddy, milling charges, by-products, yield, GST on rice and TDS.",
        author: {
          "@type": "Person",
          name: "Mithun K. Singh",
          jobTitle: "Co-Founder",
          worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" },
        },
        publisher: { "@type": "Organization", name: "Svasamm" },
        datePublished: "2026-12-11",
        dateModified: "2026-12-18",
        mainEntityOfPage: "https://svasamm.com/pages/rice-mill-accounting-software.html",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
          { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
          { "@type": "ListItem", position: 3, name: "Rice Mill Accounting Software", item: "https://svasamm.com/pages/rice-mill-accounting-software.html" },
        ],
      },
    ],
  },
  {
    slug: "gunny-bags-cmr-state-by-state",
    type: "guide",
    parentProduct: "millingo",
    eyebrow: "Rice Mill Guide · CMR",
    title: "Gunny for CMR, State by State: Who Supplies the Bags in West Bengal and Uttar Pradesh",
    byline: "By Mithun K. Singh, Co-Founder, Svasamm Research · 11 December 2026 · Updated 18 December 2026",
    intro:
      "Every bag of custom-milled rice (CMR) you deliver goes in a jute bag, and someone has to pay for that bag. Who it is depends on the state, and on which bag you mean: the used bag the paddy travels in, or the new bag the rice is delivered in. West Bengal and Uttar Pradesh write the answer in their KMS 2025-26 orders, and the two do not match. We read both orders, and this guide gives their clauses. For Punjab we could not get the department's own text, so we say so below instead of guessing.",
    sections: [
      {
        type: "p",
        h: "Why the bags are jute at all",
        text: "Foodgrains must be packed in jute. The Jute Packaging Materials (Compulsory Use in Packing Commodities) Act, 1987 lets the Ministry of Textiles fix, by order, how much of a commodity must go in jute. The Government's own statements put the foodgrains figure at 100% (PIB, 9 December 2025 and 7 September 2026). The Ministry of Textiles' Annual Report 2025-26 says the order was extended up to 31 March 2026, and that state procuring agencies buy their jute bags through the Jute Commissioner's office. We have not read the current gazette order itself, so check its dates before you rely on them. The rule for you is simple: CMR goes to the Central Pool in jute, and the bags come out of a government channel, not the open market.",
      },
      {
        type: "table",
        h: "Who supplies which bag: West Bengal and Uttar Pradesh",
        cols: ["", "Used bag for paddy at the camp", "New bag for delivering CMR"],
        rows: [
          ["West Bengal (KMS 2025-26)", "The mill: 'once used gunny bags' (cl. 15.5, 16.10)", "The Department, through WBECSC Ltd (cl. 25.1); the mill lifts them from the designated godown (cl. 25.14)"],
          ["Uttar Pradesh (KMS 2025-26)", "The purchase agency, not the mill (cl. 22.4)", "The Food department buys new SBT jute bags through the Jute Commissioner and issues them to the purchase agency, which gives them to the mill (cl. 22.1, 22.11)"],
        ],
      },
      {
        type: "p",
        h: "West Bengal: the mill brings the used bag",
        text: "Order No. 4929-FS/Sectt./Food/4P-08/2025 (E-992268), dated 15 October 2025, is the Food & Supplies Department's policy for KMS 2025-26. Clauses 15.5 and 16.10 say the Rice Mill shall provide once used gunny bags for packing paddy at the purchase centres and camps. Clause 16.24.5 lists repeated failure to do so as a non-compliance, and 16.25 sets the penalties. The mill is paid back: clause 27.1 entitles it to reimbursement of 'gunny bags usage charges for packing of procured paddy as per the Cost Sheet for KMS 2025-26'. The order gives no rupee figure for it. The rate sits in the cost sheet, and we have not seen that sheet, so we do not quote one.",
      },
      {
        type: "p",
        h: "West Bengal: the new bag comes from the State",
        text: "For delivery the rule reverses. Clause 25.1 says CMR will be received in new gunny bags of 50 kg, supplied by WBECSC Ltd on behalf of the Department. Clause 25.12 makes WBECSC responsible for procuring them from the Jute Commissioner, and 25.13 makes the District Controller (Food & Supplies) the custodian. Under 25.14 the mill lifts the bags from the designated godown. Clauses 25.2 and 25.7 say unused bags lying in godowns and mills must be used before new ones are allotted, and 25.9 says unused bags go only into State pool rice. Clause 25.4 puts all packaging management online, under the SOP in Order No. 4479-FS/Sectt/Food/4P-12/Pt/2024 dated 9 September 2025. If your stock of these bags is found short or damaged, clause 16.25 makes you liable for their cost at purchase rate.",
      },
      {
        type: "p",
        h: "Uttar Pradesh: the agency, not the mill, arranges the used bag",
        text: "Government Order No. 2/2025/746/29-4-2025/E-100/2025, dated 29 September 2025, sets the KMS 2025-26 paddy policy; clause 22 deals with bags. The order is a scanned Hindi document, and we read the clauses from its page images. Clause 22.1 says the Commissioner, Food and Civil Supplies, buys new SBT jute bags through the Jute Commissioner, Kolkata, and the department issues them to purchase agencies against advance payment. Clause 22.11 says the agency gives the mill new bags for CMR through the e-Uparjan bag module, and never more than the immediate need. Clause 22.4 says the agency must arrange the used bags for buying paddy. Clause 22.5 lets the agency be paid for extra used bags at the Central Government's cost sheet. The order also works an example: one quintal of CMR at 67% needs 149.25 kg of paddy, which is 3.73 bags of 40 kg; two 50 kg bags carry the rice, and the agency arranges the other 1.73 bags itself. Clause 22.8 fixes the net weight at 40 kg of paddy and 50 kg of rice per bag. Clause 28.8 says that if FCI rejects a lot and you deliver a replacement, the value of the new jute bags used is adjusted against your bills.",
      },
      {
        type: "p",
        h: "The used-bag charge: one central rate",
        text: "The Centre pays the states a usage charge for each used bag. On 29 August 2025 the Ministry of Consumer Affairs, Food & Public Distribution announced that the charge rose from Rs 7.32 to Rs 10.22 per used bag, or the actual cost the state incurred if that is lower, from KMS 2025-26 onwards (PIB release 2161910). The UP order cites the letters behind it: No. 15-20/2024-Py-III (E.387418) dated 26 August 2025, revising No. 15-14/2018-Py-III dated 13 December 2018. That is the rate between the Centre and the state. What a mill is paid per bag is set by the state's own cost sheet or agreement, and neither order we read gives that figure.",
      },
      {
        type: "p",
        h: "Punjab and other states",
        text: "The Punjab Department of Food, Civil Supplies and Consumer Affairs notified its Custom Milling Policy for KMS 2025-26 in September 2025, and a new one for 2026-27. Its gunny clause is not covered here yet. Do not take another state's rule on trust. Read the gunny clause in your own policy and agreement, and ask your Punjab Food department office which one governs your lot.",
      },
      {
        type: "p",
        h: "What the mill records for its gunny",
        text: "Both states ask for records. The West Bengal miller's agreement, annexed to the order (part E), says the mill shall keep proper records of gunny bags 'received, used and delivered', physically and online, and that gunny stock held for the Department stays open to inspection at any time. Clause 16.24.12 makes a mismatch between the physical stock and the online register a non-compliance. In UP, clause 22.6 requires the full bag details to be entered online in the NIC bag module. So for every lot, keep: bags received and from whom; bags used for paddy and for rice; bags torn or damaged; bags returned or lifted; and, where your state pays for used bags, the count the charge is claimed on. Keep the government's bags apart from your own, always.",
      },
      {
        type: "p",
        h: "Where Millingo fits",
        text: "Millingo counts gunny in bags, in two pools: the mill's own, and the government's. It never adds them together, and it puts no rupee value on the government's. When a season is opened it asks who supplies the gunny at the camp, the mill or the government, and it does not guess; West Bengal and Uttar Pradesh answer it differently. Bags sent to a camp are issued against the release order, bags that return are received on the load, and bags a camp never sends back are written off on that order. It will not close the season, or cancel an order, while the mill's bags are still out.",
      },
      {
        type: "list",
        h: "Questions to put to your food department office",
        items: [
          "Who supplies the used bags for paddy at my camp this season, in writing, and under which clause?",
          "Where do I lift the new delivery bags, and against what indent or advance?",
          "What usage charge per bag does my cost sheet or agreement give me, and on which count is it paid?",
          "Who bears the cost of a short, torn or rejected bag?",
          "Which online module must I update, and how soon after each movement?",
        ],
      },
      {
        type: "list",
        h: "Sources",
        items: [
          { b: "Food & Supplies Department, Government of West Bengal", t: "— Order No. 4929-FS/Sectt./Food/4P-08/2025 (E-992268), 15 October 2025, Policy and Guidelines for procurement of paddy and delivery of CMR, KMS 2025-26 (cl. 15.5, 16.10, 16.24, 16.25, 25.1-25.14, 27.1; miller's agreement, part E). [Open the order](https://epaddy1.wb.gov.in/OrderonProcurement/Policy%20and%20Guidelines%20for%20procurement%20during%20KMS%202025-26%20with%20annexures.pdf)" },
          { b: "Food & Logistics Department, Government of Uttar Pradesh", t: "— Government Order No. 2/2025/746/29-4-2025/E-100/2025, 29 September 2025, paddy procurement policy KMS 2025-26 (cl. 22.1-22.13, 28.8); fcs.up.gov.in/PDF/ (the 2025-26 paddy policy PDF)." },
          { b: "PIB, Ministry of Consumer Affairs, Food & Public Distribution", t: "— 'Centre increases usage charges of Gunny Bags by nearly 40%', 29 August 2025, Release ID 2161910. [Open the release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2161910)" },
          { b: "PIB, Ministry of Textiles", t: "— Lok Sabha reply on Jute Packaging Material, 9 December 2025: [Release ID 2200812](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2200812). PIB Backgrounder on jute, 7 September 2026: [Release ID 2307586](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2307586)." },
          { b: "Ministry of Textiles", t: "— Annual Report 2025-26, chapter on jute: the order under the Jute Packaging Materials (Compulsory Use in Packing Commodities) Act, 1987 and purchase of jute bags through the Jute Commissioner; texmin.gov.in. [Open the report](https://www.texmin.gov.in/static/uploads/2026/05/5c48e80d2180ca3194b9e9b01340696d.pdf)" },
        ],
      },
      {
        type: "note",
        text: "This is general information, dated above, based on the KMS 2025-26 orders. A 2026-27 order may change a clause or a number. Check the order for your season before you act.",
      },
    ],
    faqs: [
      {
        q: "Who supplies gunny bags for CMR in West Bengal?",
        a: "For delivery, the State: clause 25.1 of the KMS 2025-26 order says CMR is received in new 50 kg gunny bags supplied by WBECSC Ltd. For paddy at the camp, the mill provides once used bags (clauses 15.5 and 16.10), and is reimbursed a usage charge under clause 27.1.",
      },
      {
        q: "Who supplies gunny bags for CMR in Uttar Pradesh?",
        a: "New jute bags for CMR come from the Food department through the purchase agency, which issues them to the mill against need (clauses 22.1 and 22.11 of the KMS 2025-26 order). The used bags for buying paddy are arranged by the purchase agency (clause 22.4).",
      },
      {
        q: "What is the usage charge for a used gunny bag?",
        a: "The Centre's charge to states is Rs 10.22 per used bag, or the actual cost if lower, from KMS 2025-26 (PIB, 29 August 2025). What a mill receives is set by its state's cost sheet or agreement.",
      },
      {
        q: "Is jute packaging compulsory for rice?",
        a: "Yes. Under the Jute Packaging Materials (Compulsory Use in Packing Commodities) Act, 1987, the Government has mandated jute packaging for 100% of foodgrains. Confirm the current order's dates before you rely on them.",
      },
      {
        q: "Does Millingo handle gunny for CMR?",
        a: "Yes. It keeps the mill's own bags and the government's in two pools, records who supplies the gunny at the camp for each season, and tracks bags issued, received and written off against a release order.",
      },
    ],
    related: [
      { title: "Custom Milled Rice (CMR): the complete process", href: "Guide-CMR.dc.html" },
      { title: "Rice mill accounting software: what a mill's books need", href: "/pages/rice-mill-accounting-software.html" },
      { title: "Why CMR out-turn drops below 67% (moisture & shortfall)", href: "/pages/cmr-out-turn-shortfall-moisture.html" },
      { title: "Millingo — rice-mill ERP", href: "Millingo.dc.html" },
    ],
    cta: {
      title: "See your mill's gunny in Millingo",
      body: "Tell us which state you deliver CMR in, and we will walk one release order through Millingo: bags issued, received and written off. Free, no obligation.",
      productHref: "Millingo.dc.html",
      productLabel: "Explore Millingo",
    },
    seo: {
      metaTitle: "Gunny for CMR: Who Supplies the Bags in WB and UP | Millingo",
      metaDescription:
        "Who supplies jute bags for CMR in West Bengal and Uttar Pradesh, with the KMS 2025-26 clauses, the Rs 10.22 used-bag charge and what a mill must record.",
      canonical: "https://svasamm.com/pages/gunny-bags-cmr-state-by-state.html",
      ogType: "article",
      ogTitle: "Gunny for CMR, state by state: who supplies the bags",
      ogDescription:
        "West Bengal and Uttar Pradesh KMS 2025-26 gunny clauses, the used-bag usage charge, and what a rice mill must record per lot.",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Gunny for CMR, State by State: Who Supplies the Bags in West Bengal and Uttar Pradesh",
        description:
          "Who supplies used and new jute bags for custom-milled rice in West Bengal and Uttar Pradesh, from the KMS 2025-26 orders, and what a mill records.",
        author: {
          "@type": "Person",
          name: "Mithun K. Singh",
          jobTitle: "Co-Founder",
          worksFor: { "@type": "Organization", name: "Svasamm Research Pvt Ltd" },
        },
        publisher: { "@type": "Organization", name: "Svasamm" },
        datePublished: "2026-12-11",
        dateModified: "2026-12-18",
        mainEntityOfPage: "https://svasamm.com/pages/gunny-bags-cmr-state-by-state.html",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
          { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
          { "@type": "ListItem", position: 3, name: "Gunny for CMR, State by State", item: "https://svasamm.com/pages/gunny-bags-cmr-state-by-state.html" },
        ],
      },
    ],
  },
];

// WS-18 (18 Dec 2026, svasamm#118): these two guides show a FAQ, so they declare it too (FAQPage is still read
// by Bing, Perplexity and AI crawlers). The questions are the visible ones, word for word.
const FAQ_LD_SLUGS = new Set(["rice-mill-accounting-software", "gunny-bags-cmr-state-by-state"]);
export const RICE_MILL_ARTICLES: Article[] = RAW_ARTICLES.map((a) =>
  FAQ_LD_SLUGS.has(a.slug) && !a.jsonLd.some((b) => (b as { "@type"?: string })["@type"] === "FAQPage")
    ? {
        ...a,
        jsonLd: [
          ...a.jsonLd,
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainLinks(f.a) } })),
          },
        ],
      }
    : a,
);

export const RICE_MILL_ARTICLE_BY_SLUG: Record<string, Article> =
  Object.fromEntries(RICE_MILL_ARTICLES.map((a) => [a.slug, a]));
