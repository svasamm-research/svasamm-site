@AGENTS.md

# Svasamm website (redesign) — Next.js

The SEO/GEO-first marketing site for **Svasamm Research Pvt Ltd**, rebuilt in Next.js from
the Nocturne redesign at `~/Downloads/svasamm-website-redesign` (README.md +
content-and-seo-map.md + design-tokens.css + `prototypes/*.dc.html` = source of truth for
tokens, copy, structure, and per-page SEO/JSON-LD). Replaces the live gulp site at cutover
(this repo — the gulp source was removed when the migration landed; see `## Billing pages and the registered identity (1 Oct 2026)

Cashfree reviews svasamm.com before approving payments, so the site carries `/pricing`,
`/refund-policy`, `/shipping-policy`, `/delete-account` (Google Play needs it), and a
"Software subscriptions" section in `/terms` (`#subscriptions`). Source: the T4Suite
session's `web-dev/HANDOFF-pricing-and-billing-policies.md`.

- **`/pricing` is the one place prices ARE published** — an exception to the Svasamm
  Digital guardrail "never prices", because a subscription a provider charges needs a
  published figure. T4Suite only, per user from `docs/console/pricing.md` in the platform repo; every other product is "pricing on request", read from
  `PRODUCTS`. The T4Suite figures are also on t4suite.com/pricing — change both together.
- **Who we are comes from `BUSINESS` in `lib/site.ts`, and nowhere else.** The registered
  address is the GST certificate's wording (contact, legal pages, every JSON-LD block); the
  footer uses the settled short form; GSTIN and CIN are on the contact page. The postal form
  "Nabagram, Konnagar" is retired — Konnagar as a locality in prose is still true.
- **Refund, Privacy and Terms must agree** (30 days to export after an account ends, then
  deleted; read-only after 7 days unpaid; never deleted for late payment). Each file says so
  in a comment; change all three together.
- ⚠️ `billing@svasamm.com` is on the refund and shipping pages. Do not deploy until Mithun
  confirms the mailbox receives mail.

## Deployment`
below for what actually ships).

> **Heed AGENTS.md above: this is Next 16 — read `node_modules/next/dist/docs/` before
> writing Next code.** Key: `params` is a `Promise` (await it); `generateMetadata` async;
> `sitemap.ts`/`robots.ts` return `MetadataRoute.*`; JSON-LD via a `<script type="application/ld+json">`.

## SEO/GEO — active initiative (from 2026-07-27)
Goal: bring **svasamm.com to lucoze.com's SEO level** so Google ranks it. Two payoffs: inbound leads for
**Svasamm Digital** (the web/SEO service) **and** a live "we rank our own site" proof-point for that sales
pitch. **Workflow: assistant runs the audit READ-ONLY (claude-seo `/seo audit`, `/seo geo`) + hands the
founder a prioritized fix list; the FOUNDER executes writes** (this repo is founder-owned; coordinate before
editing). Don't touch UAT indexing (stays `noindex`).

