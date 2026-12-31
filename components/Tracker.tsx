"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track, rememberCta, rememberSolution, notePage } from "@/lib/track";

// One listener for every visitor action the site counts (15 Oct 2026). Names match
// lucoze-website and t4suite-site so one Plausible report reads across all three; each
// needs a Goal of the same name in Plausible before it shows up there.
//
//   any element with data-evt="Name" [data-evt-loc="where"]   → Name { site, location, page }
//   a link into the contact form → "Demo CTA Click" { location: its words }
//   tel: links → "Call Click" · mailto: → "Email Click" · another host → "Outbound Click"
//   a guide (main [data-read]) read to 50% / its end           → "Blog Read 50%" / "Blog Read Complete"
//   the 404 page ([data-404] on the page)                      → "404" { page }
//   a product page's [data-section] reaching mid-screen, once → "Section Seen" { section }
//   copying text that holds our phone number or e-mail         → "Contact Copy" { what }
// Sign in, WhatsApp and the contact form send their own events and are not counted twice.
const send = track;

export default function Tracker() {
  const path = usePathname();
  useEffect(() => notePage(path), [path]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("a, button");
      if (!el) return;
      const tagged = el.closest("[data-evt]");
      if (tagged) {
        send(tagged.getAttribute("data-evt")!, { location: tagged.getAttribute("data-evt-loc") ?? "" });
        return;
      }
      const href = el.getAttribute("href") ?? "";
      // Every way into the contact form is a demo request, named by the words on it.
      if (href.includes("/pages/contact.html")) {
        const words = (el.textContent ?? "").trim().slice(0, 60);
        rememberCta(words); // the form reports it as from_button
        send("Demo CTA Click", { location: words });
      }
      else if (href.startsWith("tel:")) send("Call Click", { location: "" });
      else if (href.startsWith("mailto:")) send("Email Click", { location: "" });
      else if (/^https?:\/\//.test(href) && new URL(href).host !== location.host
               && !el.classList.contains("wa-fab") && !href.includes("app.svasamm.com"))
        send("Outbound Click", { location: new URL(href).host });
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

    // How far down a product page a visitor got: each section once, when it reaches the middle of the
    // screen (a ratio would never fire for a section taller than a phone screen).
    const seen = new Set<string>();
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      for (const en of entries) {
        const id = (en.target as HTMLElement).dataset.section ?? "";
        if (!en.isIntersecting || seen.has(id)) continue;
        seen.add(id);
        io?.unobserve(en.target);
        send("Section Seen", { section: id });
      }
    }, { rootMargin: "0px 0px -50% 0px", threshold: 0 });
    document.querySelectorAll("[data-section]").forEach((el) => io?.observe(el));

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
      io?.disconnect();
    };
    // Again on every page: a <Link> swaps the page without a load, and the new page's sections and
    // guide body are new elements (4 Dec 2026: before this, only the landing page was measured).
  }, [path]);
  return null;
}
