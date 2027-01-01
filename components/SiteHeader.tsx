"use client";

import { track } from "@/lib/track";
import { Fragment, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "./IconClient";
import CountryPicker from "./CountryPicker";
import { chooseCountry, LANDS, useFolder } from "@/lib/country";
import { ABROAD_INDUSTRY, AUTOMATION_NAV, toFolder, type Folder } from "@/lib/country-nav";
import ProductMark, { hasMark } from "./ProductMark";
import { PRODUCTS, ONE, INDUSTRIES, RESOURCE_GROUPS, NAV_ONE_IDS, NAV_BUSINESS, NAV_COUNTRIES, INDUSTRY_GROUPS, type NavProduct } from "@/lib/site";

const one = NAV_ONE_IDS.map((id) => PRODUCTS.find((p) => p.id === id)!);
const industries = INDUSTRIES.filter((i) => i.nav !== false);

// Sign in goes to the one Svasamm One app. The link says which site sent the person
// (utm_source) so the app can count it; the click is counted here too, in GA4 and
// Plausible, as "Sign In Click" with { site, location } — the same event T4Suite's site
// sends with its own name, so one report splits sign-ins by site.
const SITE = "svasamm.com";
const signInHref = (where: string) =>
  `https://app.svasamm.com/?utm_source=${SITE}&utm_medium=website&utm_campaign=sign_in&utm_content=${where}`;
// "Sign In Click" must be a Goal in the Plausible dashboard to show up.
const signInClick = (where: string) => track("Sign In Click", { section: "menu", location: where });

function ProductLink({
  p,
  className,
  style,
  children,
}: {
  p: NavProduct;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  if (p.external) {
    return (
      <a
        href={p.href}
        target="_blank"
        rel="noopener"
        className={className}
        style={style}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={p.href} className={className} style={style}>
      {children}
    </Link>
  );
}

// A mega-menu item (icon chip + name + desc); a Svasamm One product wears its own colour.
function MegaItem({ p }: { p: NavProduct }) {
  return (
    <ProductLink
      p={p}
      className="svh-item"
      style={{ display: "flex", gap: 12, padding: 11, color: "var(--sv-ink)" }}
    >
      {hasMark(p.id) ? (
        // The product's real mark (components/ProductMark.tsx), in a tile of the chip's size.
        <span style={{ width: 36, height: 36, display: "grid", placeItems: "center", flex: "none" }}>
          <ProductMark id={p.id} s={30} />
        </span>
      ) : (
        <span
          className="sv-chip sv-chip-sm"
          style={ONE[p.id] ? { background: ONE[p.id].fill, borderColor: ONE[p.id].fill, color: ONE[p.id].on } : undefined}
        >
          <Icon name={p.icon} size={18} />
        </span>
      )}
      <span style={{ display: "block" }}>
        <span
          style={{
            display: "block",
            fontWeight: 600,
            fontSize: 15,
            lineHeight: 1.3,
          }}
        >
          {p.name}
          {p.external ? " ↗" : ""}
        </span>
        <span
          style={{
            display: "block",
            fontSize: 13,
            color: "var(--sv-ink-3)",
            lineHeight: 1.4,
          }}
        >
          {p.desc}
        </span>
      </span>
    </ProductLink>
  );
}

// A product's guided tour, on its own line under the product (svasamm#137).
function TourLink({ p, left }: { p: NavProduct; left: number }) {
  return (
    <Link href={p.tour!} className="svh-item" data-evt="Tour Click" data-evt-loc="menu"
      style={{ display: "flex", alignItems: "center", gap: 7, padding: `8px 11px 8px ${left}px`, marginTop: -4, fontSize: 16, fontWeight: 600, color: "var(--sv-brand)" }}>
      <Icon name="ph-play" size={14} /> {p.name} guided tour
    </Link>
  );
}

// One line of a menu: its drawing and its name.
function ArtLink({ href, src, name }: { href: string; src: string; name: string }) {
  return (
    <Link href={href} className="svh-guide svh-line">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
      <img src={src} alt="" width={46} height={40} loading="lazy" />{name}
    </Link>
  );
}

// The Products menu inside a country: its own four pages, its guides' neighbours and the worldwide software.
const SELL_ICONS = ["ph-stack", "ph-users-three", "ph-factory", "ph-bowl-food"] as const;
function CountryProducts({ f }: { f: Folder }) {
  return (
    <>
      <div style={{ padding: 12 }}>
        <div className="svh-h">For {f.name}</div>
        {f.sell.map((l) => <ArtLink key={l.href} href={l.href} src={`/art/covers/${l.art}.svg`} name={l.name} />)}
      </div>
      <div style={{ padding: 12 }}>
        <div className="svh-h">More software</div>
        {NAV_BUSINESS.filter((l) => toFolder(l.href, f) === l.href).map((l) => <ArtLink key={l.href} href={l.href} src={`/art/covers/${l.art}.svg`} name={l.name} />)}
      </div>
      <AutomationCard />
    </>
  );
}
function AutomationCard() {
  return (
    <div className="svh-see">
      <div className="svh-h">Plant automation</div>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
      <img src="/art/plant-plant-automation.svg" alt="" width={712} height={650} loading="lazy" />
      <p>Keep your ERP. Automate the plant around it.</p>
      <Link href="/plant-automation" className="sv-btn sv-btn-primary">See what we connect</Link>
    </div>
  );
}

// A desktop menu: the trigger, a hover bridge, and the white panel. Open on hover or click.
function NavMenu({
  label,
  id,
  on,
  width,
  columns,
  children,
}: {
  label: string;
  id: string;
  on: boolean;
  width: string | number;
  columns: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        onClick={(e) => {
          e.preventDefault();
          setOpen((v) => !v);
        }}
        className="inline-flex items-center border-0 bg-transparent cursor-pointer"
        style={{ gap: 5, fontWeight: 600, fontSize: 16, padding: "10px 0", color: on || open ? "var(--sv-ink)" : "var(--sv-ink-2)" }}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={id}
      >
        {label}
        <Icon
          name="ph-caret-down"
          size={15}
          style={{ transition: "transform .2s ease", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      {open && (
        // Transparent bridge: keeps the 12px gap hoverable so the menu
        // doesn't close while the pointer travels from trigger to panel.
        <div style={{ position: "absolute", top: "100%", left: -18, paddingTop: 12, zIndex: 20 }}>
          <div
            className="sv-card"
            id={id}
            style={{ width, padding: 10, boxShadow: "var(--sv-sh-3)", display: "grid", gridTemplateColumns: columns, gap: 8 }}
          >
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

// A plain text link in a menu column.
const textLink: React.CSSProperties = { display: "flex", alignItems: "center", gap: 11, padding: "8px 10px", fontSize: 16, color: "var(--sv-ink)", lineHeight: 1.35 };
const rowIcon = { color: "var(--sv-ink-3)", flex: "none" } as const;

export default function SiteHeader({ active = "" }: { active?: string }) {
  const [res, setRes] = useState(false);
  const [mobile, setMobile] = useState(false);
  const folder = useFolder(); // inside a country, every menu stays there (lib/country-nav.ts)
  const groups = folder
    ? [{ heading: `Guides for ${folder.name}`, art: "tax", links: folder.guides.map((g) => ({ title: g.name, href: g.href })) },
       { heading: "Plant automation", art: "connect", links: AUTOMATION_NAV.map((a) => ({ title: a.name, href: a.href })) }]
    : RESOURCE_GROUPS;

  const prodActive = active === "solutions" || active === "products";
  const navColor = (on: boolean) => (on ? "var(--sv-ink)" : "var(--sv-ink-2)");

  return (
    <header
      className="sv-blue sticky top-0 z-50"
    >
      <div
        className="sv-wrap flex items-center svh-row"
        style={{ height: 68 }}
      >
        <Link
          href={folder?.base ?? "/"}
          className="flex items-center"
          style={{ gap: 10, color: "var(--sv-ink)" }}
        >
          <Image
            src="/assets/logo-svasamm.svg"
            alt="Svasamm"
            width={32}
            height={32}
            style={{ borderRadius: 9, border: "2px solid #fff" }}
            priority
          />
          <span
            style={{
              fontFamily: "var(--sv-display)",
              fontWeight: 800,
              fontSize: 23,
              letterSpacing: "-.03em",
              color: "var(--sv-ink)",
            }}
          >
            Svasamm
          </span>
        </Link>

        {/* desktop nav */}
        <nav
          className="hidden mob:flex items-center svh-nav"
        >
          <NavMenu label="Products" id="svh-products-menu" on={prodActive} width="min(900px, calc(100vw - 220px))" columns="1fr 1fr 1fr">
            {folder ? <CountryProducts f={folder} /> : <>
            <div style={{ padding: 12 }}>
              <div className="svh-h" style={{ marginBottom: 10 }}>
                Svasamm One
              </div>
              <div className="flex flex-col" style={{ gap: 2 }}>
                {one.map((p) => (
                  <Fragment key={p.id}>
                    <MegaItem p={p} />
                                      </Fragment>
                ))}
              </div>
            </div>
            <div style={{ padding: 12 }}>
              <div className="svh-h" style={{ marginBottom: 10 }}>
                Business software
              </div>
              <div className="flex flex-col" style={{ gap: 2 }}>
                {NAV_BUSINESS.map((l) => <ArtLink key={l.href} href={l.href} src={`/art/covers/${l.art}.svg`} name={l.name} />)}
              </div>
            </div>
            <div className="svh-see">
              <div className="svh-h">See it work</div>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
              <img src="/art/plant-rice-mill-software.svg" alt="" width={712} height={650} loading="lazy" />
              <p>Follow one lorry of paddy, from the gate to the books.</p>
              <Link href={one[0].tour!} className="sv-btn sv-btn-primary" data-evt="Tour Click" data-evt-loc="menu"><Icon name="ph-play" size={14} /> Take the tour</Link>
              <Link href="/pages/services.html" className="svh-more">All solutions <Icon name="ph-arrow-right" size={15} /></Link>
            </div>
            </>}
          </NavMenu>
          <NavMenu label="Industries" id="svh-industries-menu" on={false} width="min(860px, calc(100vw - 340px))" columns="1fr 1fr 1fr">
            {(Object.keys(INDUSTRY_GROUPS) as (keyof typeof INDUSTRY_GROUPS)[]).map((g) => (
              <div key={g} style={{ padding: 12 }}>
                <div className="svh-h">{INDUSTRY_GROUPS[g]}</div>
                {(folder ? ABROAD_INDUSTRY : industries).filter((i) => i.group === g).map((i) => <ArtLink key={i.name} href={folder ? toFolder(i.href, folder) : i.href} src={`/art/one/${i.art}.svg`} name={i.name} />)}
              </div>
            ))}
          </NavMenu>
          <div
            className="relative"
            onMouseEnter={() => setRes(true)}
            onMouseLeave={() => setRes(false)}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                setRes((v) => !v);
              }}
              className="inline-flex items-center border-0 bg-transparent cursor-pointer"
              style={{
                gap: 5,
                fontWeight: 600,
                fontSize: 16,
                padding: "10px 0",
                color: navColor(res),
              }}
              aria-expanded={res}
              aria-haspopup="true"
              aria-controls="svh-resources-menu"
            >
              Resources
              <Icon
                name="ph-caret-down"
                size={15}
                style={{
                  transition: "transform .2s ease",
                  transform: res ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>
            {res && (
              <div
                className="svh-resbox"
                style={{
                  position: "absolute",
                  top: "100%",
                  paddingTop: 12,
                  zIndex: 20,
                }}
              >
              <div
                className="sv-card"
                id="svh-resources-menu"
                style={{
                  width: "min(860px, calc(100vw - 60px))",
                  padding: 10,
                  boxShadow: "var(--sv-sh-3)",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 8,
                }}
              >
                {groups.map((g) => (
                  <div key={g.heading} style={{ padding: 12 }}>
                    <div className="svh-h svh-art"><img src={`/art/covers/${g.art}.svg`} alt="" width={58} height={48} loading="lazy" />{g.heading}</div>
                    {g.links.map((l) => <Link key={l.href} href={l.href} className="svh-guide">{l.title}</Link>)}
                  </div>
                ))}
                <Link
                  href="/resources"
                  className="inline-flex items-center"
                  style={{ gridColumn: "1 / -1", gap: 6, padding: "4px 12px 10px", fontSize: 16, fontWeight: 600, color: "var(--sv-brand)" }}
                >
                  All guides <Icon name="ph-arrow-right" size={15} />
                </Link>
              </div>
              </div>
            )}
          </div>
          {/* In the menu since 1 Jan 2027 (Mithun, svasamm#181). Rupee prices, so not inside a country's folder. */}
          {!folder && <Link href="/pricing" style={{ fontWeight: 600, fontSize: 16, padding: "10px 0", color: navColor(false) }}>Pricing</Link>}
        </nav>

        <div className="ml-auto flex items-center" style={{ gap: 10 }}>
          <span className="hidden mob:inline-flex"><CountryPicker /></span>
          {/* The wrapper hides it on a phone (it is in the menu there): .sv-btn is unlayered
              CSS and beats Tailwind's `hidden` on the link itself. */}
          <span className="hidden sm:inline-flex">
            <a
              href={signInHref("header")}
              target="_blank"
              rel="noopener"
              onClick={() => signInClick("header")}
              className="sv-btn sv-btn-secondary"
              style={{ fontSize: 14, padding: "10px 16px" }}
            >
              Sign in
            </a>
          </span>
          <Link
            href="/pages/contact.html"
            className="sv-btn sv-btn-primary hidden mob:inline-flex"
            style={{ fontSize: 14, padding: "10px 16px" }}
          >
            Talk to us
          </Link>
          <button
            className="mob:hidden grid place-items-center"
            style={{
              background: "none",
              border: "1px solid var(--sv-line-strong)",
              borderRadius: "var(--sv-r-sm)",
              color: "var(--sv-ink)",
              cursor: "pointer",
              width: 42,
              height: 42,
            }}
            aria-label="Menu"
            aria-expanded={mobile}
            aria-controls="svh-mobile-menu"
            onClick={() => setMobile((v) => !v)}
          >
            <Icon name={mobile ? "ph-x" : "ph-list"} size={20} />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {mobile && (
        <div
          className="mob:hidden sv-light"
          id="svh-mobile-menu"
          style={{
            borderTop: "1px solid var(--sv-line)",
            background: "var(--sv-bg)",
            padding: "16px 24px 24px",
          }}
        >
          {!folder && <><div className="svh-h">Svasamm One</div>
          <div className="flex flex-col" style={{ gap: 2 }}>
            {one.map((p) => (
              <Fragment key={p.id}>
              <ProductLink
                p={p}
                className="svh-item flex items-center"
                style={{
                  gap: 12,
                  padding: "12px 10px",
                  color: "var(--sv-ink)",
                  fontSize: 16,
                }}
              >
                {hasMark(p.id) ? (
                  <span style={{ width: 24, display: "grid", placeItems: "center", flex: "none" }}><ProductMark id={p.id} s={22} /></span>
                ) : (
                  <Icon name={p.icon} size={19} style={{ color: ONE[p.id]?.fill ?? "var(--sv-ink-3)", width: 24 }} />
                )}
                {p.name}
                {p.external ? " ↗" : ""}
              </ProductLink>
              {p.tour && <TourLink p={p} left={46} />}
              </Fragment>
            ))}
          </div></>}
          {[
            { h: folder ? `For ${folder.name}` : "Business software", links: folder ? folder.sell.map((s, n) => ({ ...s, icon: SELL_ICONS[n] })) : NAV_BUSINESS },
            { h: "Your country", links: NAV_COUNTRIES },
          ].map((g) => (
            <div key={g.h}>
              <div className="svh-h" style={{ marginTop: 14 }}>{g.h}</div>
              <div className="flex flex-col" style={{ gap: 2 }}>
                {g.links.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => { const c = LANDS.find((x) => x.name === l.name); if (c) chooseCountry(c.code); }} className="svh-item" style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 10px", color: "var(--sv-ink)", fontSize: 16 }}>
                    <Icon name={l.icon} size={19} style={{ ...rowIcon, width: 24 }} />
                    {l.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="svh-h" style={{ marginTop: 14 }}>Industries</div>
          <div className="flex flex-col" style={{ gap: 2 }}>
            {industries.map((l) => (folder ? { ...l, href: toFolder(l.href, folder) } : l)).map((i) =>
              i.external ? (
                <a key={i.name} href={i.href} target="_blank" rel="noopener" className="svh-item" style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 10px", color: "var(--sv-ink)", fontSize: 16 }}>
                  <Icon name={i.icon} size={19} style={{ ...rowIcon, width: 24 }} />
                  {i.name} ↗
                </a>
              ) : (
                <Link key={i.name} href={i.href} className="svh-item" style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 10px", color: "var(--sv-ink)", fontSize: 16 }}>
                  <Icon name={i.icon} size={19} style={{ ...rowIcon, width: 24 }} />
                  {i.name}
                </Link>
              )
            )}
          </div>
          <hr className="sv-hairline" style={{ margin: "14px 0" }} />
          <Link
            href="/pages/services.html"
            className="svh-item"
            style={{
              display: "block",
              padding: "12px 10px",
              color: "var(--sv-ink)",
              fontSize: 16,
            }}
          >
            All solutions
          </Link>
          {!folder && <Link href="/pricing" className="svh-item" style={{ display: "block", padding: "12px 10px", color: "var(--sv-ink)", fontSize: 16 }}>Pricing</Link>}
          <hr className="sv-hairline" style={{ margin: "14px 0" }} />
          <Link href="/resources" className="svh-item" style={{ display: "block", padding: "12px 10px", color: "var(--sv-ink)", fontSize: 16 }}>
            All guides
          </Link>
          {groups.map((g) => (
            <div key={g.heading}>
              <div
                className="svh-h"
                style={{ margin: "12px 0 4px" }}
              >
                {g.heading}
              </div>
              {g.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="svh-item"
                  style={{
                    display: "block",
                    padding: "9px 10px",
                    color: "var(--sv-ink-2)",
                    fontSize: 16,
                  }}
                >
                  {l.title}
                </Link>
              ))}
            </div>
          ))}
          <Link
            href="/pages/contact.html"
            className="sv-btn sv-btn-primary sv-btn-block"
            style={{ marginTop: 14 }}
          >
            Talk to us
          </Link>
          <a
            href={signInHref("mobile-menu")}
            target="_blank"
            rel="noopener"
            onClick={() => signInClick("mobile-menu")}
            className="sv-btn sv-btn-secondary sv-btn-block"
            style={{ marginTop: 10 }}
          >
            Sign in
          </a>
        </div>
      )}
    </header>
  );
}
