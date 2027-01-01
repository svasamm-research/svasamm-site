"use client";

import Link from "next/link";
import { INDUSTRIES, NAV_BUSINESS, NAV_COUNTRIES, NAV_ONE_IDS, PRODUCTS } from "@/lib/site";
import { useFolder } from "@/lib/country";
import { ABROAD_INDUSTRY, AUTOMATION_NAV, toFolder } from "@/lib/country-nav";

// The footer's link columns. Inside a country (lib/country-nav.ts) they stay in that country; the other countries stay one click away.
type L = { name: string; href: string; external?: boolean };
export default function FooterCols() {
  const f = useFolder();
  const company = (guides: string): L[] => [
    { name: "About", href: "/pages/about.html" }, { name: "Our team", href: "/team" }, { name: "Jobs", href: "/jobs" },
    { name: "Contact", href: "/pages/contact.html" }, { name: "All solutions", href: "/pages/services.html" }, { name: "Guides", href: guides },
    ...(f ? [] : [{ name: "Pricing", href: "/pricing" }]),
  ];
  const cols: { h: string; links: L[] }[] = f ? [
    { h: "Industries", links: ABROAD_INDUSTRY.map((i) => ({ name: i.name, href: toFolder(i.href, f) })) },
    { h: `For ${f.name}`, links: [...f.sell, ...f.guides] },
    { h: "Business software", links: [...NAV_BUSINESS.filter((l) => toFolder(l.href, f) === l.href), ...AUTOMATION_NAV.slice(1)] },
    { h: "Countries", links: NAV_COUNTRIES },
    { h: "Company", links: company("/resources") },
  ] : [
    { h: "Industries", links: INDUSTRIES.map((i) => ({ name: i.name, href: i.href, external: i.external })) },
    { h: "Svasamm One", links: NAV_ONE_IDS.map((id) => PRODUCTS.find((p) => p.id === id)!) },
    { h: "Business software", links: [...NAV_BUSINESS, ...AUTOMATION_NAV.slice(1), { name: "Private rice mills abroad", href: "/rice-mill-software" }] },
    { h: "Countries", links: NAV_COUNTRIES },
    { h: "Company", links: company("/resources") },
  ];
  return cols.map((col) => (
    <div key={col.h}>
      <div className="ft-h">{col.h}</div>
      <div className="flex flex-col" style={{ gap: 12 }}>
        {col.links.map((l) => l.external
          ? <a key={l.name} href={l.href} target="_blank" rel="noopener" className="svf-link">{l.name}</a>
          : <Link key={l.name} href={l.href} className="svf-link">{l.name}</Link>)}
      </div>
    </div>
  ));
}
