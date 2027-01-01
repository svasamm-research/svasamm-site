// The one way the site sends a counted visitor action (4 Dec 2026). Names and props are the
// shared list in web-dev/docs/plausible-goals.md, the same on t4suite.com and lucoze.com, so one
// report (web-dev/tools/seo_leads.py) reads all three. Never send a typed value: no name, phone,
// e-mail or message leaves the page. It never throws: counting must not break the page.
export const SITE = "svasamm.com";

/** The kind of page, so the dashboard can be read by kind: all guides, all industries. From the address alone. */
export function pageType(path: string): string {
  if (path === "/") return "home";
  if (/^\/(ae|sa|sg|uk)(\/|$)/.test(path)) return "country";
  if (path.startsWith("/pricing")) return "pricing";
  if (path === "/pages/contact.html") return "contact";
  if (/^\/(privacy|terms|refund-policy|shipping-policy|delete-account)/.test(path)) return "legal";
  if (/^\/(team|jobs|pages\/about\.html)/.test(path)) return "company";
  if (/^\/(plant-automation|truck-gate-weighbridge-automation|factory-energy-monitoring|machine-monitoring)$/.test(path)) return "automation";
  if (/^\/(rice-mill-software|pages\/(millingo|(flour|dal|oil|poha)-mill-software)\.html)$/.test(path)) return "mill";
  if (/^\/((erp|hrms|crm|helpdesk|project-management)-software|pages\/(erp|hrms|crm|service-desk|dms|services)\.html)$/.test(path)) return "product";
  if (/^\/[a-z-]+-software$/.test(path)) return "industry";
  return path.startsWith("/pages/") ? "guide" : "other";
}

/** "page › section › what", in one line. Plausible lists one property at a time, so "Section Seen: hero" never said WHICH page
 *  (Mithun, 1 Jan 2027, svasamm#179). Every event carries it, and `page_type`. */
const whereOf = (p: Record<string, string>) =>
  [p.page, p.section, p.location || p.question || p.module || p.depth || p.field || p.what].filter(Boolean).join(" › ").slice(0, 180);

export function track(name: string, props: Record<string, string> = {}) {
  try {
    const all: Record<string, string> = { site: SITE, page: location.pathname, ...props };
    const p = { ...all, page_type: pageType(all.page), where: whereOf(all) };
    window.plausible?.(name, { props: p });
    window.gtag?.("event", name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), p);
  } catch {
    /* counting never breaks the page */
  }
}

// The button that brought a visitor to the form: the last "Demo CTA Click" in this tab.
const CTA_KEY = "sv-last-cta";

export function rememberCta(words: string) {
  try {
    sessionStorage.setItem(CTA_KEY, words.slice(0, 60));
  } catch {
    /* private window: the form says (none) */
  }
}

// The last product page or guide in this tab ([data-solution]): the header's "Talk to us" carries no
// product, so the form reads it here (25 Dec 2026: a rice-guide reader was asked "Not sure yet").
const SOLUTION_KEY = "sv-last-solution";

export function rememberSolution(id: string) {
  try {
    sessionStorage.setItem(SOLUTION_KEY, id);
  } catch {
    /* private window: the form starts at "Not sure yet" */
  }
}

export function lastSolution(): string | null {
  try {
    return sessionStorage.getItem(SOLUTION_KEY);
  } catch {
    return null;
  }
}

// The page before this one in the tab. document.referrer is not enough: a Next <Link> moves
// between pages without a load, and the referrer stays whatever the tab was opened from
// (4 Dec 2026: every visitor's from_page read "(none)"). Tracker calls notePage on each path.
const CUR_KEY = "sv-cur-page";
const PREV_KEY = "sv-prev-page";

export function notePage(path: string) {
  try {
    const cur = sessionStorage.getItem(CUR_KEY);
    if (cur === path) return;
    if (cur) sessionStorage.setItem(PREV_KEY, cur);
    sessionStorage.setItem(CUR_KEY, path);
  } catch {
    /* private window: from_page falls back to the referrer */
  }
}

// from_page: the same-site page they came from; from_button: the words of the button.
export function leadOrigin(): { from_page: string; from_button: string } {
  let from_page = "(none)";
  let from_button = "(none)";
  try {
    const prev = sessionStorage.getItem(PREV_KEY);
    if (prev && prev !== location.pathname) from_page = prev;
    from_button = sessionStorage.getItem(CTA_KEY) || "(none)";
  } catch {
    /* storage refused: try the referrer below */
  }
  try {
    if (from_page === "(none)" && document.referrer) {
      const r = new URL(document.referrer);
      if (r.host === location.host && r.pathname !== location.pathname) from_page = r.pathname;
    }
  } catch {
    /* a malformed referrer counts as none */
  }
  return { from_page, from_button };
}
