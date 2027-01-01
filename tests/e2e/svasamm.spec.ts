// svasamm.com's own behaviour (15 Oct 2026) — the things built in this round that the
// shared site.spec.ts (same file in all three site repos) does not know about. Runs against
// the BUILT site like the rest of the suite.
import { test, expect, type Page } from "@playwright/test";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { TEAM } from "../../lib/team";
import { PRODUCT_MOMENTS } from "../../lib/product-moments";
import { FOOD_GUIDE_SLUGS } from "../../lib/food-articles";
import { NOT_INDEXED } from "../../lib/indexing";
import { pageType } from "../../lib/track";
import { HOME_MODULES } from "../../lib/home-modules";
import { ROAD } from "../../lib/iso";
import { WALKS } from "../../lib/screen-walks";
import { coverOf } from "../../lib/covers";
import { ALL_CARDS, HUB_CARDS } from "../../lib/resources";
import { HERO_ART } from "../../lib/hero-art";
import { PAPER, STORIES, TRADES } from "../../lib/home-stories";
import { DEPT } from "../../lib/departments";
import { GLOBAL_PAIRS } from "../../lib/global-pages";
import { pickThree } from "../../lib/picks";
import { PLANT, PROCESSES, type ProcessId } from "../../lib/processes";
import { MILLS } from "../../lib/mills";
import { MILLINGO_NEXT } from "../../lib/millingo-next";
import { CMR_STATES } from "../../lib/cmr-states";
import { MILL_PAGE_BY_SLUG } from "../../lib/mill-pages";
import { MILLINGO_FEATURES } from "../../lib/millingo-features";
import { WHATSAPP_FROM } from "../../lib/millingo-plans";
import { RELEASE_CHANGED, RELEASE_DAY } from "../../lib/release-changed";
import { AUTOMATION_NAV, FOLDERS } from "../../lib/country-nav";

const urls = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

// Records what the page would send to Plausible.
async function recordEvents(page: Page) {
  const events: { name: string; props: Record<string, string> }[] = [];
  await page.exposeFunction("__rec", (name: string, props: Record<string, string>) => events.push({ name, props }));
  await page.addInitScript(() => {
    (window as unknown as { plausible: unknown }).plausible = (n: string, o?: { props?: Record<string, string> }) =>
      (window as unknown as { __rec: (n: string, p: unknown) => void }).__rec(n, o?.props ?? {});
  });
  return events;
}

test.describe("every page", () => {
  // Each test below loads every sitemap page (78 on 27 Nov 2026); under a loaded machine 30 s was not
  // enough for the loop, though no single page was slow.
  test.describe.configure({ timeout: 120_000 });
  // 15 Oct: a bold marker put in an intro (which is not rendered bold) showed as "**" on the page.
  // 5 Dec: a body paragraph showed "[Millingo](/pages/millingo.html)" — a link left as raw text.
  test("no raw ** or [label](/path) markers in any page's text", async ({ page }) => {
    const bad: string[] = [];
    for (const u of urls) {
      await page.goto(u);
      const text = await page.locator("body").innerText();
      if (text.includes("**") || /\]\(\//.test(text)) bad.push(u);
    }
    expect(bad).toEqual([]);
  });

  // 31 Dec 2026: a new page asked for a drawing nobody had generated, and every test passed.
  test("every picture a page asks for is in the build", async ({ request }) => {
    const missing = new Set<string>();
    for (const u of urls) {
      const html = await (await request.get(u)).text();
      for (const m of html.matchAll(/<img[^>]*?\ssrc="(\/[^"]+)"/g)) {
        const f = decodeURIComponent(m[1].split("?")[0]);
        if (!existsSync(`out${f}`)) missing.add(`${u} ${f}`);
      }
    }
    expect([...missing]).toEqual([]);
  });

  // Claims that were on the site and are not true of the code (checked 12 and 15 Oct, 17 Nov 2026), and
  // the byline title: Mithun is Co-Founder, as on /team (22 Oct 2026).
  test("no claim the code does not support", async ({ page }) => {
    const banned = [/self-hostable/i, /ABDM-ready/i, /geofenc/i, /camp-pick app/i, /\bSauda\b/, /multi-unit consolidation/i, /levy memos?/i, /founded 2022|since 2019/i, /(?<!Co-)\bFounder\b/,
      // 17 Nov 2026: production and multi-company were claimed on the ERP pages and are not built.
      /\bYes\W+(BOMs?|bills? of material)/i, /multi-entity consolidation/i, /inter-company/i, /true cost per unit/i,
      // 17 Nov 2026: Millingo is English only (packages/millingo strings: en), and the IRP link is a stand-in and
      // an e-way bill is only a number typed in (modules/books einvoice.go StubIRP, entry.go).
      /(Bengali|Hindi|local-language) support\b/i, /work in (Bengali|Hindi)\b/i, /e-invoice (and|&) e-way bill/i, /e-invoice board/i,
      // 26 Dec 2026: Millingo's plans are by capacity; the old ones, split by feature, are gone (svasamm#135).
      /Starter, Professional|Professional (adds|and Enterprise|or Enterprise)|Enterprise adds/, /₹5,500/,
      // Millingo on a phone only says to open it on a computer; the kanta's weight is typed, never read by cable
      /Millingo runs[^.]*phone/i];
    const bad: string[] = [];
    for (const u of urls) {
      await page.goto(u);
      const meta = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
      const text = `${await page.locator("main").innerText()}\n${meta}`;
      const blocks = await page.locator("main").evaluate((m) =>
        [...m.querySelectorAll("p, li, td, th, dd, dt, summary, h1, h2, h3, h4, figcaption")].map((e) => e.textContent ?? ""));
      // A folded FAQ answer is not in the page until opened; Google reads it from the FAQPage data.
      const answers = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => {
        const out: string[] = [];
        const walk = (o: unknown): void => {
          if (Array.isArray(o)) o.forEach(walk);
          else if (o && typeof o === "object") {
            const r = o as Record<string, unknown>;
            if (r["@type"] === "Answer" && typeof r.text === "string") out.push(r.text);
            Object.values(r).forEach(walk);
          }
        };
        for (const e of els) { try { walk(JSON.parse(e.textContent ?? "")); } catch { /* not ours */ } }
        return out;
      });
      const all = [...blocks, ...answers, meta].join("\n");
      for (const re of banned) if (re.test(text)) bad.push(`${u} ${re}`);
      // A statutory integration abroad is "planned with you" (Mithun, 31 Dec 2026; "local partner on request" before that):
      // svasamm-platform has none of them ready. A sentence naming one and saying we set it up must also say so.
      for (const sentence of all.split(/(?<=[.?!])\s+|\n|(?<=\?)(?=\S)/).filter((x) => !x.trim().endsWith("?")))
        if (/\b(WPS|Wage Protection|ZATCA|GOSI|CPF|InvoiceNow|PAYE|Full Payment Submission|Making Tax Digital|e-invoicing)\b/i.test(sentence) &&
            /\b(set up|prepared|onboarding|ready to pay|ready for)\b/i.test(sentence) && !/on request|plan(ned)? (it )?with you|with you before/i.test(sentence))
          bad.push(`${u} statutory: ${sentence.slice(0, 120)}`);
    }
    expect(bad).toEqual([]);
  });
});

test("article tables have column titles and a title on every row", async ({ page }) => {
  await page.goto("/pages/customized-software-for-your-industry.html");
  const table = page.locator("main table").first();
  await expect(table.locator("thead th")).toHaveCount(3);
  const rows = await table.locator("tbody tr").count();
  await expect(table.locator('tbody th[scope="row"]')).toHaveCount(rows);
});

// Healthcare advertising is regulated; the rules article must say where its facts come from, and
// no healthcare page may go back to telling a facility that asking patients for reviews is simply
// fine (the NMC's 6 Oct 2026 guidelines, Explanation V to clause 3.2, make that a question for the
// facility's legal advisor). Wording checked on 3 Nov 2026 against the notice itself.
test("healthcare rules: the NMC notice is cited and review-asking is not called fine", async ({ page }) => {
  await page.goto("/pages/healthcare-advertising-rules-india.html");
  const rules = (await page.locator("main").innerText()).replace(/\s+/g, " ");
  expect(rules).toContain("R-13014/01/2024-Ethics");
  expect(rules).toContain("6 October 2026");
  expect(rules).toContain("engage any third party for marketing medical services");
  for (const slug of ["google-business-profile-for-clinics", "digital-marketing-for-nursing-homes", "clinic-seo-west-bengal"]) {
    await page.goto(`/pages/${slug}.html`);
    const text = (await page.locator("main").innerText()).replace(/\s+/g, " ");
    expect(text, slug).not.toMatch(/Yes, genuinely|asking happy patients|reviews \(asking for them|You can invite genuine reviews/i);
  }
});

test("bold key facts render as bold, not as asterisks", async ({ page }) => {
  await page.goto("/pages/punjab-release-order-paddy-allotment.html");
  await expect(page.locator("main strong", { hasText: "only 99.50 of 105.64 LMT" })).toHaveCount(1);
});

test("resources lists the journeys, which the article grid cannot", async ({ page }) => {
  await page.goto("/resources");
  await expect(page.locator('main a[href="/pages/millingo-paddy-in-rice-out.html"]')).toBeVisible();
  await expect(page.locator('main a[href="https://t4suite.com/how-it-works"]')).toBeVisible();
});

test("resources: chips filter, the chosen chip is marked, the sort shares their line", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/resources");
  const all = await page.locator('a[data-evt="Resource Click"]').count();
  expect(all).toBeGreaterThan(50);
  await page.locator(".sv-res-chip", { hasText: "Rice mills & CMR" }).click();
  await expect(page.locator(".sv-res-chip[data-on]")).toHaveText(/Rice mills & CMR/);
  const rice = await page.locator('a[data-evt="Resource Click"]').count();
  expect(rice).toBeGreaterThan(0);
  expect(rice).toBeLessThan(all);
  const top = (sel: string) => page.locator(sel).first().evaluate((el) => Math.round(el.getBoundingClientRect().top));
  expect(Math.abs((await top("select")) - (await top(".sv-res-chip")))).toBeLessThan(10);
});

test("a guide has a contents list that links to its sections, and read-next cards", async ({ page }) => {
  await page.goto("/pages/up-paddy-procurement-cmr-2026-27.html");
  const links = page.locator('nav[aria-label="In this post"] a');
  expect(await links.count()).toBeGreaterThanOrEqual(3);
  const href = await links.first().getAttribute("href");
  await expect(page.locator(href!)).toHaveCount(1);
  expect(await page.locator('a[data-evt="Related Click"]').count()).toBeGreaterThan(0);
});

test("tracking: demo click, reading depth and a 404 are counted", async ({ page }) => {
  const events = await recordEvents(page);
  await page.goto("/pages/custom-milled-rice-cmr-process.html");
  await page.mouse.wheel(0, 40000);
  await expect.poll(() => events.map((e) => e.name)).toContain("Blog Read Complete");
  expect(events.map((e) => e.name)).toContain("Blog Read 50%");
  await page.evaluate(() => document.addEventListener("click", (e) => e.preventDefault(), true));
  await page.locator('main a[href^="/pages/contact.html"]').first().click();
  await expect.poll(() => events.find((e) => e.name === "Demo CTA Click")?.props.location ?? "").not.toBe("");
  await page.goto("/no-such-page");
  await expect.poll(() => events.map((e) => e.name)).toContain("404");
});

test("Sign in names the site; WhatsApp opens with an inviting message", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('header a[href*="app.svasamm.com"]').first()).toHaveAttribute("href", /utm_source=svasamm\.com/);
  // Sign in opens the app in its own tab, so the site stays open (Mithun, 9 Nov 2026).
  for (const a of await page.locator('a[href*="app.svasamm.com"]').all()) await expect(a).toHaveAttribute("target", "_blank");
  // the link is built after the page mounts, so wait for it rather than read it once
  await expect(page.locator("a.wa-fab")).toHaveAttribute("href", /919007793575.*text=Hi%20Svasamm%2C%20I'd%20like%20to%20know%20how%20you%20can%20help%20my%20business\./);
});

