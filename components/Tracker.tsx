"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track, rememberCta, rememberSolution, notePage } from "@/lib/track";
import { guessCountry } from "@/lib/timezone-country";

// One listener for every visitor action the site counts (15 Oct 2026). Names match
// lucoze-website and t4suite-site so one Plausible report reads across all three; each
// needs a Goal of the same name in Plausible before it shows up there.
//
// Every event also carries page_type and where = "page › section › what" (lib/track.ts, svasamm#179).
//
//   any element with data-evt="Name" [data-evt-loc="where"]   → Name { site, location, page }
//   a link into the contact form → "Demo CTA Click" { location: its words }
//   tel: links → "Call Click" · mailto: → "Email Click" · another host → "Outbound Click"
//   a guide (main [data-read]) read to 50% / its end           → "Blog Read 50%" / "Blog Read Complete"
//   the 404 page ([data-404] on the page)                      → "404" { page }
//   any section of a page at mid-screen, once / for 4 seconds  → "Section Seen" / "Section Read" { section }
//   the page scrolled to 25, 50, 75, 90%                       → "Scroll Depth" { depth }
//   a stop of the home story reached ([data-count])            → "Story Step" { location: "one paper: 3 Stores" }
//   an untagged link or button                                 → "Button Click" { section, location } · in the header "Menu Click"
//   three quick clicks on a spot / a click on a dead card      → "Rage Click" / "Dead Click" { section, location }
//   a person, not a machine                                    → "Real Visitor" { country, screen }
//   copying text that holds our phone number or e-mail         → "Contact Copy" { what }
// Sign in, WhatsApp and the contact form send their own events and are not counted twice.
const send = track;


type Hit = { t: number; x: number; y: number };
let hits: Hit[] = [];

/** The words on a thing, short: a button's own, or a card's heading. Never what somebody typed. */
const wordsOf = (el: Element) => {
  // The forms and their thank-you cards ("Thanks, <name>") carry what a person typed: they are called "form", nothing more.
  if (el.closest("[data-private]") || el.querySelector("[data-private]")) return "form";
  if (el.matches("input, select, textarea")) return el.id || el.tagName.toLowerCase();
  const h = el.querySelector("h2, h3, strong, img[alt]");
  return ((h instanceof HTMLImageElement ? h.alt : h?.textContent) || el.getAttribute("aria-label") || el.textContent || el.getAttribute("alt") || el.tagName).trim().slice(0, 60);
};

/** A section's name: the one we gave it, else its heading. */
function nameOf(el: Element | null | undefined): string {
  if (!el) return "";
  if (el.matches("header")) return "menu";
  if (el.matches("footer")) return "footer";
  if (el.matches(".gbar")) return "bar";
  const given = (el as HTMLElement).dataset.section || el.id;
  if (given) return given;
  // The same part has the same name on every page: the one with the title is "hero", the questions are "faq".
  if (el.querySelector("h1")) return "hero";
  if (/^frequently asked/i.test(el.querySelector("h2")?.textContent ?? "")) return "faq";
  return ( [...el.querySelectorAll("h1, h2, h3")].find((h) => !h.closest("[data-private]"))?.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 50);
}

// Most visits from Singapore and the US are machines: zero seconds, no source (30 days to 31 Dec 2026). A person is somebody
// who moved, touched or typed AND was there for five seconds. Once a visit, with the country the browser's clock says.
const REAL = "sv-real";
function realVisitor() {
  try { if (sessionStorage.getItem(REAL)) return; } catch { /* private window: counted once a load */ }
  const kinds = ["pointermove", "touchstart", "keydown", "wheel"] as const, from = Date.now();
  const act = (e: Event) => {
    if (!e.isTrusted || Date.now() - from < 5000) return;
    off();
    try { sessionStorage.setItem(REAL, "1"); } catch { /* as above */ }
    send("Real Visitor", { country: guessCountry() ?? "(unknown)", screen: innerWidth <= 860 ? "phone" : "desk" });
  };
  const off = () => kinds.forEach((k) => removeEventListener(k, act));
  kinds.forEach((k) => addEventListener(k, act, { passive: true }));
  return off;
}

