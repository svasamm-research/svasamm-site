import type { Faq } from "./types";

// 2 Dec 2026 (Mithun): every India page answers "Do you serve businesses outside India?" and points to its
// worldwide twin and the four country pages. The answer says what onboarding does for a country; it never
// claims a country edition or a feature. `[label](/path)` is a link: FaqAccordion draws it, faqPageLd strips it.
export function outsideIndiaFaq(twinHref: string, twinLabel: string): Faq {
  return {
    q: "Do you serve businesses outside India?",
    a: `Yes. Svasamm One is one app for businesses in other countries too. Your currency, your tax (VAT, GST or sales tax) and payroll rules are set up for your country during onboarding, and e-invoicing is arranged with a local partner on request. Read the page for any country: [${twinLabel}](${twinHref}). Or see Svasamm in [the UAE](/ae), [Saudi Arabia](/sa), [Singapore](/sg) and [the UK](/uk).`,
  };
}

// Structured data takes the plain text of an answer: the links lose their markup.
export function plainLinks(t: string): string {
  return t.replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, "$1");
}