// The guide bar (13 Nov 2026, components/GuideBar.tsx): not there on arrival, up once the reader
// is halfway, gone while the closing card shows, and closed means closed on the next guide too.
test("guide bar: halfway up, hides at the closing card, stays closed", async ({ page }) => {
  const events = await recordEvents(page);
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto("/pages/custom-milled-rice-cmr-process.html");
  const bar = page.locator("[data-guide-bar]");
  await expect(bar).toBeHidden();
  await page.evaluate(() => {
    const b = document.querySelector("[data-read]") as HTMLElement;
    scrollTo(0, b.offsetTop + b.offsetHeight * 0.55 - innerHeight);
  });
  await expect(bar).toBeVisible();
  await expect(bar.getByRole("link", { name: "Book a walkthrough" })).toHaveAttribute("href", "/pages/contact.html?solution=millingo");
  expect(events.some((e) => e.name === "Guide Bar Shown")).toBe(true);
  await page.evaluate(() => document.querySelector("[data-guide-cta]")!.scrollIntoView({ block: "center" }));
  await expect(bar).toBeHidden();
  await page.evaluate(() => scrollTo(0, (document.querySelector("[data-read]") as HTMLElement).offsetTop + 2400));
  await expect(bar).toBeVisible();
  await bar.getByRole("button", { name: "Close" }).click();
  await expect(bar).toBeHidden();
  await page.goto("/pages/rice-mill-yield-recovery.html");
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight * 0.6));
  await page.waitForTimeout(400);
  await expect(page.locator("[data-guide-bar]")).toBeHidden();
  // Not on a page that is not a guide, nor on pricing, contact or a Svasamm Digital or DMS page.
  for (const path of ["/pricing", "/privacy", "/pages/contact.html", "/pages/digital-schools.html", "/pages/dms.html"]) {
    await page.goto(path);
    await expect(page.locator("[data-guide-bar]")).toHaveCount(0);
  }
});

// The guide bar on the product pages (2 Dec 2026): its words, its walkthrough link, and none on the header's old links.
const BAR_PAGES: [string, string, string][] = [
  ["/pages/millingo.html", "Ask us how Millingo handles it.", "millingo"],
  ["/pages/hrms.html", "Ask us how Svasamm People handles it.", "hrms"],
  ["/pages/service-desk.html", "Ask us how Svasamm After-sales Service handles it.", "service-desk"],
  ["/erp-software", "Ask us how Svasamm ERP handles it.", "erp"],
  ["/construction-erp-software", "Ask us how Svasamm runs a construction business.", "erp"],
  ["/manufacturing-erp-software", "Ask us how Svasamm runs a manufacturing business.", "erp"],
  ["/steel-industry-erp-software", "Ask us how Svasamm runs a steel business.", "erp"],
  ["/automotive-erp-software", "Ask us how Svasamm runs an auto parts business.", "erp"],
  ["/textile-erp-software", "Ask us how Svasamm runs a textile business.", "erp"],
  ["/rice-mill-software", "Ask us how Svasamm runs a rice mill business.", "millingo"],
  ["/retail-erp-software", "Ask us how Svasamm runs a retail business.", "erp"],
  ["/distribution-management-software", "Ask us how Svasamm runs a distribution business.", "erp"],
  ["/healthcare-erp-software", "Ask us how Svasamm runs a healthcare business.", "erp"],
  ["/consulting-erp-software", "Ask us how Svasamm runs a professional services business.", "erp"],
];
for (const [path, words, solution] of BAR_PAGES) {
  test(`guide bar on ${path}: its words and the pre-selected solution`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto(path);
    const bar = page.locator("[data-guide-bar]");
    await expect(bar).toBeHidden();
    // Scroll again until the bar shows: under a full suite's load the first scroll can land before
    // the page has hydrated and is listening (3 reds on Linux, 2 Dec 2026; 33/33 alone).
    await expect(async () => {
      await page.evaluate(() => {
        const b = document.querySelector("[data-read]") as HTMLElement;
        scrollTo(0, 0);
        scrollTo(0, b.offsetTop + b.offsetHeight * 0.55 - innerHeight);
      });
      await expect(bar).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 10000 });
    await expect(bar).toContainText(words);
    await expect(bar.getByRole("link", { name: "Book a walkthrough" })).toHaveAttribute("href", `/pages/contact.html?solution=${solution}`);
    await page.evaluate(() => document.querySelector("[data-guide-cta]")!.scrollIntoView({ block: "center" }));
    await expect(bar).toBeHidden();
  });
}

test("header: three menus, Pricing, Sign in and Talk to us, no Contact link", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto("/pricing");
  const header = page.locator("header").first();
  await expect(header.getByRole("button", { name: /^(Products|Industries|Resources)$/ })).toHaveCount(3);
  await expect(header.getByRole("link", { name: "Pricing", exact: true })).toBeVisible();
  // The row fits at the narrowest width that shows it, and a country's folder shows no rupee price (svasamm#181).
  for (const width of [862, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await header.evaluate((h) => h.scrollWidth - h.clientWidth), String(width)).toBeLessThanOrEqual(0);
    const boxes = await header.locator("nav > *, nav + div > *").evaluateAll((l) => l.map((e) => e.getBoundingClientRect()).filter((b) => b.width).map((b) => [b.left, b.right, b.height]));
    for (let i = 1; i < boxes.length; i++) expect(boxes[i][0], `${width}: item ${i}`).toBeGreaterThanOrEqual(boxes[i - 1][1]);
    for (const b of boxes) expect(b[2], `${width}: one line each`).toBeLessThan(56);
  }
  await expect(header.getByRole("link", { name: "Contact", exact: true })).toHaveCount(0);
  await expect(header.getByRole("link", { name: "Talk to us" })).toBeVisible();
  await expect(page.locator("footer").getByRole("link", { name: "Pricing" }).first()).toBeAttached();
  await expect(page.getByRole("link", { name: "Back to site" })).toHaveCount(0);
});

// Mithun, 1 Jan 2027, svasamm#181: choose what you run, and the plans say how they differ.
test("pricing: a mill or a factory is chosen, its plan is marked, and no two plans read the same", async ({ page }) => {
  await page.goto("/pricing");
  const pr = page.locator(".pr"), cards = pr.locator(".ml-plan");
  const said = await cards.locator("ul").allInnerTexts();
  expect(new Set(said).size).toBe(4);
  for (const [tonnes, plan] of [[20, "Starter"], [25, "Growth"], [60, "Growth"], [65, "Scale"], [150, "Enterprise"]] as const) {
    await pr.locator("#pr-t").fill(String(tonnes));
    await expect(pr.locator(".ml-plan[data-fit] h2")).toContainText(plan);
  }
  await pr.getByRole("button", { name: "Flour mill" }).click();
  await expect(cards.first()).toContainText("Up to 24 tonnes of wheat a day");
  await expect(pr.locator(".pr-all")).not.toContainText("CMR");
  await expect(pr.locator(".pr-all")).toContainText("quoted once");
  await pr.getByRole("button", { name: "Another factory" }).click();
  await expect(pr).toContainText("From ₹9,999");
  await expect(cards.first()).toBeHidden();
  for (const a of await pr.locator(".pr-trades a").all()) expect((await page.request.get((await a.getAttribute("href"))!)).status()).toBe(200);
  await page.goto("about:blank");
  await page.goto("/pricing#dal");
  await expect(cards.first()).toContainText("tonnes of pulses a day");
});

// Mithun, 1 Jan 2027, svasamm#182: the number was cut after six digits.
test("a ten-digit phone number is read in full on the contact form, desk and phone", async ({ page }) => {
  for (const width of [1440, 1100, 870, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/pages/contact.html");
    const box = page.locator("#cf-phone");
    await box.fill("98300 12345");
    expect(await box.evaluate((e: HTMLInputElement) => e.scrollWidth - e.clientWidth), String(width)).toBeLessThanOrEqual(0);
  }
});

test("journey: scrolling to a stage shows its screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/pages/millingo-paddy-in-rice-out.html");
  await page.evaluate(() => document.getElementById("qc")!.scrollIntoView({ block: "center" }));
  await expect(page.locator(".jv-hold img:not([hidden])")).toHaveAttribute("src", /qc\.webp/);
  await page.goto("/pages/millingo.html");
  expect(await page.locator('a[href^="/pages/millingo-paddy-in-rice-out.html#"]').count()).toBe(4);
});

test("team: every person, and nobody taken off, the facts, and You? leading to the openings", async ({ page }) => {
  await page.goto("/team");
  await expect(page.locator(".tm-card:not(.tm-you)")).toHaveCount(TEAM.length);
  await expect(page.locator(".tm-back")).toHaveCount(TEAM.length);
  await expect(page.locator("main")).not.toContainText("Tanya");
  await expect(page.locator(".tm-fact-n").first()).toHaveText("April 2024");
  await page.locator("a.tm-you").click();
  await expect(page).toHaveURL(/\/jobs$/);
});

test("jobs: chips filter, each role is a Google job listing", async ({ page }) => {
  await page.goto("/jobs");
  const roles = await page.locator("main article").count();
  expect(roles).toBeGreaterThan(0);
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(ld.join("").match(/"JobPosting"/g)?.length).toBe(roles);
  await page.locator(".sv-res-chip", { hasText: "Engineering" }).click();
  await expect(page.locator("main article")).toHaveCount(1);
});

test("jobs: the form refuses what it must, and sends a résumé it accepts", async ({ page }) => {
  let sent: Record<string, unknown> | null = null;
  await page.route(/execute-api/, async (r) => {
    if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "Content-Type" } });
    sent = JSON.parse(r.request().postData() ?? "{}");
    return r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}', headers: { "access-control-allow-origin": "*" } });
  });
  await page.goto("/jobs");
  await page.getByRole("button", { name: "Apply for this role" }).first().click();
  await page.getByRole("button", { name: "Send application" }).click();
  await expect(page.locator('[role="dialog"] [role="alert"]')).toHaveCount(4);
  await page.fill("#ap-name", "Asha Roy");
  await page.fill("#ap-email", "asha@example.com");
  await page.fill("#ap-phone", "831731993212");
  await page.setInputFiles("#ap-file", { name: "cv.docx", mimeType: "application/octet-stream", buffer: Buffer.from("PK") });
  await page.getByRole("button", { name: "Send application" }).click();
  await expect(page.locator('[role="dialog"]')).toContainText("Enter a 10-digit mobile number");
  await expect(page.locator('[role="dialog"]')).toContainText("Only a PDF");
  await page.fill("#ap-phone", "098300 12345"); // the trunk 0 goes; the picker's +91 comes first
  await page.setInputFiles("#ap-file", { name: "cv.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\nx") });
  await page.getByRole("button", { name: "Send application" }).click();
  await expect(page.locator('[role="status"]')).toContainText("Thank you, Asha");
  expect(sent).toMatchObject({ kind: "job", name: "Asha Roy", phone: "+91 98300 12345", resume: { name: "cv.pdf" } });
});

