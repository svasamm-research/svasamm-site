"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BUSINESS } from "@/lib/site";
import { send } from "@/lib/bar-events";
import { useCountry } from "@/lib/country";
import { folderOf } from "@/lib/country-nav";

// For a visitor outside India, on every page (Mithun, 31 Dec 2026, svasamm#158: "ensure we grab those leads"). The country
// comes from lib/country.ts: what they chose in the header, else the browser's time zone, else Cloudflare's two letters. It takes the place
// of the guide bar for them: it comes after 8 seconds or the first screen, names their country, and opens WhatsApp with the
// country already written, so the answer starts from it. Crawlers do not wait or scroll, so what is counted is mostly people:
// "Guide Bar Shown" and "WhatsApp Click" { location: "abroad: Singapore" }, both goals that already exist.
const KEY = "sv-abroad-bar-closed", DAYS = 14, NUMBER = BUSINESS.phone.replace(/\D/g, "");
const PAGE: Record<string, string> = { AE: "/ae", SA: "/sa", SG: "/sg", GB: "/uk" };
const THE = new Set(["AE", "GB", "US", "PH", "NL", "MV", "BS", "GM", "CZ", "DO"]);

function closedRecently(): boolean {
  try {
    return Date.now() - Number(localStorage.getItem(KEY) ?? 0) < DAYS * 864e5;
  } catch {
    return false;
  }
}

export default function AbroadBar() {
  const path = usePathname();
  const code = useCountry();
  const [place, setPlace] = useState<{ code: string; name: string } | null>(null);
  const [due, setDue] = useState(false);
  const [wa, setWa] = useState("");
  useEffect(() => {
    if (!code || code === "IN" || code === "XX" || closedRecently()) return;
    const n = new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code, name = THE.has(code) ? `the ${n}` : n;
    const text = encodeURIComponent(`Hi Svasamm, I run a business in ${name} and would like to know how you can help.`);
    // The browser alone knows the time zone, so the words can only be set once it has loaded.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlace({ code, name });
    setWa(/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? `https://wa.me/${NUMBER}?text=${text}` : `https://web.whatsapp.com/send?phone=${NUMBER}&text=${text}`);
    const show = () => { setDue(true); clearTimeout(id); removeEventListener("scroll", far); };
    const far = () => { if (scrollY > innerHeight) show(); };
    const id = setTimeout(show, 8000);
    addEventListener("scroll", far, { passive: true });
    return () => { clearTimeout(id); removeEventListener("scroll", far); };
  }, [code]);
  const shown = !!place && place.code === code && due && path !== "/pages/contact.html"; // the form is already the ask
  const where = place ? `abroad: ${place.name}` : "";
  useEffect(() => {
    if (!shown) return;
    document.body.classList.add("has-guide-bar");
    return () => document.body.classList.remove("has-guide-bar");
  }, [shown]);
  useEffect(() => { if (shown) send("Guide Bar Shown", where); }, [shown, where]);
  if (!shown) return null;
  // On a rice mill page the answer is the page for private mills abroad; elsewhere it is their country's, where we have one.
  const inside = folderOf(path); // already reading their country's pages: the question is what they make, not where they are
  const mill = /mill|paddy|cmr|gunny/.test(path), page = mill ? "/rice-mill-software" : PAGE[place.code];
  return (
    <div className="gbar" data-abroad-bar role="region" aria-label={`For a business in ${place.name}`}>
      <div className="gbar-in">
        <p className="gbar-text">
          <strong>{inside ? "What do you make?" : `Is your business in ${place.name}?`}</strong> {inside ? `Tell us, and we say how it would run on Svasamm One in ${place.name}.` : "We set up your currency, tax and payroll rules with you. Tell us what you make."}
        </p>
        <div className="gbar-acts">
          <a className="sv-btn sv-btn-primary gbar-btn" href={wa} target="_blank" rel="noopener" data-evt="WhatsApp Click" data-evt-loc={where}>WhatsApp us</a>
          {page && !inside && path !== page
            ? <Link className="sv-btn sv-btn-secondary gbar-btn" href={page}>{mill ? "Mills outside India" : "See your country"}</Link>
            : <Link className="sv-btn sv-btn-secondary gbar-btn" href="/pages/contact.html">Book a walkthrough</Link>}
        </div>
        <button type="button" className="gbar-x" aria-label="Close"
          onClick={() => { try { localStorage.setItem(KEY, String(Date.now())); } catch { /* private window */ } setPlace(null); send("Guide Bar Close", where); }}>
          ✕
        </button>
      </div>
    </div>
  );
}