**Status (2026-07-28):** audit done (~83/100 — site is strong; bottleneck is authority + indexation, not
on-page). GSC connected (`sc-domain:svasamm.com`, service account = **Owner**); 57/57 URLs pushed to the
Indexing API; sitemap processed. **Winning clusters (GSC):** 🏆 rice-mill/Millingo at **pos ~8** (the quick
page-1 win) · 💰 healthcare/Svasamm-Digital at **pos ~59** (revenue-relevant, slow — needs GBP + reviews).
**Adding/editing SEO content — the workflow (the extractor is GONE):** `lib/articles.ts` is the frozen
generated set — do NOT try to regenerate it. **New articles** go in a **hand-authored source file**
(`lib/rice-mill-articles.ts`, `lib/digital-articles.ts`) merged in `lib/article-registry.ts` ("add a future
source in this file only") — this auto-routes (`app/pages/[slug]`) and auto-sitemaps (`app/sitemap.ts`).
**Small edits to existing generated articles** = minimal hand-edits in `articles.ts` (safe — nothing
regenerates it). New pages need **no hero** (gradient fallback when the slug isn't in the auto-gen
`heroes.ts`); section `text` is **plain** (no inline links) — cross-link via the `related[]` array whose
`href` is a `PROTO_TO_ROUTE` key in `lib/routes.ts`; breadcrumbs render from the `BreadcrumbList` JSON-LD.
Always `yarn typecheck` + `yarn build` before committing. Facts come from the marketing-vault (cited).

**Done (branch `feature/svasamm-seo-nap`, committed, NOT deployed):** rice-mill quick wins — new
`cmr-out-turn-shortfall-moisture` page + front-loaded CMR/yield/GST intros + cross-links (build-verified,
62 pages). NAP: svasamm phone → 9007793575. **Next:** healthcare cluster + more Millingo content
(plans in `~/Projects/web-dev/svasamm.com-audit/`). No deploy without the founder's explicit go.

**Kept out of Google, and where a guide meets its product (10 Nov 2026):**
- `lib/indexing.ts` — the ONE list of pages that stay live but are `noindex` and out of the
  sitemap; the page metadata and `app/sitemap.ts` both read it. Today: every Svasamm Digital page,
  healthcare and schools (Mithun's decisions, 10 Nov 2026, web-dev `docs/seo-operating-plan.md`).
- `lib/product-moments.ts` — a guide's product box, placed after the section it names (word for
  word; a walk fails if the heading changes). A guide listed there gets `MOMENTS_CHANGED` as its
  sitemap lastmod at least.

## Forms, 404 and titles shared by the three sites (10 Nov 2026)

- **Phone field: a country picker, India first, then every country.** The list is `lib/countries.json`,
  generated by `web-dev/tools/gen_countries.py` (Google's libphonenumber) and identical in all
  three sites; regenerate it there, never edit it. The number is checked against the chosen
  country's lengths and sent as `+<code> <number>`. `components/PhoneField.tsx` is the one field (contact and jobs forms). The jobs Lambda accepts a non-Indian number with its code; a +91 one must still be a mobile (`aws/contact-form/apply.test.mjs`).
- **Required fields carry a red `*`.**
- **The 404 offers ways forward**: the site's main doors, each followed by a walk that fails if one
  stops opening.
- **A repeated slash (`//x`) 301s to `/x`** in nginx (`scripts/check-nginx.sh` checks it). The
  Playwright static server does not copy redirects, on purpose.
- **Titles and descriptions are fitted at render** (`lib/seo-fit.ts`): over 60 characters a title drops its
  brand suffix; over 160 a description keeps whole sentences. Too long even then: shorten the source.
  web-dev's Monday `seo_pages.py` reports anything still over.

## Tests — the release gate (2 Oct 2026)
**A release cannot deploy unless these are green** (`test` job + the nginx step in `deploy.yml`; PRs run the `test` job too).
- ⛔ `yarn lint` (0 errors, at most 20 warnings) — the release runs it first. On 29 Nov 2026 uat-v0.13.0 stopped on one unescaped `'` in pricing; the PR's Lint check had been red since 23 Nov and was merged anyway. **Every PR check green before a merge — Lint and Semantic Commits too** (subject in lower case: `fix(pricing): escape …`).
- `yarn test:e2e` — builds, then for EVERY page in `out/sitemap.xml`: 200, one h1, canonical = its sitemap URL, meta description, no console errors, no sideways scroll at 390px; every internal link resolves; the contact form keeps its fields. A new page is tested the day it is added.
- **Approved screenshots** of five key pages (`tests/e2e/site.config.ts` → `keyPages`), desk + phone, in `tests/e2e/__screenshots__/`, compared ONLY on Linux — on a Mac run `yarn test:visual` (Docker). **Meant to change the design?** `yarn build && yarn test:visual:update`, look at the new PNGs, commit them with the change. An unexplained PNG change in a PR is the thing to question.
- **Run `yarn test:visual` before calling a phone layout done** — it runs the WHOLE suite on Linux, and Linux fonts are wider: on 2 Oct 2026 eight healthcare articles overflowed 390px on Linux (a long `.sv-btn` label; `nowrap`) and passed on the Mac.
- `yarn test:nginx` — the real nginx: pages 200, unknown 404, the moved-page 301s, www → apex, security headers, no `X-Robots-Tag` on the production host. Fails (does not skip) without Docker.
- `site.spec.ts`, `visual.spec.ts`, `static-server.mjs` are the SAME files in t4suite-site and lucoze-website — change all three.
- **`svasamm.spec.ts` is svasamm.com's own** (15 Oct 2026): no raw `**` on any page, no claim the code does not support
  (self-hostable, ABDM-ready, GPS, Sauda, levy memos, multi-unit…), two-axis tables, bold facts, the resources chips,
  contents and read-next, the tracker's events, Sign in/WhatsApp links, the journey, team and jobs (incl. the apply form).
  Bold is `**text**` in an article's BODY only — an intro, title, meta or FAQ is plain text and shows the asterisks.
  The contact/jobs Lambda has its own test: `node aws/contact-form/apply.test.mjs`.

## Stack
Next 16 (App Router, **SSG** — every page static HTML for SEO) · React 19 · TypeScript ·
Tailwind v4 (CSS-first `@theme`) · Inter via `next/font` · Phosphor via
`@phosphor-icons/react/dist/ssr`. Package manager: **yarn**. `yarn dev` / `yarn build`.

## Design system

> **⭐ CURRENT SOURCE OF TRUTH = `svasamm-handoff/` (dated 2026-08-09)** — a complete 53-page
> `.dc.html` handoff + its `svasamm.css` (supersedes the older `~/Projects/web-dev/claude-code-handoff`).
> Its `--sv-*` tokens are **already byte-identical to `app/svasamm.css`** (the design system is correctly
> ported). Read `svasamm-handoff/README.md` + `pages/<X>.dc.html` as the visual reference for any page.
>
> **🐛 ROOT CAUSE of "brightness not coming out" (diagnosed 2026-08-09):** the rebrand shipped every
> component reading **nocturne's `--color-*` role-flipped ramp** (a lossy approximation of the dark theme —
> `--color-accent-300` is `#2b6fe3` where the design's `--sv-brand-300` is the airy `#8fb6fb`; the airy
> `brand-200/300/400` tints + `--sv-teal`/`--sv-amber` signal colours are missing entirely) **instead of the
> crisp `--sv-*` design tokens**. Fix = port each component onto `--sv-*` + the `.sv-*` classes, NOT a global
> `--color-*` remap (some components use `--color-accent-300` for icon *colour* → a blind remap regresses them).
> **For any new/ported UI use `var(--sv-*)` + `.sv-*` classes (`.sv-card`, `.sv-chip`, `.sv-btn*`, `.sv-tag*`,
> `.sv-eyebrow`, `.sv-field-deep`), never `--color-*`.**
>
> **✅ WHOLE SITE PORTED (branch `feat/productpage-design-match`, off develop, build green 71pg, verified, NOT deployed).**
> **Every component now renders off `--sv-*` — ZERO `--color-*` left in `components/`/`app/`.** Pattern (follow it for
> any new UI): `.sv-card`/`.sv-card-i` surfaces, `.sv-chip`/`.sv-chip-sm` brand icon chips, `.sv-btn*`, `.sv-tag*`
> (incl. `sv-tag-teal`/`-amber` signal), `.sv-eyebrow`, `.sv-seg`, `.sv-table`, `.sv-field`/`.sv-input`, `.sv-field-deep`
> (navy CTA band), `.sv-wrap`, `.sv-muted`; hero = `.pp-hero-wash` + `.pp-hero` grid with a **framed photo in a
> `.sv-card`** (`sv-sh-3`) + mono teal-dot `<figcaption>` (products use `/hero/<id>.webp`; Article gates on a
> `HERO_SLUGS` set with a copy-only fallback). Per component: **ProductPage** (6 product pages), **Home** (`app/page.tsx`
> — suite panel, regions `.sv-table`), **Article** (34 guides/states/compares), **SolutionsPage**
> (`.sv-seg`), **ContactPage** + **ContactForm** (`.sv-field`/`.sv-input`, all AWS/a11y logic intact), **SiteHeader**
> (white mega-menu `.sv-card` panels) + **SiteFooter** (navy `--sv-navy` ground, per `Footer.dc.html`; Company col
> trimmed to All solutions/About/Contact), **AboutPage**, **LegalPage**. globals.css: all `.pp-*`/`.lg-*` helper
> usages migrated to `--sv-*`; header/footer hover rules live in `.svh-item`/`.svf-link`. **Kept our IA + phone
> 90077 93575 + section order; SEO/JSON-LD byte-identical** (founder: "match visuals only, keep our IA", 2026-08-09).
> **⚠️ Open items:** (1) `components/HeroBackground.tsx` + its `.sv-hero` globals CSS are now **orphaned/dead** (safe to
> delete). (2) **Footer is navy** per `Footer.dc.html` — founder's Millingo screenshot looked lighter; confirm navy vs
> light (one-line flip). (3) Founder to swap the exact Millingo hero photo (`/hero/millingo.webp`). (4) `@theme` in
> globals still carries the old `--color-*` ramp for any stray Tailwind utility — harmless, migrate if a util looks off.

## (historical) Rebrand v0.3.0 (⚠️ superseded by the handoff-2 port above — branch `feat/svasamm-rebrand`)
- **Nocturne dark → Svasamm light-enterprise rebrand** is built + verified on `feat/svasamm-rebrand`
  (NOT yet deployed; awaiting founder review → v0.3.0). Source spec = `~/Projects/web-dev/claude-code-handoff/`
  (`MIGRATION-svasamm-theme.md` + `svasamm.css` + reference `.dc.html`). Applied to the **Next.js app**
  (the handoff assumed `.dc.html` files, which this repo doesn't have — 0 `.dc.html`). How it was done:
  (a) **`app/svasamm.css`** = the design system, imported by `globals.css`; (b) **`nocturne.css` `:root`
  re-pointed to the light palette** (role-flipped neutrals: `neutral-300/400/500`→dark secondary/muted
  text, `neutral-700/800`→light borders; accent ramp→brand blues) so every `var(--color-*)` + Tailwind
  utility recolours with no per-component churn; `@theme` in globals mirrors it; (c) **icons Phosphor→Lucide**
  in `Icon.tsx`/`IconClient.tsx` — the `ph-*` names are KEPT (map re-points to Lucide, stroke 1.75) so
  call-sites are untouched; (d) **IBM Plex Sans/Mono via next/font** (`--font-plex`/`--font-plex-mono`);
  globals `:root` remaps `--sv-font`/`--sv-mono` onto those; (e) filled primary buttons, real bordered+
  shadowed cards, light chips; Ken Burns/dark glow removed; new enterprise-blue logo (`public/assets/logo-svasamm.svg`);
  (f) a11y: skip link + `id="main"` (all `<main>`), full FAQ ARIA, contact-form label/aria/role=alert.
  **SEO byte-identical** (never touched `lib/*` data, metadata, or JSON-LD). Lucoze untouched.
- **Rebrand refinements (post-review):** (1) **icon chips use the reusable `.sv-chip`/`.sv-chip-sm` class**
  (svasamm.css — brand-50 bg, brand-100 border, brand icon), NOT inline `background:accent-900` (that was the
  dark-theme chip); use `.sv-chip` for any new icon chip, don't re-inline. (2) **Header nav trimmed to
  Solutions / Resources / Contact** — "Regions" (`/#regions`) and "Why Svasamm" (`/#why`) were removed
  (founder decision): same-page anchors carry no indexable URL / link-equity and were permanently blue (they
  lacked the explicit neutral colour siblings set → fell back to `a{color:accent}`). The homepage `#regions`/
  `#why` sections stay (content); the **footer still links them** (not yet removed — flag if consistency wanted).
  The dead unused `NAV_LINKS` array in `lib/site.ts` was deleted. (3) **ProductPage section order = Hero →
  Capabilities → Built-for → Resources → Tiers → FAQ → CTA** (Tiers moved *below* Built-for/Resources). (4)
  Product-page **resource links use `.pp-reslink`** (hover highlight + slide-in arrow) for click affordance;
  `.pp-link` gains hover-underline. **IA/SEO decisions (founder-confirmed, don't re-raise):** capabilities
  stay **static info cards** — NO per-capability pages (2-sentence blurbs = thin/duplicate → SEO-negative; the
  mapped guides are already linked in Resources). **NO Lucoze-style Locations grid** for Svasamm (national,
  multi-product; the only geo-relevant product, Millingo, already has state pages WB/UP/Odisha/Bihar linked).
- **🐛 GOTCHA (hard-won):** `svasamm.css` shipped with a leading `@import url(fonts.googleapis…)`. Once it's
  inlined via `@import "./svasamm.css"` in `globals.css` that line lands **mid-file** → violates
  "**@import must precede all rules**" → **Turbopack (`yarn dev`) errors**, though the prod build hoisted it
  (so `yarn build` passed but dev broke). Fix = **removed that `@import`** (fonts come from next/font anyway).
  **Never add a remote `@import url(http…)` to any CSS that gets `@import`ed into `globals.css`** — load fonts
  via `next/font` instead. The rebrand branch's `app/svasamm.css` already has it removed (documented in-file).
- (below = the pre-rebrand Nocturne baseline on `develop`/`main`, still live until v0.3.0 ships)
- `app/nocturne.css` = the redesign's `design-tokens.css` verbatim (minus the Google-Fonts
  `@import`; `--font-heading/body` point at the `next/font` `--font-inter`). Single source
  for `:root` vars + base styles + component classes (`.btn`, `.card`, `.tag`, `.table`,
  `.hr`, `.input`, …).
- `app/globals.css` = `@import "tailwindcss"` + nocturne + an `@theme` block that mirrors the
  core tokens so utilities exist (`bg-bg`, `text-accent`, `border-neutral-800`, `rounded-lg`,
  `shadow-md`, `mob:` = 860px breakpoint).
- Core: bg `#161826`, surface `#232532`, text `#e9e9ed`, accent `#9184d9` (blurple).
  Heading weight **500** (never bolder). Primary buttons are **outlined**, not filled.
- Icons: `components/Icon.tsx` maps `ph-*` names → curated Phosphor SSR components (add
  names there as pages need them — don't import the whole library).
- Logo: `public/assets/logo.svg` (logo-nocturne).

## Architecture (mirror the prototypes)
- Shared components: `SiteHeader` (client — mega-menu + mobile), `SiteFooter` (server),
  `ProductPage` (reusable product body), `Article` (reusable long-form body). Keep interactive
  bits (mega-menu, FAQ, contact form) as the ONLY client islands; everything
  else is server-rendered.
- `app/not-found.tsx` — branded 404 (Nocturne header/footer + a link home). Owning this
  route matters: without it, Next's built-in not-found boundary renders its own default
  title alongside the root layout's, producing two `<title>` tags in `out/404.html`.
- **Hero images**: `components/HeroBackground.tsx` renders `/hero/<slug>.webp` + scrim for
  every hero (home, Solutions, product, article). **Layering contract:** image+scrim sit at
  `z-index:0` inside `.sv-hero`; the content wrapper MUST carry `.sv-hero-content`
  (`z-index:1`) or the photo paints over the text. Which slugs have a photo is
  `lib/heroes.ts` — **auto-generated**, don't hand-edit. Contact/About/Privacy/Terms
  deliberately have no photo (plain gradient hero).
- Data: **in-repo typed data** in `lib/` (`types.ts` shaped to the planned Sanity schemas;
  `site.ts` = SITE_URL/BUSINESS/PRODUCTS registry). Fetch at build time only — migrate to
  Sanity later via a data-access layer without touching components.

## Routing / SEO (README §Routing + §SEO)
- Preserve the canonical `/pages/*.html` scheme so indexed URLs carry over.
- `/` home; `/privacy`, `/terms`; `/pages/[slug]` dispatcher (slug includes `.html`) → decides
  Solutions / Contact / About / ProductPage / Article by slug.
- Per page: unique title+description, `<link rel=canonical>` to `/pages/*.html`,
  `robots index,follow`, OG tags, and the **exact JSON-LD** copied from the `.dc.html` helmet
  (Organization/WebSite home; Service+BreadcrumbList+FAQPage products; Article+…+FAQPage
  guides/compare; Service(areaServed/audience)+… industry/state; ContactPage). `sitemap.ts` +
  `robots.ts` from the same slug list. One `<h1>`/page; keep FAQs (GEO).

## Business facts (verbatim — CHANGED from the old site)
- Svasamm Research Pvt Ltd · Nabagram, Konnagar, Hooghly, West Bengal 712246, India
- Email **query@svasamm.com** · Phone **+91 90077 93575**
- Do NOT state unverified metrics (no "300% ROI / 50+ clients / ISO 27001"); no "Videozjet".

## Key files
- **The factory theme and the home page (Mithun, 31 Dec 2026, v0.23.0, svasamm#153). Newest: it beats every older design note here.**
  `app/theme.css` is the theme of EVERY page (blue first screen, yellow action, ink outlines, Bricolage Grotesque headings, no small label above a section).
  Home = `components/Factory.tsx` (moves; Pause; stands still for reduced motion and approved pictures through `--still`), drawn by `lib/iso.ts`;
  its stories and three industries are `lib/home-stories.ts`; Millingo is one block with `HeroStage`. Page drawings are `public/art/*.svg`:
  after changing `lib/iso.ts` run `node scripts/iso-art.mjs` (Node 24, by hand) and commit them. The India map is on the Millingo page (`MillStates.tsx`).
  Every card in `ROAD` and `STORIES` is something the platform does: read its code before changing one. No recipes inside recipes, machine data or CAD.
- **Departments, drawings and motion (Mithun, 31 Dec 2026, svasamm#154 to #160).** ⛔ A department has ONE name, colour and building
  everywhere: `lib/departments.ts`; `deptOf(title)` puts its sign on a feature card. The home story = `components/OnePaper.tsx`
  (`PAPER`, `lib/one-paper.ts`). ⛔ Industry and country pages show their own PROCESSES, `lib/processes.ts` in `ProcessLine`: figures add
  up (a test checks), a step says only what the platform records. Every product page opens on a drawing (`lib/hero-art.ts`), its screens
  come lower; no stock photographs. Machines: `lib/plant.ts`, `lib/machines.ts`; after a change run `node --no-warnings scripts/iso-art.mjs`.
  `MillLine`, `ScreenWalk`, `Ending`, `lib/covers.ts` as before. ⛔ Ideas from other sites, never their drawing, words, font or code.
- ⛔ **Balance (Mithun, 31 Dec 2026).** One thing moves at a time, plays once and rests; a long scene has "Skip this". Nothing loops for ever (a test checks).
- **Counting (svasamm#160).** `components/Tracker.tsx`; names in web-dev `docs/plausible-goals.md`; Monday's `tools/seo_experience.py` reads them.
  A new `<section>` is counted by its `data-section`, id or heading. Never send a typed word.
  ⛔ Every event goes through `track()` in `lib/track.ts`, never `window.plausible` itself: it adds `page_type` and `where` ("page › section › what", Mithun, 1 Jan 2027, svasamm#179).
- **Country, picks, screens (Mithun, 31 Dec 2026, svasamm#162).** `lib/country.ts`: what they chose in the header (`CountryPicker`), else the time zone,
  else Cloudflare's `/cdn-cgi/trace`. ⛔ It suggests; nobody is ever sent to another page. "Where to go next" = three picks (`lib/picks.ts`), the rest
  behind one closed line so the links stay for Google. India pages show PHOTOGRAPHS of the running app (`scripts/app-screens.py`, v0.18.0); pages for
  other countries keep drawn screens in their own currency until platform #4034. ⛔ An app screen that is empty or grey is not shown: CRM and after-sales
  have a drawing only. Menus use one line style, `ArtLink`; an industry's drawing is `art` in `INDUSTRIES`.
- **Inside a country (Mithun, 31 Dec 2026, svasamm#163 to #165).** A chosen country keeps the logo, menus, footer, picks and form in `/ae`, `/sa`, `/sg` or
  `/uk` until it is switched: `lib/country-nav.ts` lists each folder's four selling pages and four guides, `lib/countries/<cc>.ts` is their text (index:
  `lib/countries/pages.ts`; `lib/countries.json` is the PHONE field's list). ⛔ Every legal figure is a row in `lib/countries/law/<cc>.json`, read from an official
  page and read again every Monday by web-dev `tools/law_watch.py`. ⛔ E-invoicing and salary files are "planned with you": never ready, approved,
  certified, "a local partner" or "during onboarding". The button is "Talk to us". `hreflangFor()` joins only real equivalents; a guide names only itself.
- **Plant automation (svasamm#166).** `lib/automation-pages.ts`; block `AutomationBlock` on the factory pages. Built for each plant beside SAP or any ERP; machines are
  read, never controlled; not part of the app; no client is named.
- **Four trades (svasamm#172 to #175, v0.24.0, Mithun 1 Jan 2027).** Auto parts, chemicals, textiles, plastics and packaging: text in `lib/trade-pages.ts`, whose header lists what the
  platform does NOT have (sizes and colours, rolls, serials, EDI, PPAP, safety sheets). Each page says so; a test checks. Linked from the manufacturing page and All solutions, not from the header menu.
- ⛔ **A price of ours stands on `/pricing` and nowhere else (Mithun, 1 Jan 2027):** no product page, guide, FAQ, llms.txt or structured data; those say "the Pricing page, in the menu at the top". A test reads every built page.
- **Pricing by what you run (Mithun, 1 Jan 2027, svasamm#181, v0.25.0).** "Pricing" is in the header (not inside a country's folder). `/pricing` = `components/PriceChooser.tsx`:
  rice, flour, dal, oil, poha mill (`lib/millingo-plans.ts`, by tonnes MILLED) or another factory (`lib/pricing.ts`, from ₹9,999, then quoted). `/pricing#flour` opens one.
  Four plans, four colours; a card says only what it ADDS: size, messages and SERVICE (`help`, a promise the team keeps); every feature stays in every plan. Set-up never has a figure. What each plan leaves us: business `finance/pricing/` (internal).
- ⛔ **The footer is short (Mithun, 1 Jan 2027):** four columns, at most six links each (`FOOTER_PRODUCTS`, `FOOTER_INDUSTRIES` in `lib/site.ts`). Every other page is listed on
  All solutions (`components/AllPages.tsx`). Tests count the links and fail on a page nobody links to. T4Suite and Lucoze are not in the footer.
- **CRM and after-sales (svasamm#167).** `lib/crm-service.ts`, whose header says what is true. After-sales service (address `service-desk.html`) is set up for each
  client, not a ready module. Field sales is Millingo's, not the CRM's.
- **Outside India (svasamm#158).** `components/AbroadBar.tsx` (the country above) takes the guide bar's place; `Lands` is the band.
- **Resources** (menu and page) are for factories and mills: `HUB_CARDS`. The clinic and school marketing guides keep their addresses, noindex.
- ⛔ **`yarn test:seo`** compares the build with `tests/seo-baseline.json`: a lost title, heading, question, answer, link, structured data or text
  fails the pull request. Meant? `yarn test:seo:update`, read the baseline's diff, commit it with the change.
- **Home, pricing and mill pages (Mithun, 26 Dec 2026, v0.22.0).** The home page (since 31 Dec for all factories, above) keeps
  no prices, no "Coming" label; other products are one small row. Hero = fifteen modules, `lib/home-modules.ts`,
  pictures from `scripts/module-screens.py` (design boards until photographs after platform v0.17.0). Mills and their
  pages: `lib/mills.ts`; flour, dal, oil and poha copy: `lib/mill-pages.ts` (figures are the owner guides': change both).
  `/pricing`: see "Pricing by what you run"; `/pricing/features` = `lib/millingo-features.ts`,
  only what the software does today. A WhatsApp count never appears without `WHATSAPP_FROM`. `.ml-*` styles, `--sv-text`.
  CMR states: `lib/cmr-states.ts`, all 20 by name; "covered" everywhere, "built in" only for West Bengal and Uttar Pradesh.
- **`ONE` and `INDUSTRIES` in `lib/site.ts` (v4 tunes, 11 Oct 2026).** `ONE` = the products on Svasamm One,
  each with its kit colour and a real screen in `public/screens/`; being in `ONE` is what puts a product in
  the home hero, the home cards, the menu's "Svasamm One products" column and the footer — everything else
  in `PRODUCTS` is "Also built for clients". `INDUSTRIES` drives the menu's and footer's industry column;
  every href must be a page that exists. Design: v4 page of https://claude.ai/artifact/MUgYHMsV8yiEgZk75NnErc.
- **Svasamm Materials is NOT its own product on this site (Mithun, 27 Nov 2026).** It is part of Millingo and of Svasamm One's ERP (and may be sold alone), so it has no page, menu entry, home card, hero slide or contact option. Its four guides are `lib/materials-articles.ts`, parented to the ERP page (`/pages/erp.html`, which carries the purchase and stores features and FAQs); Millingo's FAQ names it for the mill's stores. The header of `lib/materials-articles.ts` lists what the code does and what is NOT claimed (FIFO, batches, serials, expiry, unit conversion, e-way bills) — re-check against svasamm-platform `modules/materials` before adding a claim. Industry pages (ERPNext's /industry pattern) are the next version. Screens: `public/screens/materials-*.webp`, from the Materials canvas (…/GtdFXAw3YhjmCniJAaWejf).
- **Product logos (12 Oct 2026): `components/ProductLogo.tsx` + `lib/wordmarks.ts`.** Copied from each product's
  design, never redrawn: Millingo = its canvas (8 Oct poster, Inter Tight 800), T4Suite = `packages/t4suite` Brand.tsx,
  Lucoze = lucoze-website Logo.astro. Wordmarks are OUTLINED paths (`scripts/outline-wordmarks.py`) so the site loads
  no extra font. People has no logo designed — it shows the launcher icon on its green.
- **India map: `lib/india-map.ts`** (generated by `scripts/india-map.py` from @svg-maps/india, CC BY 4.0 — the credit
  under the map is required). States in `REGIONS` (`lib/home.ts`) are filled and linked to their guides.
- **Sign in → app.svasamm.com** with `utm_source=svasamm.com` and a "Sign In Click" event `{ site, location }` in GA4
  and Plausible; t4suite-site sends the same event with its own site. The Plausible goal must exist in its dashboard.
- `lib/products.ts` — 7 solutions (6 products + Svasamm Digital; Service+Breadcrumb verbatim from helmets; **FAQPage
  generated for every product** from its visible `faqs` via `faqPageLd()` for GEO) ·
  `lib/articles.ts` —
  **AUTO-GENERATED** by `scratchpad/extract-articles.mjs` (evals Article.dc.html `data()` +
  merges each wrapper helmet); re-run the extractor, don't hand-edit · `lib/home.ts` —
  home cards/regions/whys · `lib/pages.ts` — Solutions/Contact/About SEO+JSON-LD ·
  `lib/routes.ts` — `PROTO_TO_ROUTE` (every `.dc.html`→route) + `toRoute()`.
- **Svasamm Digital for Healthcare** (`/pages/digital-healthcare.html`, id `digital-healthcare`):
  healthcare-digitisation **service**, modelled as a solution — `lib/digital.ts` holds the
  `Product` record (**all copy lives there**) and `lib/products.ts` registers it, so it renders
  through the shared `ProductPage` and appears in the mega-menu, footer, home grid, Solutions
  page and sitemap automatically. **Both Digital lines are categorised `service`** (a distinct
  nav/home/filter category — `category`/`kind` union now `vertical | platform | service`), so the
  mega-menu (`SiteHeader`), and Solutions page render a separate **Services**
  group and the "vertical products" spotlight excludes them; cards keep the **"Service"** tag.
  Schema is `Service`, not a product type. **Svasamm Digital for Schools is LIVE** alongside
  Healthcare (`/pages/digital-schools.html`, id `digital-schools`, `lib/digital-schools.ts` +
  `lib/schools-articles.ts`) — same structure/guardrails, education wording.
  - **Positioning (founder, 2026-08-03): ongoing organic-growth PARTNERSHIP, not build-and-leave.**
    Both hubs lead with continuous monitoring (Search Console / Analytics / Plausible), long-tail
    keyword strategy, and algorithm-resilience — NOT a one-time build. Keep the honesty guardrail:
    describe the ongoing work, never promise a specific ranking.
  - **Content cluster:** hand-authored articles — healthcare **8** in `lib/digital-articles.ts`
    (6 guides incl. nursing-home + Kolkata pages + 2 approach-comparisons), schools **6** in
    `lib/schools-articles.ts` — no named competitors, per the medical-ad guardrails; surfaced via a
    Resources block on the product page **and** a curated **`RESOURCE_GROUPS`** dropdown in the
    header (`site.ts` → rice-mill / healthcare / school guides). `lib/articles.ts` is the **frozen auto-generated** set
    (the extractor lived in the old `svasamm-web` scratchpad and is not in this repo — do not
    hand-edit it); **`lib/article-registry.ts` is the single merge point** — routing and the
    sitemap import `ARTICLE_BY_SLUG` from the registry, never from `articles.ts` directly. Add a
    future article source there. **Guardrails:** publish tier scope but never prices (CTA "Request a
  proposal"); no case studies/testimonials/client logos/result metrics (no clients yet); never
  promise patient volume, revenue or clinical outcomes; never emit
  `MedicalOrganization`/`Physician` for Svasamm — it is a provider *to* healthcare. Published
  delivery timeline is ~4 weeks from content + GBP-access handover; published exclusivity
  radius is ~5 km (matching Google's nearby-results proximity). Spec:
  `docs/superpowers/specs/2026-07-19-svasamm-digital-service-design.md`.
- Components: `ProductPage`, `Article`, `SolutionsPage`, `ContactPage`, `AboutPage` (server
  bodies) · `SiteHeader`, `FaqAccordion`, `ContactForm` (client islands) ·
  `JsonLd`, `LegalPage`. Dispatcher: `app/pages/[slug]/page.tsx` (slug incl. `.html`).
- **Icons: two maps.** `Icon.tsx` = full set for **server** components; `IconClient.tsx` =
  ~15-icon subset that the **client islands** import — keeps the other ~45 server-only
  Phosphor icons out of the client bundle (cut first-load JS ~34KB gzip). Add island-used
  icons to BOTH; server-only icons to `Icon.tsx` only.
- **Hero photographs are gone (31 Dec 2026)**: drawings only, see "Departments, drawings and motion".
- **Favicon**: the real icons (`favicon.ico`, `favicon-32/16.png`, `apple-touch-icon.png`)
  live in `public/`. Do NOT add `app/favicon.ico` — Next's file-based metadata auto-detects it
  and emits a `<link rel="icon">` that OUTRANKS the `public/` set (this is how the create-next-app
  default Next.js logo leaked into the tab; removed in this branch).
- **Analytics**: `components/Analytics.tsx` loads GA4 (`GA_ID` in `lib/site.ts`,
  `G-EPFCF5F117`) behind a client mount, host-gated off (skips fetching gtag.js on
  `uat.svasamm.com` / `localhost`). Fires `generate_lead` on contact-form submit.

## Progress
- ✅ **All 51 crawlable pages built + verified locally** (home, 7 solutions, 38 articles,
  Solutions, Contact, About, Privacy, Terms) + `sitemap.ts` (51 URLs) + `robots.ts`. `yarn
  build` green, every page prerenders static. Design matches Nocturne (screenshot-verified
  desktop + mobile). SEO: unique title/canonical/OG + verbatim JSON-LD per page; one `<h1>`;
  FAQs. Islands verified (mega-menu, filter, FAQ accordion, contact form validation+success).
  GA4 wired + host-gated. Migrated to a Docker/nginx static-export deploy (see `##
  Deployment`), favicons/llms.txt/OG image carried over, CI green (Node 20, build + typecheck).
- ✅ **Contact form backend DONE (v0.2.4).** Static export can't run a Route Handler, so the
  form POSTs to an off-site **AWS Lambda + API Gateway HTTP API → SES** (from `no-reply@svasamm.com`
  → `query@svasamm.com`, Reply-To enquirer; honeypot + validation). Handler + runbook + idempotent
  deploy script in **`aws/contact-form/`**; endpoint in `ContactForm.tsx` `CONTACT_ENDPOINT`. The
  form pre-selects "Which solution?" from `?solution=<product-id>` (product-page CTAs pass it;
  home/Solutions omit it), collects a **phone** (message field removed — we call to scope). AWS
  account/CLI + org-guardrail notes in memory `reference-svasamm-aws.md`. ⏭️ still open: migrate
  `lib/` data to **Sanity**; content roadmap (expand thin rice-mill guides ~1500w; new healthcare/
  school gap pages); hero image for new pages via `docs/hero-image-prompts.md`.

## Deployment

The redesign no longer ships via the old gulp pipeline — it's a Next.js **static export**
(`output: 'export'` in `next.config.ts` → `out/`), built with `yarn build` and served by
**nginx** in the Docker image (no Node runtime in prod).

- **Static serving**: `out/` → `/usr/share/nginx/html`. nginx `try_files $uri.html $uri
  $uri/ =404` on both `location /` and the `\.(html|htm)$` regex location — Next's export
  emits, per route, a directory (RSC prefetch payload) *and* the real file at `$uri.html`,
  so `$uri.html` has to be tried first or nginx's default directory handling wins and
  301s to a trailing slash instead of serving the page.
- **Docker**: multi-stage build — `node:20` builder (`yarn install --frozen-lockfile`,
  `yarn build`) → nginx runtime stage that only copies `out/` + `deployment/nginx/nginx.conf`.
  `.dockerignore` excludes `node_modules`/`.next`/`out` from the build context.
- **CI/CD (`.github/workflows/deploy.yml`)**: a published GitHub Release deploys — tag
  `uat-vX.Y.Z` (target `uat`) → UAT, tag `vX.Y.Z` (target `main`) → PROD. Workflow: test
  (`yarn build` + `tsc` typecheck) → build/push `svasamm/svasamm-website:<tag>` (+
  `:latest`|`:uat-latest`) to Docker Hub → if `DOKPLOY_DEPLOY_ENABLED=true`, POST the
  matching Dokploy webhook, which pulls and redeploys the app.
- **Edge behavior now lives in nginx** (`deployment/nginx/nginx.conf`), not Traefik:
  - `www.svasamm.com` → `https://svasamm.com$request_uri` (301, path preserved).
  - `Strict-Transport-Security: max-age=31536000` on every response.
  - `X-Robots-Tag: noindex, nofollow` keyed off `Host: uat.svasamm.com` only (same image
    serves prod + UAT; the header is empty — and so omitted — on prod).
  - Five legacy-URL 301s preserving link equity from the old indexed paths:
    `/pages/privacy.html` → `/privacy`, `/pages/terms-of-service.html` → `/terms`,
    `/pages/testimonials.html` → `/` (page removed, no replacement), `/pages/hims.html` →
    `https://lucoze.com/` (product now lives on its own domain),
    `/pages/loan-management.html` → `/pages/services.html` (product dropped in handoff-2).
  - Real `404` status + branded page: `error_page 404 /404.html` (see `app/not-found.tsx`
    above — it exists specifically so `out/404.html` has exactly one `<title>`).
- **GA4** `G-EPFCF5F117`, host-gated off `uat.svasamm.com`/`localhost` (see `## Key files`
  above).
- Full release runbook (branch flow, one-time GitHub/Dokploy setup, Hetzner→Hostinger DNS
  cutover, rollback) is in `docs/deployment.md`.