// One AI-crawler rule on all three sites (Mithun, 9 Nov 2026): every AI bot, training as well as
// search, may read the whole site. A named group replaces "*" for that bot, so check the bot's own group.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];
test("robots.txt lets every AI crawler read the site", async ({ request }) => {
  const text = await (await request.get("/robots.txt")).text();
  const groups: { agents: string[]; rules: string[] }[] = [];
  let open = false;
  for (const raw of text.split("\n")) {
    const line = raw.replace(/#.*/, "").trim();
    const m = line.match(/^([A-Za-z-]+):\s*(.*)$/);
    if (!m) continue;
    const [k, v] = [m[1].toLowerCase(), m[2].trim()];
    if (k === "user-agent") {
      if (!open) groups.push({ agents: [], rules: [] });
      groups[groups.length - 1].agents.push(v.toLowerCase());
      open = true;
    } else if (k === "allow" || k === "disallow") {
      if (groups.length) groups[groups.length - 1].rules.push(`${k}:${v}`);
      open = false;
    }
  }
  for (const bot of AI_BOTS) {
    const g = groups.find((x) => x.agents.includes(bot.toLowerCase()));
    expect(g, `${bot} is named`).toBeTruthy();
    expect(g!.rules, bot).toContain("allow:/");
    expect(g!.rules, bot).not.toContain("disallow:/");
  }
});

// IndexNow (9 Nov 2026): the key the deploy step sends must be served at /<key>.txt, or Bing
// refuses every submission. The step lives in .github/workflows/deploy.yml.
test("the IndexNow key file serves the deploy step's key", async ({ request }) => {
  const fs = await import("node:fs");
  const key = fs.readFileSync(".github/workflows/deploy.yml", "utf8").match(/INDEXNOW_KEY: ([0-9a-f]{32})/)![1];
  const res = await request.get(`/${key}.txt`);
  expect(res.status()).toBe(200);
  expect((await res.text()).trim()).toBe(key);
});

// The product moment (10 Nov 2026): each listed guide shows its Millingo box ONCE, directly after
// the section it names. A renamed heading would make the box vanish silently; this catches it.
for (const [slug, m] of Object.entries(PRODUCT_MOMENTS)) {
  test(`product moment on ${slug} sits after "${m.after}"`, async ({ page }) => {
    await page.goto(`/pages/${slug}.html`);
    const box = page.locator("main aside[data-product-moment]");
    await expect(box).toHaveCount(1);
    await expect(box).toContainText(m.text);
    // Jaggery's box leads to the food hub, the four other mills' each to its own software page (svasamm#150),
    // every other box to Millingo.
    const to = slug === "jaggery-plant" ? "/pages/erp-for-food-industry.html"
      : FOOD_GUIDE_SLUGS.has(slug) ? `/pages/${slug.replace("business", "software")}.html` : "/pages/millingo.html";
    await expect(box.locator(`a[href="${to}"]`)).toHaveCount(1);
    // WS-18: a Millingo guide's box leads with the demo request, and the guide ends on it too.
    if (!FOOD_GUIDE_SLUGS.has(slug)) {
      await expect(box.getByRole("link", { name: "Book a Millingo demo" })).toHaveAttribute("href", "/pages/contact.html?solution=millingo");
      await expect(page.locator("[data-guide-cta]").getByRole("link", { name: "Book a Millingo demo" })).toHaveCount(1);
      await expect(page.getByText("Explore Millingo")).toHaveCount(0);
    }
    const before = await box.evaluate((el) => {
      let n = el.previousElementSibling;
      while (n && n.tagName !== "H2") n = n.previousElementSibling;
      return n?.textContent?.trim();
    });
    expect(before).toBe(m.after);
  });
}

// Svasamm Digital, healthcare and schools (Mithun, 10 Nov 2026): live for a link, kept out of Google. The page says
// noindex AND the sitemap leaves it out, from one list (lib/indexing.ts).
test("Svasamm Digital pages (healthcare and schools) are live, noindex, and not in the sitemap", async ({ page }) => {
  expect(NOT_INDEXED.size).toBeGreaterThanOrEqual(17);
  for (const s of ["digital-healthcare.html", "digital-schools.html", "school-website-design.html", "clinic-seo-west-bengal.html"])
    expect(NOT_INDEXED.has(s), s).toBe(true);
  for (const slug of NOT_INDEXED) {
    expect(urls, slug).not.toContain(`/pages/${slug}`);
    const r = await page.goto(`/pages/${slug}`);
    expect(r?.status(), slug).toBe(200);
    await expect(page.locator('meta[name="robots"]'), slug).toHaveAttribute("content", /noindex/);
  }
  await page.goto("/pages/millingo.html");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index/);
});

// "Svasamm One" in the titles (Mithun, 10 Nov 2026) — only where the page is about it.
test("the home and Solutions titles carry Svasamm One", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/^Svasamm One: One System for the Whole Factory/);
  await page.goto("/pages/services.html");
  await expect(page).toHaveTitle(/Svasamm One/);
});

// The contact form's real path against a stand-in for the Lambda (10 Nov 2026): it refuses what it
// must, the country picker sets the dial code, and the lead is posted once with "+<code> <number>".
// The route catches the real endpoint, so a test never reaches AWS.
test("contact form: refuses what it must, then posts the lead with the phone's country code", async ({ page }) => {
  const posts: Record<string, unknown>[] = [];
  await page.route(/execute-api/, async (r) => {
    if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "Content-Type" } });
    posts.push(JSON.parse(r.request().postData() ?? "{}"));
    return r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}', headers: { "access-control-allow-origin": "*" } });
  });
  await page.goto("/pages/contact.html?solution=millingo");
  for (const id of ["cf-name", "cf-phone"]) await expect(page.locator(`label[for="${id}"]`), id).toContainText("*");
  for (const id of ["cf-email", "cf-company"]) await expect(page.locator(`label[for="${id}"]`), id).not.toContainText("*");
  await expect(page.locator("#cf-phone-cc")).toHaveValue("IN");
  await page.getByRole("button", { name: /walkthrough/i }).click();
  await expect(page.locator("form [role=alert]")).toHaveCount(2);
  await page.fill("#cf-name", "Asha Roy");
  await page.fill("#cf-email", "asha@roy.in");
  await page.fill("#cf-phone", "98300");
  await page.getByRole("button", { name: /walkthrough/i }).click();
  await expect(page.locator("#cf-phone-err")).toBeVisible();
  await page.selectOption("#cf-phone-cc", "GB");
  await expect(page.locator(".sv-cc")).toContainText("+44");
  await page.fill("#cf-phone", "07700 900123");
  expect(posts).toHaveLength(0);
  await page.getByRole("button", { name: /walkthrough/i }).click();
  await expect(page.getByText("Thanks, Asha")).toBeVisible();
  expect(posts).toHaveLength(1);
  expect(posts[0]).toMatchObject({ name: "Asha Roy", email: "asha@roy.in", phone: "+44 7700 900123", source: "svasamm-contact" });
});

// 25 Dec 2026 (WS-23): a mill owner with no e-mail address can still send the form, and the header's
// "Talk to us" on a rice guide arrives with Millingo chosen.
test("contact form: no e-mail needed, and a rice-guide reader arrives with Millingo chosen", async ({ page }) => {
  const posts: Record<string, unknown>[] = [];
  await page.route(/execute-api/, async (r) => {
    if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "Content-Type" } });
    posts.push(JSON.parse(r.request().postData() ?? "{}"));
    return r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}', headers: { "access-control-allow-origin": "*" } });
  });
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/pages/gunny-bags-cmr-state-by-state.html");
  await page.locator("header").getByRole("link", { name: "Talk to us" }).click();
  await page.waitForURL(/contact\.html$/);
  await expect(page.locator("#cf-product")).toHaveValue(/^Millingo/);
  await page.fill("#cf-name", "Asha Roy");
  await page.fill("#cf-phone", "98300 12345");
  await page.getByRole("button", { name: /walkthrough/i }).click();
  await expect(page.getByText("Thanks, Asha")).toBeVisible();
  expect(posts[0]).toMatchObject({ email: "", phone: "+91 98300 12345", product: "Millingo — Rice Mill ERP" });
});

// The way to ask is on the first screen, on a desk and on a phone (25 Dec 2026, WS-22 to WS-24).
for (const [w, h] of [[1366, 768], [390, 844]] as const)
  test(`the first screen at ${w}px offers the demo, the phone and the form`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    const bottom = async (l: ReturnType<typeof page.locator>) => { const b = (await l.boundingBox())!; return b.y + b.height; };
    await page.goto("/pages/millingo.html");
    expect(await bottom(page.locator('[data-section="hero"] a[href*="contact.html?solution=millingo"]'))).toBeLessThan(h);
    expect(await bottom(page.locator('[data-section="hero"] a[href^="tel:"]'))).toBeLessThan(h);
    await expect(page.locator('[data-section="hero"]')).not.toContainText("₹"); // prices: /pricing only (svasamm#181)
    await expect(page.locator('[data-section="screens"] img')).toHaveCount(WALKS.millingo.steps.length);
    for (const slug of ["gunny-bags-cmr-state-by-state", "best-rice-mill-software", "custom-milled-rice-cmr-process"]) {
      await page.goto(`/pages/${slug}.html`);
      expect(await bottom(page.locator("[data-guide-top] a").first()), slug).toBeLessThan(h);
      expect(await bottom(page.locator('[data-guide-top] a[href^="tel:"]')), slug).toBeLessThan(h);
    }
    await page.goto("/pages/contact.html");
    expect(await bottom(page.locator("#cf-name"))).toBeLessThan(h);
  });

// A 404 with ways forward (10 Nov 2026): a real 404 status, and every door on it opens.
test("the 404 page answers 404 and every door on it opens", async ({ page, request }) => {
  const r = await page.goto("/pages/no-such-page.html");
  expect(r?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("This page isn't here");
  const hrefs = await page.locator("main a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
  expect(hrefs.length).toBeGreaterThanOrEqual(8);
  for (const h of hrefs.filter((h) => h.startsWith("/"))) expect((await request.get(h)).status(), h).toBe(200);
  expect(hrefs).toEqual(expect.arrayContaining(["https://t4suite.com", "https://lucoze.com", "/pages/millingo.html", "/pages/hrms.html"]));
});

// The company chip left the home hero (Mithun, 10 Nov 2026).
test("the home hero carries no company chip", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".pp-hero")).not.toContainText("Svasamm Research Pvt Ltd · West Bengal, India");
});

// "&amp;" written into the source showed as a literal "&amp;" in titles and meta descriptions:
// React escapes "&" itself (found 10 Nov 2026 on seven DMS pages, live on main). Write "&".
test("no page carries a double-escaped ampersand", () => {
  const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith(".html") ? [`${d}/${e.name}`] : []);
  const bad = walk("out").filter((f) => readFileSync(f, "utf8").includes("&amp;amp;"));
  expect(bad).toEqual([]);
});

// The food owner guides (17 Nov 2026, lib/food-articles.ts): each is a guide with the guide bar,
// which books a walkthrough for ERP (the food hub has no product of its own), and a product box
// that leads to the hub; the hub's "read next" carries all three.
test("food owner guides: guide bar, product box, linked from the hub", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  for (const slug of ["flour-mill-business", "jaggery-plant", "poha-mill-business", "dal-mill-business", "oil-mill-business"]) {
    // Four mills lead each to its own software page (26 Dec 2026, svasamm#150); jaggery still leads to the hub.
    const [words, to] = slug === "jaggery-plant"
      ? [/See how Svasamm One for food does it/, "/pages/erp-for-food-industry.html"]
      : [/See how Svasamm One for your mill does it/, `/pages/${slug.replace("business", "software")}.html`];
    await page.goto(`/pages/${slug}.html`);
    const box = page.locator("[data-product-moment]");
    await expect(box).toHaveCount(1);
    await expect(box.getByRole("link", { name: words })).toHaveAttribute("href", to);
    await page.evaluate(() => {
      const b = document.querySelector("[data-read]") as HTMLElement;
      scrollTo(0, b.offsetTop + b.offsetHeight * 0.55 - innerHeight);
    });
    const bar = page.locator("[data-guide-bar]");
    await expect(bar).toBeVisible();
    await expect(bar.getByRole("link", { name: "Book a walkthrough" })).toHaveAttribute("href", "/pages/contact.html?solution=erp");
  }
  await page.goto("/pages/erp-for-food-industry.html");
  for (const slug of ["flour-mill-business", "jaggery-plant", "poha-mill-business", "dal-mill-business", "oil-mill-business", "flour-dal-oil-mill-software"])
    await expect(page.locator(`a[href="/pages/${slug}.html"]`).first()).toBeAttached();
});

