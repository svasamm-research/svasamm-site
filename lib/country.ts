import { useEffect, useState } from "react";
import { guessCountry } from "./timezone-country";

// Which country the visitor is in (Mithun, 31 Dec 2026, svasamm#162: a picker in the header, and a suggestion; ⛔ nobody is
// ever sent to another page by themselves, because Google advises against it and its crawler comes mostly from the US).
// In this order: what they chose, the browser's time zone, then Cloudflare's own answer for this connection
// (/cdn-cgi/trace, the two letters after "loc="), asked only when the time zone says nothing and only on svasamm.com.
const KEY = "sv-country", SEEN = "sv-country-cf";
export type Land = { code: string; name: string; short: string; href: string };
export const LANDS: Land[] = [
  { code: "IN", name: "India", short: "India", href: "/" },
  { code: "AE", name: "United Arab Emirates", short: "UAE", href: "/ae" },
  { code: "SA", name: "Saudi Arabia", short: "Saudi", href: "/sa" },
  { code: "SG", name: "Singapore", short: "Singapore", href: "/sg" },
  { code: "GB", name: "United Kingdom", short: "UK", href: "/uk" },
  { code: "XX", name: "Another country", short: "Global", href: "/erp-software" },
];
export const landFor = (code: string | null): Land => LANDS.find((l) => l.code === code) ?? (code ? LANDS[LANDS.length - 1] : LANDS[0]);

const CHOSEN = "sv-country-chosen";
export const chooseCountry = (code: string) => {
  try { localStorage.setItem(KEY, code); } catch { /* private window: the page still opens */ }
  dispatchEvent(new CustomEvent(CHOSEN, { detail: code })); // the strip and the picks follow at once, without a new page load
};
export const chosenCountry = (): string | null => { try { return localStorage.getItem(KEY); } catch { return null; } };

async function askCloudflare(): Promise<string | null> {
  if (!/(^|\.)svasamm\.com$/.test(location.hostname)) return null;
  try {
    const kept = sessionStorage.getItem(SEEN);
    if (kept) return kept;
    const code = /^loc=([A-Z]{2})$/m.exec(await (await fetch("/cdn-cgi/trace")).text())?.[1] ?? null;
    if (code && code !== "XX" && code !== "T1") { sessionStorage.setItem(SEEN, code); return code; }
  } catch { /* no answer: the page reads as it does in India */ }
  return null;
}

/** The visitor's country, or null until it is known. "XX" = they said another country. */
export function useCountry(): string | null {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => {
    let on = true;
    const known = chosenCountry() ?? guessCountry();
    // Only the browser knows it, so it is set once the page has loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (known) setCode(known);
    else askCloudflare().then((c) => { if (on && c) setCode(c); });
    const chosen = (e: Event) => { on = false; setCode((e as CustomEvent<string>).detail); };
    addEventListener(CHOSEN, chosen);
    return () => { on = false; removeEventListener(CHOSEN, chosen); };
  }, []);
  return code;
}