export default function Tracker() {
  const path = usePathname();
  useEffect(() => notePage(path), [path]);
  useEffect(realVisitor, []);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const at = e.target as Element, el = at.closest?.("a, button, summary, input, select, textarea, label");
      const section = nameOf(at.closest?.("header, footer, .gbar, main section"));
      // Three quick clicks on one spot: something looked broken or slow.
      hits = hits.filter((h) => e.timeStamp - h.t < 900 && Math.hypot(h.x - e.clientX, h.y - e.clientY) < 30);
      hits.push({ t: e.timeStamp, x: e.clientX, y: e.clientY });
      if (hits.length === 3) send("Rage Click", { section, location: wordsOf(el ?? at) });
      if (!el) {
        // A click on a card, a drawing or a picture that goes nowhere: people think it is a button.
        const thing = at.closest?.(".sv-card, .ml-box, figure, svg, img, .ct-tile, .ms > div");
        if (thing && !String(getSelection() ?? "")) send("Dead Click", { section, location: wordsOf(thing) });
        return;
      }
      const tagged = el.closest("[data-evt]");
      if (tagged) {
        send(tagged.getAttribute("data-evt")!, { section, location: tagged.getAttribute("data-evt-loc") ?? "" });
        return;
      }
      const href = el.getAttribute("href") ?? "";
      // Every way into the contact form is a demo request, named by the words on it.
      if (href.includes("/pages/contact.html")) {
        const words = (el.textContent ?? "").trim().slice(0, 60);
        rememberCta(words); // the form reports it as from_button
        send("Demo CTA Click", { section, location: words });
      }
      else if (href.startsWith("tel:")) send("Call Click", { location: "" });
      else if (href.startsWith("mailto:")) send("Email Click", { location: "" });
      else if (/^https?:\/\//.test(href) && new URL(href).host !== location.host
               && !el.classList.contains("wa-fab") && !href.includes("app.svasamm.com"))
        send("Outbound Click", { location: new URL(href).host });
      else if (section === "menu") send("Menu Click", { location: wordsOf(el) });
      else if (el.matches("a, button:not([aria-expanded])") && !el.classList.contains("wa-fab")) send("Button Click", { section, location: wordsOf(el) });
    };
    document.addEventListener("click", onClick);

    const solution = document.querySelector<HTMLElement>("[data-solution]")?.dataset.solution;
    if (solution) rememberSolution(solution);

    if (document.querySelector("[data-404]")) send("404", { location: document.referrer });

    // Reading depth: how far down the guide's own body the reader got, each mark once.
    const body = document.querySelector("[data-read]") as HTMLElement | null;
    let half = false, done = false;
    const onScroll = () => {
      if (!body) return;
      const r = body.getBoundingClientRect();
      const read = (innerHeight - r.top) / r.height;
      if (!half && read >= 0.5) { half = true; send("Blog Read 50%", { location: "" }); }
      if (!done && read >= 0.95) { done = true; send("Blog Read Complete", { location: "" }); }
    };
    // Once now too: a reader who scrolled before the page woke up was not counted (31 Dec 2026).
    if (body) { addEventListener("scroll", onScroll, { passive: true }); onScroll(); }

    // Which parts of a page are reached, and which are read. Seen = it came to the middle of the screen; Read = it stayed
    // there for four seconds. Seen high and Read low means people scroll past it (Mithun, 31 Dec 2026, svasamm#160).
    const seen = new Set<string>(), waits = new Map<Element, ReturnType<typeof setTimeout>>();
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      for (const en of entries) {
        const id = nameOf(en.target);
        clearTimeout(waits.get(en.target));
        if (!en.isIntersecting || !id) continue;
        const once = (name: string) => { if (!seen.has(name + id)) { seen.add(name + id); send(name, { section: id }); } };
        once("Section Seen");
        waits.set(en.target, setTimeout(() => { if (!document.hidden) once("Section Read"); }, 4000));
      }
    }, { rootMargin: "-49% 0px -50% 0px", threshold: 0 });
    document.querySelectorAll("main section").forEach((el) => io?.observe(el));

    // How far down the page, and how far along a story ([data-count]), each mark once.
    const marks = [25, 50, 75, 90];
    const deep = () => {
      const p = ((scrollY + innerHeight) / document.documentElement.scrollHeight) * 100;
      while (scrollY > 0 && marks.length && p >= marks[0]) send("Scroll Depth", { depth: `${marks.shift()}%` });
    };
    addEventListener("scroll", deep, { passive: true });
    const stops = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      for (const en of entries) if (en.isIntersecting) { stops?.unobserve(en.target); send("Story Step", { location: (en.target as HTMLElement).dataset.count! }); }
    }, { rootMargin: "-49% 0px -50% 0px" });
    document.querySelectorAll("[data-count]").forEach((el) => stops?.observe(el));

    // Copying our number or address instead of tapping it is still someone reaching for us.
    const onCopy = () => {
      const t = String(getSelection() ?? "").replace(/\s/g, "");
      if (t.includes("9007793575")) send("Contact Copy", { what: "phone" });
      else if (/@svasamm\.com/i.test(t)) send("Contact Copy", { what: "email" });
    };
    document.addEventListener("copy", onCopy);

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("copy", onCopy);
      removeEventListener("scroll", onScroll);
      removeEventListener("scroll", deep);
      waits.forEach(clearTimeout);
      io?.disconnect();
      stops?.disconnect();
    };
    // Again on every page: a <Link> swaps the page without a load, and the new page's sections and
    // guide body are new elements (4 Dec 2026: before this, only the landing page was measured).
  }, [path]);
  return null;
}