// 25 Dec 2026: a reader who scrolls before the page's scripts have run still gets the guide bar
// (it used to wait for the NEXT scroll; seen as a flaky red on GitHub).
test("guide bar shows for a reader who scrolled before the scripts ran", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((r) => { release = r; });
  await page.route("**/_next/static/**/*.js*", async (route) => { await held; await route.continue(); });
  await page.goto("/pages/flour-mill-business.html", { waitUntil: "commit" });
  await page.locator("[data-guide-cta]").first().waitFor({ state: "attached" });
  await page.evaluate(() => {
    const b = document.querySelector("[data-read]") as HTMLElement;
    scrollTo(0, b.offsetTop + b.offsetHeight * 0.55 - innerHeight);
  });
  await expect(page.locator("[data-guide-bar]")).toBeHidden();
  release();
  await expect(page.locator("[data-guide-bar]")).toBeVisible();
});

// 2 Dec 2026: the worldwide pages. Each pairs with its India page by hreflang, speaks to any country
// (no India in title, H1 or description), shows no price figure and offers pricing in the visitor's currency.
const GLOBAL = [
  { path: "/erp-software", india: "/pages/erp.html" },
  { path: "/hrms-software", india: "/pages/hrms.html" },
  { path: "/crm-software", india: "/pages/crm.html" },
  { path: "/helpdesk-software", india: "/pages/service-desk.html" },
  { path: "/food-manufacturing-software", india: "/pages/erp-for-food-industry.html" },
];
for (const g of GLOBAL) {
  test(`worldwide page ${g.path}: hreflang pair, no India in title, no price`, async ({ page }) => {
    await page.goto(g.path);
    const alt = async (lang: string) => page.locator(`link[rel="alternate"][hreflang="${lang}"]`).getAttribute("href");
    expect(await alt("x-default")).toBe(`https://svasamm.com${g.path}`);
    expect(await alt("en")).toBe(`https://svasamm.com${g.path}`);
    expect(await alt("en-IN")).toBe(`https://svasamm.com${g.india}`);
    expect(await page.title()).not.toMatch(/india/i);
    expect(await page.locator('meta[name="description"]').getAttribute("content")).not.toMatch(/india/i);
    expect(await page.locator("h1").innerText()).not.toMatch(/india/i);
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/[₹$€£]\s?\d|\bINR\b|\bnot built\b/i);
    expect(text).toMatch(/Pricing in your currency on request/);
    await expect(page.locator('a[href^="/pages/contact.html?solution="]').first()).toBeAttached();
    // The India page keeps its own canonical and carries the same pair.
    await page.goto(g.india);
    expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(`https://svasamm.com${g.india}`);
    expect(await alt("x-default")).toBe(`https://svasamm.com${g.path}`);
    expect(await alt("en-IN")).toBe(`https://svasamm.com${g.india}`);
  });
}

// No India page pairs with projects: x-default and en only, and no en-IN.
test("worldwide page /project-management-software: x-default and en, no India, no price", async ({ page }) => {
  await page.goto("/project-management-software");
  const alt = (lang: string) => page.locator(`link[rel="alternate"][hreflang="${lang}"]`);
  expect(await alt("x-default").getAttribute("href")).toBe("https://svasamm.com/project-management-software");
  expect(await alt("en").getAttribute("href")).toBe("https://svasamm.com/project-management-software");
  await expect(alt("en-IN")).toHaveCount(0);
  expect(await page.title()).not.toMatch(/india/i);
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/[₹$€£]\s?\d|\bINR\b|\bnot built\b/i);
  expect(text).toMatch(/Pricing in your currency on request/);
  await expect(page.locator('a[href="https://t4suite.com"]').first()).toBeAttached();
});

// Industry pages (2 Dec 2026): worldwide, no India page of their own (x-default and en only), no price,
// an "In India" section, the India and outside-India answers, and only what the modules do today.
const INDUSTRY: { path: string; india?: string }[] = [
  { path: "/construction-erp-software" },
  { path: "/transport-management-software" },
  { path: "/manufacturing-erp-software", india: "/pages/erp-for-manufacturing.html" }, // paired with its India twin
  { path: "/steel-industry-erp-software" },
  { path: "/rice-mill-software", india: "/pages/millingo.html" }, // private mills abroad
  { path: "/retail-erp-software" },
  { path: "/distribution-management-software" },
  { path: "/healthcare-erp-software" },
  { path: "/consulting-erp-software" },
];
for (const g of INDUSTRY) {
  test(`industry page ${g.path}: x-default and en, no India in title, no price, India and outside answers`, async ({ page }) => {
    await page.goto(g.path);
    const alt = (lang: string) => page.locator(`link[rel="alternate"][hreflang="${lang}"]`);
    expect(await alt("x-default").getAttribute("href")).toBe(`https://svasamm.com${g.path}`);
    expect(await alt("en").getAttribute("href")).toBe(`https://svasamm.com${g.path}`);
    if (g.india) expect(await alt("en-IN").getAttribute("href")).toBe(`https://svasamm.com${g.india}`);
    else await expect(alt("en-IN")).toHaveCount(0);
    expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(`https://svasamm.com${g.path}`);
    expect(await page.title()).not.toMatch(/india/i);
    expect((await page.title()).length).toBeLessThanOrEqual(60);
    expect(await page.locator('meta[name="description"]').getAttribute("content")).not.toMatch(/india/i);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.locator("h1").innerText()).not.toMatch(/india/i);
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/[₹$€£]\s?\d|\bINR\b|\bnot built\b/i);
    expect(text).toMatch(/Pricing in your currency on request/);
    expect(text).toMatch(/In India/);
    expect(text).toContain("Do you serve businesses in India?");
    expect(text).toContain("Do you serve businesses outside India?");
    await expect(page.locator('a[href^="/pages/contact.html?solution="]').first()).toBeAttached();
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
    expect(ld).toContain('"FAQPage"');
    expect(ld).toContain('"Service"');
    // The private mills' page is in the menu of a visitor abroad only; India's menu has Millingo.
    if (g.path === "/rice-mill-software") return;
    await page.getByRole("button", { name: /Industries/ }).first().hover();
    await expect(page.locator(`header a[href="${g.path}"]`).first()).toBeVisible();
  });
}
test("the industry pages are linked from an India page (in its questions) and from the other worldwide pages", async ({ page }) => {
  // The answer is drawn when its question is opened.
  await page.goto("/consulting-erp-software");
  await expect(page.locator('main a[href="/project-management-software"]').first()).toBeAttached();
  await page.goto("/distribution-management-software");
  await expect(page.locator('main a[href="/transport-management-software"]').first()).toBeAttached();
  await page.goto("/food-manufacturing-software");
  for (const g of INDUSTRY) await expect(page.locator(`main a[href="${g.path}"]`).first()).toBeAttached();
});

// The hubs (2 Dec 2026, D8/D9): each links the specific pages under it, and the India twin points back by hreflang.
const HUB_LINKS: [string, string[]][] = [
  ["/manufacturing-erp-software", ["/pages/erp-for-manufacturing.html", "/pages/hrms-for-manufacturing.html", "/food-manufacturing-software", "/automotive-erp-software", "/chemical-erp-software", "/textile-erp-software", "/plastics-packaging-erp-software"]],
  ["/food-manufacturing-software", ["/pages/millingo.html", "/pages/flour-mill-business.html", "/pages/poha-mill-business.html", "/pages/jaggery-plant.html", "/pages/erp-for-food-industry.html", "/manufacturing-erp-software"]],
  ["/retail-erp-software", ["/pages/hrms-for-retail.html", "/hrms-software"]],
  ["/healthcare-erp-software", ["https://lucoze.com", "/pages/hrms-for-hospitals-clinics.html", "/hrms-software"]],
  ["/consulting-erp-software", ["https://t4suite.com", "/project-management-software", "/hrms-software", "/crm-software"]],
  ["/distribution-management-software", ["/crm-software", "/pages/dms.html", "/food-manufacturing-software", "/erp-software"]],
];
for (const [path, links] of HUB_LINKS) {
  test(`hub ${path} links its specific pages`, async ({ page }) => {
    await page.goto(path);
    for (const href of links) await expect(page.locator(`main a[href="${href}"]`).first()).toBeAttached();
  });
}
test("the India manufacturing page points to its worldwide twin by hreflang", async ({ page }) => {
  await page.goto("/pages/erp-for-manufacturing.html");
  expect(await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute("href")).toBe("https://svasamm.com/manufacturing-erp-software");
  expect(await page.locator('link[rel="alternate"][hreflang="en-IN"]').getAttribute("href")).toBe("https://svasamm.com/pages/erp-for-manufacturing.html");
});
test("the distribution hub says what it does not do, and the old trading page is gone", async ({ page }) => {
  await page.goto("/distribution-management-software");
  const text = await page.locator("main").innerText();
  expect(text).toMatch(/does not provide van sales/);
  expect(text).toMatch(/does not show a distributor's own sales/);
  expect(text).not.toMatch(/sales order flow/i);
  const xml = await (await page.request.get("/sitemap.xml")).text();
  expect(xml).toContain("https://svasamm.com/distribution-management-software");
  expect(xml).not.toContain("erp-for-trading-distribution");
});
test("the consulting hub has its h1, and the old services page is gone", async ({ page }) => {
  await page.goto("/consulting-erp-software");
  await expect(page.locator("h1").first()).toContainText(/consulting/i);
  const xml = await (await page.request.get("/sitemap.xml")).text();
  expect(xml).toContain("https://svasamm.com/consulting-erp-software");
  expect(xml).not.toContain("erp-for-services-firms");
});
test("the healthcare hub sends patient care to Lucoze and never targets the Lucoze search", async ({ page }) => {
  await page.goto("/healthcare-erp-software");
  await expect(page.locator('main a[href="https://lucoze.com"]').first()).toBeAttached();
  const title = await page.title();
  const heads = (await page.locator("h1, h2, h3").allInnerTexts()).join(" ");
  const meta = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
  for (const s of [title, heads, meta]) expect(s).not.toMatch(/hospital management system/i);
  const words = (await page.locator("main").innerText()).split(/\s+/).length;
  expect(words).toBeLessThan(1500); // a short hub
});
test("the retail hub says it is not a point of sale", async ({ page }) => {
  await page.goto("/retail-erp-software");
  const text = await page.locator("main").innerText();
  expect(text).toMatch(/does not provide a point-of-sale/);
});

// Country pages: hreflang joins only real equivalents (Mithun, 31 Dec 2026, svasamm#164); official sources; no price figure.
const COUNTRIES = [
  { path: "/ae", lang: "en-AE", source: "mof.gov.ae" },
  { path: "/sa", lang: "en-SA", source: "zatca.gov.sa" },
  { path: "/sg", lang: "en-SG", source: "iras.gov.sg" },
  { path: "/uk", lang: "en-GB", source: "gov.uk" },
];
for (const c of COUNTRIES) {
  test(`country page ${c.path}: joined to its equivalents, official sources, no price`, async ({ page }) => {
    await page.goto(c.path);
    const alts = page.locator('link[rel="alternate"][hreflang]');
    const langs = await alts.evaluateAll((els) => els.map((e) => e.getAttribute("hreflang")));
    expect(langs.sort()).toEqual(["en", "en-AE", "en-GB", "en-IN", "en-SA", "en-SG", "x-default"]);
    expect(await page.locator(`link[hreflang="${c.lang}"]`).getAttribute("href")).toBe(`https://svasamm.com${c.path}`);
    expect(await page.locator('link[hreflang="x-default"]').getAttribute("href")).toBe("https://svasamm.com/erp-software");
    const text = await page.locator("main").innerText();
    expect(await page.locator(`main a[href*="${c.source}"]`).count(), "official pages are linked").toBeGreaterThan(0);
    expect(text).not.toMatch(/\bINR\b|\bnot built\b/i);
    expect(text).toMatch(/Pricing in (AED|SAR|SGD|GBP) on request/);
    for (const slug of ["hr-payroll-software", "manufacturing-erp-software", "food-erp-software"]) await expect(page.locator(`main a[href="${c.path}/${slug}"]`).first()).toBeAttached();
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.join(" ")).toContain('"FAQPage"');
  });
}

// Mithun, 1 Jan 2027: "too many page links and it makes it very lengthy". Short footer, full list on All solutions, nobody orphaned.
test("the footer is short, and All solutions links every worldwide page", async ({ page }) => {
  await page.goto("/");
  const cols = page.locator("footer .ft-h");
  await expect(cols).toHaveCount(4);
  for (const n of await cols.evaluateAll((hs) => hs.map((h) => h.parentElement!.querySelectorAll("a").length))) expect(n).toBeLessThanOrEqual(6);
  for (const c of COUNTRIES) await expect(page.locator(`footer a[href="${c.path}"]`)).toBeAttached();
  await page.goto("/pages/services.html");
  for (const g of [...GLOBAL, { path: "/project-management-software" }]) await expect(page.locator(`main a[href="${g.path}"], #industries a[href="${g.path}"]`).first(), g.path).toBeAttached();
});

test("every page in the sitemap has a link from another page's body or menu", () => {
  const paths = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/svasamm\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  const linked = new Set<string>();
  for (const p of paths) {
    const file = p === "/" ? "out/index.html" : [`out${p}.html`, `out${p}`, `out${p}/index.html`].find((f) => existsSync(f) && statSync(f).isFile())!;
    const html = readFileSync(file, "utf8").replace(/<footer[\s\S]*?<\/footer>/g, "");
    for (const [, h] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)) if (h !== p) linked.add(h);
  }
  // The footer's legal row carries the policies, on every page.
  expect(paths.filter((p) => p !== "/" && !/^\/(privacy|terms|refund-policy|shipping-policy)$/.test(p) && !linked.has(p))).toEqual([]);
});

// A screen re-rendered under the same name must reach a browser that saw the old one (2 Dec 2026:
// the October Lucoze bed board stayed after the 24 Nov render). The URL carries the file's own hash.
test("every product screen's URL carries its file's content hash", async ({ page }) => {
  const { createHash } = await import("node:crypto");
  const hash = (f: string) => createHash("sha256").update(readFileSync(`public/screens/${f}.webp`)).digest("hex").slice(0, 8);
  await page.goto("/");
  await expect(page.locator(`img[src="/screens/mod-production.webp?v=${hash("mod-production")}"]`).first()).toBeAttached();
  await page.goto("/pages/erp.html");
  await expect(page.locator(`img[src="/screens/erp-receipts.webp?v=${hash("erp-receipts")}"]`).first()).toBeAttached();
  const res = await page.request.get(`/screens/mod-production.webp?v=${hash("mod-production")}`);
  expect(res.status()).toBe(200);
});

// The visit-to-lead events (4 Dec 2026, web-dev/docs/plausible-goals.md): where a visitor stops.
test.describe("lead events", () => {
  test("a button's words reach the form; a refused send and leaving say where they stopped", async ({ page }) => {
    const ev = await recordEvents(page);
    await page.goto("/pages/millingo.html");
    await page.locator('main a[href*="/pages/contact.html"]').first().click();
    await page.waitForURL(/contact\.html/);
    await page.locator("#cf-name").fill("Test");
    await expect.poll(() => ev.find((e) => e.name === "Lead Form Started")?.props).toMatchObject({
      from_page: "/pages/millingo.html",
    });
    const btn = ev.find((e) => e.name === "Demo CTA Click")!.props.location;
    expect(ev.find((e) => e.name === "Lead Form Started")!.props.from_button).toBe(btn);
    await page.locator("#cf-phone").fill("98300 12345");
    await page.locator("#cf-email").fill("not-an-address");
    await page.locator('form button[type="submit"]').click();
    await expect.poll(() => ev.find((e) => e.name === "Lead Form Error")?.props).toMatchObject({ field: "email", reason: "invalid" });
    await page.evaluate(() => dispatchEvent(new Event("pagehide")));
    await expect.poll(() => ev.find((e) => e.name === "Lead Form Field Left")?.props).toMatchObject({ field: "email", filled: "3 of 3" });
    // Never a typed value.
    expect(JSON.stringify(ev)).not.toContain("not-an-address");
  });

  test("a product page counts the sections reached and the questions opened", async ({ page }) => {
    const ev = await recordEvents(page);
    // Reached by a <Link> from another product page: no page load in between, so the tracker
    // must look again on the new page (4 Dec 2026).
    await page.goto("/pages/erp.html");
    await page.getByText("More on this subject").click();
    await page.locator('main .gp-more a[href="/pages/millingo.html"], main .gp-row a[href="/pages/millingo.html"]').first().click();
    await page.waitForURL(/millingo\.html/);
    await expect.poll(() => ev.filter((e) => e.name === "Section Seen" && e.props.page === "/pages/millingo.html")
      .map((e) => e.props.section)).toContain("hero");
    await page.locator('[data-section="faq"]').scrollIntoViewIfNeeded();
    await expect.poll(() => ev.filter((e) => e.name === "Section Seen").map((e) => e.props.section)).toContain("faq");
    const q = page.locator('[data-section="faq"] button[aria-expanded]').first();
    await q.click();
    const words = (await q.innerText()).trim().slice(0, 80);
    await expect.poll(() => ev.find((e) => e.name === "FAQ Open")?.props.question).toBe(words);
    await q.click(); // closing is not counted
    expect(ev.filter((e) => e.name === "FAQ Open")).toHaveLength(1);
    // Each section once per page view.
    const seen = ev.filter((e) => e.name === "Section Seen").map((e) => `${e.props.page} ${e.props.section}`);
    expect(new Set(seen).size).toBe(seen.length);
  });

  test("copying our phone number is counted", async ({ page }) => {
    const ev = await recordEvents(page);
    await page.goto("/pages/contact.html");
    // Copied again until counted: the tracker mounts after the page is shown.
    await expect(async () => {
      await page.evaluate(() => {
        const el = [...document.querySelectorAll("a[href^='tel:']")][0] as HTMLElement;
        const r = document.createRange(); r.selectNodeContents(el);
        getSelection()!.removeAllRanges(); getSelection()!.addRange(r);
        document.dispatchEvent(new Event("copy"));
      });
      expect(ev.find((e) => e.name === "Contact Copy")?.props.what).toBe("phone");
    }).toPass({ timeout: 10_000 });
  });
});

// 25 Dec 2026 (svasamm#127, #132): the rice mill owner guides. Demo and call on the first screen, the
// form with Millingo chosen, one FAQ block that matches the page, and every outside source a real link.
for (const slug of ["rice-mill-setup-cost", "rice-mill-machines", "weighbridge-software"]) {
  test(`owner guide ${slug}: buttons on top, sources linked, no raw link text`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/pages/${slug}.html`);
    const top = page.locator("[data-guide-top]");
    await expect(top.getByRole("link", { name: "Book a Millingo demo" })).toHaveAttribute("href", "/pages/contact.html?solution=millingo");
    await expect(page.locator("[data-product-moment]")).toHaveCount(1);
    const outside = page.locator('main a[target="_blank"][href^="http"]:not([href*="wa.me"])');
    expect(await outside.count()).toBeGreaterThan(2);
    for (const rel of await outside.evaluateAll((as) => as.map((a) => a.getAttribute("rel")))) expect(rel).toContain("noopener");
    expect(await page.locator("body").innerText()).not.toMatch(/\]\(|\*\*/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.goto("/pages/millingo.html");
    await expect(page.locator(`a[href="/pages/${slug}.html"]`).first()).toBeAttached();
  });
}

// Mithun, 1 Jan 2027, svasamm#181: a price of ours stands on /pricing and nowhere else on the site, data for search engines included.
test("our prices are on the pricing page and on no other page", async ({ page }) => {
  const FIGURES = ["₹2,499", "₹24,990", "₹5,999", "₹59,990", "₹11,999", "₹1,19,990", "₹9,999", "₹99,990", "After a visit"];
  await page.goto("/pricing");
  for (const figure of FIGURES) await expect(page.locator("main"), figure).toContainText(figure);
  expect((await page.locator('script[type="application/ld+json"]').allTextContents()).join("")).toContain('"lowPrice":"2499"');
  const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${d}/${e.name}`) : /\.(html|txt)$/.test(e.name) ? [`${d}/${e.name}`] : []);
  const OURS = /₹\s?(2,499|24,990|5,999|59,990|11,999|1,19,990|9,999|99,990)\b|"lowPrice"/;
  expect(walk("out").filter((f) => !/^out\/pricing[./]/.test(f) && OURS.test(readFileSync(f, "utf8")))).toEqual([]);
  // On a phone no table hides part of a price past its edge.
  await page.setViewportSize({ width: 390, height: 844 });
  const cut = await page.locator("main td", { hasText: "₹11,999" }).evaluateAll((tds) => tds.filter((td) => { const b = td.closest("table")!.parentElement!; return b.scrollWidth > b.clientWidth + 1; }).length);
  expect(cut).toBe(0);
});

// The guided tour is one click from where a mill owner lands (Mithun, 25 Dec 2026, svasamm#137).
for (const [w, h] of [[1366, 768], [390, 844]] as const)
  test(`the guided tour is one click away at ${w}px: Millingo page, rice mill guides, menu`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    const TOUR = 'a[href="/pages/millingo-paddy-in-rice-out.html"]';
    for (const [path, spot] of [["/pages/millingo.html", '[data-section="hero"]'], ["/pages/rice-mill-setup-cost.html", "[data-guide-top]"], ["/pages/best-rice-mill-software.html", "[data-guide-top]"], ["/pages/rice-mill-software-price.html", "[data-guide-top]"]]) {
      await page.goto(path);
      const link = page.locator(`${spot} ${TOUR}`);
      await expect(link, path).toContainText("Take the guided tour");
      const b = (await link.boundingBox())!;
      expect(b.y + b.height, path).toBeLessThan(h);
    }
    await page.goto("/");
    const header = page.locator("header").first();
    // The desk menu opens on hover; a click after the hover would close it again.
    if (w > 1000) await header.getByRole("button", { name: "Products", exact: true }).hover();
    else await header.getByRole("button", { name: "Menu", exact: true }).click();
    await header.locator(TOUR).click();
    await expect(page).toHaveURL(/millingo-paddy-in-rice-out/);
    await expect(page.locator("h1")).toContainText("Paddy In, Rice Out");
  });

// A phone gets its own cut of a Millingo screen, a desk the wider one (Mithun, 26 Dec 2026, svasamm#138).
for (const [w, h, phone] of [[1366, 768, false], [390, 844, true]] as const)
  test(`Millingo's screens at ${w}px show the ${phone ? "phone" : "desk"} cut`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/pages/millingo.html");
    const imgs = page.locator('[data-section="screens"] img');
    await expect(imgs).toHaveCount(WALKS.millingo.steps.length);
    for (const img of await imgs.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
      expect(/-phone\.webp/.test(await img.evaluate((i: HTMLImageElement) => i.currentSrc))).toBe(phone);
    }
  });

test("a page this release changed carries the release's day in the sitemap", async ({ page }) => {
  const xml = await (await page.request.get("/sitemap.xml")).text();
  for (const path of RELEASE_CHANGED) {
    const m = xml.match(new RegExp(`<loc>https://svasamm\\.com${path.replace(/[.]/g, "\\.")}</loc>\\s*<lastmod>([\\d-]{10})`));
    expect(m?.[1], path).toBeTruthy();
    expect(m![1] >= RELEASE_DAY, `${path} ${m![1]}`).toBe(true);
  }
});

// One system for the whole factory (Mithun, 31 Dec 2026, svasamm#153): the moving factory, what crosses departments,
// Millingo with its modules and a door for each mill, the other trades; no price and no "Coming" label.
test("home: the factory names seven departments, moves, pauses, and stands still when asked", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("One entry. Every department knows.");
  expect((await page.locator(".fx-lb").allTextContents()).sort()).toEqual(ROAD.map((r) => r.name).sort());
  const parcel = () => page.locator("[data-parcel]").innerHTML();
  const first = await parcel();
  await expect.poll(parcel).not.toBe(first);
  await page.getByRole("button", { name: "Pause" }).click();
  const held = await parcel();
  await page.waitForTimeout(500);
  expect(await parcel()).toBe(held);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(page.locator(".fx-card.on")).toContainText("Batch made");
  // No department's card hides behind the buttons, at any desk width.
  for (const width of [900, 1024, 1366, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const buttons = (await page.locator(".hm-top .ml-row").boundingBox())!;
    const card = (await page.locator(".fx-card.on").boundingBox())!;
    expect(card.y, `${width}px`).toBeGreaterThan(buttons.y + buttons.height);
  }
  for (const t of TRADES) await expect(page.locator(`main a[href="${t.href}"]`)).toHaveCount(1);
});

test("no page puts a small label above a section's heading, and every page has one site header", async ({ page }) => {
  for (const path of ["/", "/pages/millingo.html", "/pages/about.html", "/pages/services.html", "/team", "/resources", "/manufacturing-erp-software"]) {
    await page.goto(path);
    await expect(page.locator("main .sv-eyebrow:not(.sv-card *) + h1, main .sv-eyebrow:not(.sv-card *) + h2"), path).toHaveCount(0);
    await expect(page.locator("header"), path).toHaveCount(1);
    await expect(page.locator("main .pp-hero-wash"), path).toHaveCount(1);
  }
});

test("home: fifteen Millingo modules, a door for each mill, no price and no Coming", async ({ page }) => {
  const bad: string[] = [];
  page.on("response", (r) => { if (r.url().includes("/screens/") && r.status() !== 200) bad.push(r.url()); });
  await page.goto("/");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(HOME_MODULES.length);
  await expect(page.locator(".hs-desk img")).toHaveCount(1); // off screen: one
  await page.locator(".hs-desk").scrollIntoViewIfNeeded();
  await expect(page.locator(".hs-desk img")).toHaveCount(2); // the one shown and the next, never all fifteen
  for (const m of HOME_MODULES) {
    await page.getByRole("tab", { name: m.name, exact: true }).click();
    await expect(page.locator(".hs-line")).toContainText(m.line);
    await expect.poll(() => page.locator(".hs-desk img.hs-on").evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0), m.id).toBe(true);
  }
  expect(bad).toEqual([]);
  for (const m of MILLS) await expect(page.locator(`#products a[href="${m.href}"]`).first()).toBeVisible();
  await expect(page.locator("main")).not.toContainText(/₹|coming soon|\bComing\b/i);
  const top = page.viewportSize()!;
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect.poll(() => page.locator(".hs-desk img.hs-on").evaluate((i: HTMLImageElement) => i.currentSrc)).toContain("-phone.webp");
  await page.setViewportSize(top);
});

// 26 Dec 2026, svasamm#142: the features have a page of their own, and the WhatsApp counts never stand without their line.
test("pricing: features on their own page, WhatsApp counts always say when sending starts", async ({ page }) => {
  await page.goto("/pricing");
  for (const n of ["1,000", "3,000", "6,000"]) await expect(page.locator("main")).toContainText(`${n} WhatsApp messages a month`);
  await expect(page.locator("main")).toContainText(WHATSAPP_FROM);
  await page.getByRole("link", { name: "See all features" }).click();
  await expect(page).toHaveURL(/\/pricing\/features$/);
  await expect(page.locator("main")).toContainText("from version 0.18.0");
  const items = MILLINGO_FEATURES.flatMap((d) => d.items);
  await expect(page.locator(".ml-ft td svg")).toHaveCount(items.length * 4);
  for (const d of MILLINGO_FEATURES) await expect(page.locator(`#${d.id}`)).toHaveText(d.name);
  // Not built yet, so never beside a price (web-dev docs/rice-mill-competitors.md).
  await expect(page.locator("main")).not.toContainText(/weighing scale|broker|labour gang/i);
});

// One software page a mill (Mithun, 26 Dec 2026, svasamm#150). Its lot adds up, and it says what is set up, not ready.
test("each mill's software page: its lot adds up, set-up is called set-up, links to its guide and the other mills", async ({ page }) => {
  const kg = (s: string) => Number(s.match(/([\d,]+) kg/)![1].replace(/,/g, ""));
  for (const m of Object.values(MILL_PAGE_BY_SLUG)) {
    const more = [...m.lot.out[1].matchAll(/([\d,]+) kg/g)].reduce((t, x) => t + Number(x[1].replace(/,/g, "")), 0);
    expect(kg(m.lot.out[0]) + more + kg(m.lot.gone[0]), m.id).toBe(kg(m.lot.input[0]));
    await page.goto(`/pages/${m.id}-mill-software.html`);
    await expect(page.getByRole("heading", { name: "We set up for your mill" })).toBeVisible();
    await expect(page.locator(`main a[href="${m.guide.href}"]`)).toHaveCount(1);
    for (const o of MILLS.filter((x) => x.id !== m.id)) await expect(page.locator(`main a[href="${o.href}"]`)).toHaveCount(1);
    expect((await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ")).toContain('"FAQPage"');
  }
  await page.goto("/pages/flour-dal-oil-mill-software.html");
  for (const m of Object.values(MILL_PAGE_BY_SLUG)) await expect(page.locator(`main a[href="/pages/${m.id}-mill-software.html"]`).first()).toBeAttached();
});

// "Covered" is true of every state, "built in" only of West Bengal and Uttar Pradesh (lib/cmr-states.ts).
test("no page says Odisha's CMR rules are built in", async () => {
  const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${d}/${e.name}`) : /\.(html|txt)$/.test(e.name) ? [`${d}/${e.name}`] : []);
  expect(walk("out").filter((f) => /and Odisha((['’]|&#x27;)s)? (CMR rules|rules|are built)/.test(readFileSync(f, "utf8")))).toEqual([]);
});

// CMR is covered in all 20 paddy-buying states, by name, and each place says how another state's figures get in (26 Dec 2026).
test("the state map and its CMR cover are on the Millingo page", async ({ page }) => {
  await page.goto("/pages/millingo.html");
  await expect(page.locator("main svg path[d]").first()).toBeAttached();
  for (const st of CMR_STATES) await expect(page.locator("main")).toContainText(typeof st === "string" ? st : (st as { name: string }).name);
});

test("CMR: every state is named wherever the cover is told, with how it is set up", async ({ page }) => {
  expect(CMR_STATES).toHaveLength(20);
  for (const path of ["/", "/pages/millingo.html", "/pricing", "/pricing/features", "/pages/india-compliance.html", "/llms.txt"]) {
    const text = (await (await page.request.get(path)).text()).replace(/&#x27;/g, "'");
    for (const s of CMR_STATES) expect(text.includes(s), `${path}: ${s}`).toBe(true);
    expect(text, path).toMatch(/figures come filled in/);
  }
});

// Phone app, WhatsApp, e-invoice and Tally are shown (Mithun, 26 Dec 2026), and until each is live its version stands beside it.
test("phone, WhatsApp, e-invoice and Tally: shown on four pages, each with the version it starts in", async ({ page }) => {
  for (const path of ["/", "/pages/millingo.html", "/pricing", "/pricing/features", "/llms.txt"]) {
    const text = (await (await page.request.get(path)).text()).replace(/<!-- -->/g, "");
    for (const x of MILLINGO_NEXT) {
      expect(text.toLowerCase(), `${path} ${x.id}`).toContain(x.name.toLowerCase());
      if (x.from) expect(text, `${path} ${x.id}`).toContain(x.from);
    }
  }
});

// Things that stay while the page scrolls (Mithun, 31 Dec 2026, svasamm#154).
test("each mill page follows its own lot: the slip fills in as you scroll and adds up", async ({ page }) => {
  const kg = (v: string) => Number(v.match(/^([\d,]+) kg$/)?.[1].replace(/,/g, "") ?? 0);
  const drawings = new Set<string>();
  for (const m of Object.values(MILL_PAGE_BY_SLUG)) {
    const out = m.slip.filter((r) => r[3]).reduce((t, r) => t + kg(r[2]), 0);
    expect(out, m.id).toBe(kg(m.slip[0][2]));
    await page.goto(`/pages/${m.id}-mill-software.html`);
    drawings.add(await page.locator(".ml-machine").innerHTML());
    const waiting = page.locator(".ml-slip .wait");
    await expect(waiting).toHaveCount(m.slip.length - m.slip.filter((r) => r[0] === 0).length);
    for (let i = 0; i <= m.steps.length; i++) {
      await page.locator(`[data-step="${i}"]`).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect(page.locator(".ml-line-stage [data-m].on"), `${m.id} ${i}`).toHaveAttribute("data-m", String(i));
      await expect(waiting).toHaveCount(m.slip.filter((r) => r[0] > i).length);
    }
  }
  expect(drawings.size).toBe(4);
});

test("the laptop shows the screen each step speaks of, on Millingo, the ERP and People", async ({ page }) => {
  for (const [id, path] of [["millingo", "/pages/millingo.html"], ["erp", "/pages/erp.html"], ["hrms", "/pages/hrms.html"]]) {
    await page.goto(path);
    for (const [i, st] of WALKS[id].steps.entries()) {
      await page.locator(`.sw [data-step="${i}"]`).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
      const shot = page.locator(".sw [data-shot].on");
      await expect(shot, `${id} ${st.stop}`).toHaveAttribute("data-shot", String(i));
      await expect.poll(() => shot.locator("img").evaluate((im: HTMLImageElement) => im.complete && im.naturalWidth > 0)).toBe(true);
    }
  }
});

test("without script, a mill page still tells the whole lot", async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto("/pages/oil-mill-software.html");
  await expect(page.locator(".ml-slip .wait")).toHaveCount(0);
  await expect(page.locator(".ml-line-steps li")).toHaveCount(5);
});

test("every guide has a drawing, and every page but contact ends on the lorry, once", async ({ page }) => {
  const files = readdirSync("public/art/covers");
  for (const c of ALL_CARDS) expect(files, c.slug).toContain(`${coverOf(c.slug)}.svg`);
  await page.goto("/resources");
  await expect(page.locator(".cv")).toHaveCount(HUB_CARDS.length + 2);
  for (const path of ["/", "/pricing", "/resources", "/team", "/terms", "/pages/about.html", "/pages/services.html", "/pages/millingo.html", "/pages/dal-mill-software.html", "/pages/gst-for-rice-mills.html", "/uk"]) {
    await page.goto(path);
    await expect(page.locator(".en-lorry"), path).toHaveCount(1);
    await expect(page.locator(".sv-field-deep"), path).toHaveCount(0);
  }
  await page.goto("/pages/contact.html");
  await expect(page.locator(".en-lorry")).toHaveCount(0);
});

// Mithun, 31 Dec 2026 (svasamm#154): "departments are clearly identified on the home page as well as across pages".
test("one paper: scrolling takes the load from department to department, and the paper fills itself in", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 860 });
  await page.goto("/");
  await expect(page.locator(".op [data-step]")).toHaveCount(PAPER.length); // every word is there before any scrolling
  for (const [i, s] of PAPER.entries()) {
    await page.locator(".op [data-step]").nth(i).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(page.locator("[data-kg]")).toHaveText(s.kg.toLocaleString("en-US"));
    await expect(page.locator(".op [data-m].on")).toHaveAttribute("data-m", String(i));
    await expect(page.locator(".op-slip [data-at]:not(.wait)")).toHaveCount(i + 1);
  }
});

test("the other stories: each department comes once in a story, under its own name", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".ms > div")).toHaveCount(STORIES.length);
  for (const s of STORIES) expect(new Set(s.steps.map(([d]) => d)).size, s.when).toBe(s.steps.length);
  for (const [d, what] of STORIES[4].steps) await expect(page.locator(`.ms > div:nth-child(5) [data-dept="${d}"]`)).toHaveText(`${DEPT[d].name} ${what}`);
});

test("a department has one name, one colour and one building on every page", async ({ page }) => {
  expect(new Set(Object.values(DEPT).map((d) => d.color)).size).toBe(Object.keys(DEPT).length);
  for (const path of ["/pages/erp.html", "/construction-erp-software", "/healthcare-erp-software", "/pages/millingo.html"]) {
    await page.goto(path);
    const signs = await page.locator(".dp-sign:has(img)").evaluateAll((els) => els.map((e) => [e.querySelector("b")!.textContent, e.querySelector("img")!.getAttribute("src"), getComputedStyle(e).getPropertyValue("--c").trim()]));
    expect(signs.length, path).toBeGreaterThanOrEqual(5);
    for (const [name, src, color] of signs) {
      const [id, d] = Object.entries(DEPT).find(([, x]) => x.name === name)!;
      expect([src, color], `${path} ${name}`).toEqual([`/art/${id}.svg`, d.color]);
    }
  }
});

test("every industry and country page opens on its own drawing and shows its processes, with every word in the HTML", async ({ page, request }) => {
  const seen = new Map<string, string>();
  for (const [id, p] of Object.entries(PLANT)) {
    const slug = id.replace(/^(ae|sa|sg|uk)-/, "$1/"); // a country page's drawing is ae-hr-payroll-software
    const html = await (await request.get(`/${slug}`)).text();
    const src = html.match(/<figure class="pp-plant"><img src="([^"]+)"/)![1];
    expect(seen.get(src), `${slug} shows the drawing of ${seen.get(src)}`).toBeUndefined();
    seen.set(src, slug);
    for (const id of p.ids) for (const s of PROCESSES[id].steps) expect(html, `${slug} ${id}`).toContain(s.h.replace(/'/g, "&#x27;"));
  }
  for (const slug of Object.keys(GLOBAL_PAIRS)) if (!PLANT[slug]) await page.goto(`/${slug}`).then(() => expect(page.locator("main figure img").first()).toBeVisible());
});

test("a process: a step opens, its departments light up, the paper fills in, and a choice stops the motion", async ({ page }) => {
  await page.goto("/steel-industry-erp-software");
  const pl = page.locator(".pl");
  await pl.scrollIntoViewIfNeeded();
  await pl.getByRole("tab", { name: "Foundry" }).click();
  await expect(pl.getByRole("button", { name: "Play" })).toBeVisible();
  await pl.getByRole("button", { name: /Moulds are broken open/ }).click();
  await expect(pl.getByText("Returns go back to stock at a value.")).toBeVisible();
  await expect(pl.locator(".pl-depts .own")).toHaveText("Stores");
  await expect(pl.locator(".pl-depts .see")).toHaveText("Accounts");
  await expect(pl.locator(".pl-slip .now")).toHaveText(/Returns\s*300 kg/);
  await page.keyboard.press("Tab");
  await pl.getByRole("tab", { name: "Foundry" }).press("ArrowRight");
  await expect(pl.getByRole("tab", { name: "Fabrication shop" })).toHaveAttribute("aria-selected", "true");
});

test("the figures on every process paper add up", () => {
  const n = (id: ProcessId, l: string) => Number(PROCESSES[id].steps.find((s) => s.s?.[0] === l)!.s![1].replace(/[^0-9.]/g, ""));
  expect(n("rolling", "Billets received") - n("rolling", "Lost as scale") - n("rolling", "Crop ends and scrap")).toBe(n("rolling", "Good bars"));
  expect(n("foundry", "Charge") - n("foundry", "Melting loss")).toBe(n("foundry", "Poured"));
  expect(n("foundry", "Poured") - n("foundry", "Returns") - n("foundry", "Rejected")).toBe(n("foundry", "Good castings"));
  expect(n("fabrication", "Steel received") - n("fabrication", "Offcuts")).toBe(n("fabrication", "Finished work"));
  expect(n("bakery", "Dough") - n("bakery", "Baked off") - n("bakery", "Broken")).toBe(n("bakery", "Packed"));
  expect(n("grain", "Paddy") - n("grain", "Rice and brokens") - n("grain", "Bran and husk")).toBe(n("grain", "Dust and drying"));
  expect(n("pressing", "Sheet used") - n("pressing", "Scrap round the blank") - n("pressing", "Rejected")).toBe(n("pressing", "Good brackets"));
  expect(n("weaving", "Yarn used") - n("weaving", "Waste at the loom") - n("weaving", "Lost in washing") - n("weaving", "Seconds")).toBe(n("weaving", "Good cloth"));
  expect(PAPER[0].kg - 20).toBe(PAPER[1].kg);
  expect(PAPER[4].kg).toBe(PAPER[2].kg);
});

test("the answers to the questions are in the HTML, for a reader that runs no script", async ({ request }) => {
  for (const path of ["/steel-industry-erp-software", "/pages/millingo.html", "/pages/flour-mill-business.html"]) {
    const html = await (await request.get(path)).text();
    expect((html.match(/role="region" aria-labelledby/g) ?? []).length, path).toBeGreaterThan(4);
  }
});

test("every product page opens on its own drawing, and no page shows a stock photograph", async ({ request }) => {
  const seen = new Set<string>();
  for (const id of Object.keys(HERO_ART)) {
    const res = [await request.get(`/pages/${id}.html`), await request.get(`/${id}`)].find((r) => r.ok())!;
    const html = await res.text();
    const src = html.match(/<figure class="pp-plant"><img src="([^"]+)" alt="([^"]+)"/)!;
    expect(src[1]).toBe(`/art/plant-${id}.svg`);
    expect(src[2]).toMatch(/^Drawing of /);
    expect((await request.get(src[1])).status()).toBe(200);
    seen.add(HERO_ART[id].hero.join());
    expect(html, id).not.toContain('src="/hero/');
  }
  expect(seen.size).toBe(Object.keys(HERO_ART).length);
});

test("resources and its menu are for people who make things: no clinic or school marketing", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/resources");
  await expect(page.locator('main a[data-evt="Resource Click"]')).toHaveCount(HUB_CARDS.length);
  await expect(page.locator("main")).not.toContainText(/digital marketing|clinic seo|business profile for|school admissions/i);
  await page.locator("header").first().getByRole("button", { name: "Resources", exact: true }).hover();
  const menu = page.locator("#svh-resources-menu");
  await expect(menu.locator("a")).toHaveCount(16);
  await expect(menu).not.toContainText(/clinic|school/i);
  const b = (await menu.boundingBox())!;
  expect(b.x).toBeGreaterThanOrEqual(0);
  expect(b.x + b.width).toBeLessThanOrEqual(1366);
});

// Visitors outside India (svasamm#158): the browser's time zone names the country; India sees the guide bar as before.
for (const [zone, name, link] of [["Asia/Singapore", "Singapore", "/sg"], ["Asia/Dubai", "the United Arab Emirates", "/ae"], ["Asia/Kathmandu", "Nepal", "/rice-mill-software"]] as const)
  test(`a visitor in ${name} is asked about their own country, once`, async ({ browser }) => {
    const page = await (await browser.newContext({ timezoneId: zone, viewport: { width: 390, height: 844 } })).newPage();
    const events = await recordEvents(page);
    await page.goto(name === "Nepal" ? "/pages/millingo.html" : "/");
    const bar = page.locator("[data-abroad-bar]");
    await expect(bar).toHaveCount(0);
    await expect.poll(async () => { await page.mouse.wheel(0, 700); return bar.count(); }).toBe(1);
    await expect(bar).toContainText(`Is your business in ${name}?`);
    await expect(bar.locator(`a[href="${link}"]`)).toBeVisible();
    expect(decodeURIComponent((await bar.locator('[data-evt="WhatsApp Click"]').getAttribute("href"))!)).toContain(`I run a business in ${name}`);
    await expect(page.locator("[data-guide-bar]")).toBeHidden();
    await expect.poll(() => events.filter((e) => e.name === "Guide Bar Shown").map((e) => e.props.location)).toEqual([`abroad: ${name}`]);
    await bar.getByRole("button", { name: "Close" }).click();
    await page.reload();
    await page.mouse.wheel(0, 2000);
    await page.waitForTimeout(400);
    await expect(bar).toHaveCount(0);
  });

test("a visitor in India never sees the bar for other countries", async ({ browser }) => {
  const page = await (await browser.newContext({ timezoneId: "Asia/Kolkata" })).newPage();
  await page.goto("/");
  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(600);
  await expect(page.locator("[data-abroad-bar]")).toHaveCount(0);
});

// Balance (Mithun, 31 Dec 2026, svasamm#160): nothing on a page moves for ever.
test("every scene plays once and comes to rest, and the long one can be skipped", async ({ page }) => {
  test.setTimeout(60_000);
  for (const f of readdirSync("public/art").filter((x) => x.startsWith("plant-"))) expect(readFileSync(`public/art/${f}`, "utf8"), f).not.toContain("infinite");
  await page.goto("/");
  await expect(page.locator(".fx > .fx-stop")).toHaveText("Pause");
  await expect(page.locator(".fx > .fx-stop")).toHaveText("Play", { timeout: 25_000 });
  await expect(page.locator(".fx-card.on")).toContainText("Batch made");
  await page.locator(".op-skip").evaluate((e) => (e as HTMLElement).click());
  await expect.poll(() => page.locator("#next").evaluate((e) => Math.abs(e.getBoundingClientRect().top) < 140)).toBe(true);
});

// Mithun, 1 Jan 2027: "Section Seen doesn't give any insight - which section, which page?"
test("every event says which page, which section and what, in one line", async ({ page }) => {
  expect(["/", "/ae/e-invoicing", "/pricing/features", "/textile-erp-software", "/erp-software", "/pages/millingo.html", "/pages/dal-mill-software.html", "/pages/best-rice-mill-software.html", "/plant-automation"].map(pageType))
    .toEqual(["home", "country", "pricing", "industry", "product", "mill", "mill", "guide", "automation"]);
  const ev = await recordEvents(page);
  await page.goto("/textile-erp-software");
  await expect.poll(() => ev.find((e) => e.name === "Section Seen")?.props.where).toBe("/textile-erp-software › hero");
  await expect(async () => {
    await page.locator('[data-section="faq"] button[aria-expanded="false"]').first().click();
    expect(ev.find((e) => e.name === "FAQ Open")?.props.where).toMatch(/^\/textile-erp-software › What is ERP for the textile industry/);
  }).toPass({ timeout: 10_000 });
  await page.goto("/pages/best-rice-mill-software.html");
  await expect.poll(() => ev.filter((e) => e.props.page_type === "guide").map((e) => e.props.where)).toContain("/pages/best-rice-mill-software.html › hero");
  for (const e of ev) expect(e.props, e.name).toEqual(expect.objectContaining({ page: expect.any(String), page_type: expect.any(String), where: expect.stringMatching(/^\//) }));
});

test("what people do on the new design is counted: sections, depth, story, dead and angry clicks, real people", async ({ page }) => {
  const ev = await recordEvents(page);
  const of = (n: string) => ev.filter((e) => e.name === n);
  await page.goto("/");
  await page.locator('[data-section="hero"] h1').hover();
  await expect.poll(() => of("Section Seen").map((e) => e.props.section)).toContain("hero");
  await expect.poll(() => of("Section Read").map((e) => e.props.section), { timeout: 8000 }).toContain("hero");
  expect(of("Real Visitor")).toHaveLength(0); // not before five seconds
  await page.waitForTimeout(1500);
  await page.mouse.move(300, 300);
  await expect.poll(() => of("Real Visitor").length).toBe(1);
  expect(Object.keys(of("Real Visitor")[0].props)).toEqual(expect.arrayContaining(["country", "screen"]));
  for (let i = 0; i < PAPER.length; i++) { await page.locator(".op [data-step]").nth(i).evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await page.waitForTimeout(150); }
  await expect.poll(() => of("Story Step").map((e) => e.props.location)).toEqual(PAPER.map((s, i) => `one paper: ${i + 1} ${DEPT[s.d].name}`));
  await page.locator(".ms > div").first().click();
  await expect.poll(() => of("Dead Click").length).toBe(1);
  expect(of("Dead Click")[0].props.section).toBe("bad days");
  await page.locator(".ms > div").nth(1).click({ clickCount: 3, delay: 20 });
  await expect.poll(() => of("Rage Click").length).toBe(1);
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await expect.poll(() => of("Scroll Depth").map((e) => e.props.depth)).toEqual(["25%", "50%", "75%", "90%"]);
  await page.goto("/pages/contact.html");
  await page.locator("#cf-name").fill("Secret Name");
  await page.locator("#cf-name").click();
  expect(JSON.stringify(ev)).not.toContain("Secret Name"); // never a typed word
});

// Found by the security review, 31 Dec 2026: the thank-you card says the visitor's name, and a click on it was counted by its words.
test("the thank-you card's name never reaches the counting", async ({ page }) => {
  const ev = await recordEvents(page);
  await page.route(/execute-api|contact/i, (r) => (r.request().method() === "POST" ? r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }) : r.continue()));
  await page.goto("/pages/contact.html");
  await page.locator("#cf-name").fill("Zebulon Quux");
  await page.locator("#cf-phone").fill("9830012345");
  await page.getByRole("button", { name: /Request a walkthrough/ }).click();
  const thanks = page.getByRole("heading", { name: /Thanks, Zebulon/ });
  await expect(thanks).toBeVisible();
  await thanks.click({ clickCount: 3, delay: 20 });
  await expect.poll(() => ev.filter((e) => e.name === "Rage Click").length).toBe(1);
  expect(JSON.stringify(ev)).not.toMatch(/Zebulon|Quux|98300/);
});

// svasamm#162 (Mithun, 31 Dec 2026): the country is offered, never forced; three picks, not a wall of links; no empty app screens.
test("the country picker: suggested from the time zone, chosen by the visitor, remembered, and nobody is moved", async ({ browser }) => {
  const ctx = await browser.newContext({ timezoneId: "Asia/Dubai", viewport: { width: 1366, height: 800 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator(".cp-btn")).toContainText("UAE");
  expect(new URL(page.url()).pathname).toBe("/"); // suggested, not sent
  await page.locator(".cp-btn").click();
  await page.locator("#svh-country-menu").getByRole("link", { name: "Singapore" }).click();
  await page.waitForURL(/\/sg$/);
  await page.goto("/pages/erp.html");
  await expect(page.locator(".cp-btn")).toContainText("Singapore");
  await page.locator(".cp-btn").click();
  await page.locator("#svh-country-menu").getByRole("link", { name: "India", exact: true }).click();
  await page.waitForURL((u) => u.pathname === "/");
  await page.evaluate(() => scrollTo(0, innerHeight * 2));
  await page.waitForTimeout(9000); // the strip for other countries comes within 8 seconds
  await expect(page.locator("[data-abroad-bar]")).toHaveCount(0);
  await ctx.close();
});
test("the header fits with the country picker at 900 and 1366 px", async ({ page }) => {
  for (const width of [862, 900, 1018, 1024, 1366]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const right = await page.locator("header").getByRole("link", { name: "Talk to us" }).first().evaluate((e) => e.getBoundingClientRect().right);
    expect(right).toBeLessThanOrEqual(width);
    for (const name of ["Products", "Industries", "Resources"]) {
      await page.getByRole("button", { name, exact: true }).hover();
      const box = await page.locator(`#svh-${name.toLowerCase()}-menu`).boundingBox();
      expect(box!.x, `${name} at ${width}`).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width, `${name} at ${width}`).toBeLessThanOrEqual(width);
    }
  }
});
test("where to go next: three picks, by subject, by what was read, by country", () => {
  const pool = ["/pages/hrms.html", "/pages/three-way-match-po-grn-bill.html", "/pages/reorder-level-formula.html", "/pages/physical-stock-verification.html", "/ae", "/sg", "https://t4suite.com"].map((href) => ({ href, title: href }));
  const at = (read: string[], country: string | null) => pickThree(pool, { path: "/pages/erp.html", read, country }).map((p) => p.href);
  expect(at([], null)).toEqual(pool.slice(1, 4).map((p) => p.href));
  expect(at(["/pages/three-way-match-po-grn-bill.html"], "IN")).not.toContain("/pages/three-way-match-po-grn-bill.html");
  expect(at([], "AE")[0]).toBe("/ae");
  expect(at([], "IN")).not.toContain("/sg");
  for (const c of [null, "AE", "NP"]) expect(at([], c)).not.toContain("https://t4suite.com");
});
test("product pages show three picks, and the other pages stay behind one closed line", async ({ page }) => {
  for (const path of ["/pages/erp.html", "/pages/millingo.html", "/manufacturing-erp-software", "/crm-software"]) {
    await page.goto(path);
    await expect(page.locator(".gp-card")).toHaveCount(3);
    await expect(page.locator(".gp-more")).not.toHaveAttribute("open", /.*/);
  }
});
test("CRM and helpdesk pages show their drawing and no app screen", async ({ page }) => {
  for (const path of ["/pages/crm.html", "/crm-software", "/pages/service-desk.html", "/helpdesk-software"]) {
    await page.goto(path);
    await expect(page.locator('main img[src^="/screens/"]')).toHaveCount(0);
    await expect(page.locator('main img[src^="/art/"]').first()).toBeAttached();
  }
});

// Inside a country (Mithun, 31 Dec 2026, svasamm#163, #164): four selling pages and four guides each, and the visitor stays there.
const LAW_HOSTS = /(\.gov\.(uk|sa|ae|sg)|^www\.gov\.uk|(^|\.)u\.ae|centralbank\.ae)$/;
for (const f of FOLDERS)
  test(`country folder ${f.base}: every page is listed once, true to that country, with no onboarding, partner or price`, async ({ page, request }) => {
    const pages = [...f.sell, ...f.guides].map((l) => l.href);
    expect(f.sell).toHaveLength(4);
    expect(f.guides).toHaveLength(4);
    const built = readdirSync(`out${f.base}`).filter((x) => x.endsWith(".html")).map((x) => `${f.base}/${x.slice(0, -5)}`);
    expect([f.base, ...built].sort()).toEqual([...pages].sort());
    const map = await (await request.get("/sitemap.xml")).text();
    for (const href of pages) {
      expect(map, href).toContain(`<loc>https://svasamm.com${href}</loc>`);
      await page.goto(href);
      const text = await page.locator("main").innerText();
      expect(text, href).not.toMatch(/(during|our) onboarding|local partner|get (a )?quote|\bINR\b|₹|HMRC[- ](approved|recognised)|ZATCA[- ](approved|certified)/i);
      expect(await page.locator("header").innerText(), href).not.toMatch(/get quote/i);
      if (f.guides.some((g) => g.href === href)) {
        const alts = await page.locator('link[rel="alternate"][hreflang]').count();
        expect(alts, `${href} has no equivalent elsewhere`).toBeLessThanOrEqual(1);
        const hosts = await page.locator('main a[href^="https://"]').evaluateAll((els) => els.map((e) => new URL((e as HTMLAnchorElement).href).hostname));
        expect(hosts.filter((h) => LAW_HOSTS.test(h)).length, `${href} cites official pages`).toBeGreaterThan(0);
      }
    }
  });

test("a chosen country keeps the logo, the menus, the footer and the form until it is switched", async ({ browser }) => {
  const page = await (await browser.newContext({ timezoneId: "Asia/Kolkata", viewport: { width: 1366, height: 800 } })).newPage();
  await page.goto("/ae");
  await expect(page.locator(".cp-btn")).toContainText("UAE");
  // "UAE" is in the page's HTML; the choice is saved a moment later, when the page has started.
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("sv-country-visit"))).toBe("AE");
  await page.goto("/crm-software"); // a worldwide page: the menus stay in the UAE
  await expect(page.locator('header a[aria-label*="Svasamm"], header a[href="/ae"]').first()).toHaveAttribute("href", "/ae");
  await expect(page.locator('footer a[href="/ae/e-invoicing"]')).toBeAttached();
  await expect(page.locator('footer a[href="/pages/erp.html"], footer a[href="/pricing"]:visible').first()).toBeAttached();
  await page.locator(".cp-btn").click();
  await expect(page.locator("#svh-country-menu")).not.toContainText(/rice/i);
  await page.locator("#svh-country-menu").getByRole("link", { name: "India", exact: true }).click();
  await page.waitForURL((u) => u.pathname === "/");
  await expect(page.locator('footer a[href="/ae/e-invoicing"]')).toHaveCount(0);
});

test("inside a country the strip asks what they make, not where they are", async ({ browser }) => {
  const page = await (await browser.newContext({ timezoneId: "Asia/Dubai" })).newPage();
  await page.goto("/ae/manufacturing-erp-software");
  const bar = page.locator("[data-abroad-bar]");
  await expect.poll(async () => { await page.mouse.wheel(0, 700); return bar.count(); }).toBe(1);
  await expect(bar).toContainText("What do you make?");
  await expect(bar).not.toContainText("Is your business in");
});

// Plant automation (svasamm#166): machines are read, never controlled; a project of its own, not a part of the app.
test("plant automation: read, never controlled, and offered from the factory pages", async ({ page }) => {
  for (const { href } of AUTOMATION_NAV) {
    await page.goto(href);
    const text = await page.locator("main").innerText();
    // The gate page opens a barrier; everything else about a plant is only read.
    if (!href.includes("truck-gate")) expect(text, href).toMatch(/never controlled/i);
    expect(text, href).toMatch(/SAP/);
    expect(text, href).not.toMatch(/included in (every|the) plan|built in to Svasamm One/i);
  }
  for (const path of ["/steel-industry-erp-software", "/food-manufacturing-software", "/manufacturing-erp-software", "/pages/millingo.html"]) {
    await page.goto(path);
    for (const { href } of AUTOMATION_NAV) await expect(page.locator(`[data-section="automation"] a[href="${href}"]`), path).toBeAttached();
  }
});

// svasamm#172 to #175: each trade's page shows its own process, says what is not done, and promises nothing the platform lacks.
test("the four trade pages say what the software does not do", async ({ page }) => {
  const no: Record<string, RegExp> = {
    "/automotive-erp-software": /EDI, prepare PPAP files/, "/chemical-erp-software": /does not write safety data sheets/,
    "/textile-erp-software": /does not keep one item in many sizes and colours/, "/plastics-packaging-erp-software": /does not read a moulding machine/,
  };
  for (const [path, words] of Object.entries(no)) {
    await page.goto(path);
    const text = await page.locator("main").innerText();
    expect(text, path).toMatch(words);
    expect(text, path).not.toMatch(/₹|PPAP-ready|ISO certified|best ERP|guarantee/i);
    await expect(page.locator(".pl-slip").first(), path).toBeAttached();
    await expect(page.locator('[data-section="automation"]'), path).toBeAttached();
  }
});

// svasamm#167: the CRM page says what the CRM does; after-sales service is set up for each client and says so.
test("CRM and after-sales pages claim only what is true", async ({ page }) => {
  for (const path of ["/pages/crm.html", "/crm-software"]) {
    await page.goto(path);
    expect(await page.locator("main").innerText(), path).not.toMatch(/custom stages|your own stages|pipeline you define|GPS|offline/i);
  }
  for (const path of ["/pages/service-desk.html", "/helpdesk-software"]) {
    await page.goto(path);
    const text = await page.locator("main").innerText();
    expect(text, path).toMatch(/set it up for each client/);
    expect(text, path).not.toMatch(/SLA|customer portal/);
  }
  // The seven guides that used to promise tickets, timers and custom stages (Mithun, 31 Dec 2026: "Correct all seven").
  for (const slug of ["crm-for-b2b-sales", "crm-for-services-firms", "crm-for-distribution", "itsm-fundamentals-guide", "service-desk-for-internal-it", "service-desk-for-msps", "service-desk-for-customer-support"]) {
    await page.goto(`/pages/${slug}.html`);
    const text = await page.locator("main").innerText();
    expect(text, slug).not.toMatch(/\bSLA|ticket|knowledge.base|during onboarding|weighted value/i);
    if (!slug.startsWith("crm")) expect(text, slug).toMatch(/set up for each client/);
  }
});
