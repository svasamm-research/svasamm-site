"use client";

import Link from "next/link";
import { FOOTER_INDUSTRIES, FOOTER_PRODUCTS, NAV_COUNTRIES } from "@/lib/site";
import { useFolder } from "@/lib/country";
import { ABROAD_INDUSTRY, toFolder } from "@/lib/country-nav";

// The footer's link columns (Mithun, 1 Jan 2027: "too many page links and it makes it very lengthy"). ⛔ At most six links in a
// column; a test counts. The whole list is on the All solutions page (components/AllPages.tsx), so no page is left without a link.
// Inside a country (lib/country-nav.ts) they stay in that country; the other countries stay one click away.
type L = { name: string; href: string };
const ALL: L = { name: "All industries", href: "/pages/services.html#industries" };
export default function FooterCols() {
  const f = useFolder();
  const company: L[] = [
    { name: "About", href: "/pages/about.html" }, { name: "Our team", href: "/team" }, { name: "Jobs", href: "/jobs" },
    { name: "Contact", href: "/pages/contact.html" }, { name: "All solutions", href: "/pages/services.html" }, { name: "Guides", href: "/resources" },
  ];
  const cols: { h: string; links: L[] }[] = [
    f ? { h: `For ${f.name}`, links: [...f.sell, ...f.guides].slice(0, 6) } : { h: "Products", links: FOOTER_PRODUCTS },
    { h: "Industries", links: [...(f ? ABROAD_INDUSTRY.slice(0, 5).map((i) => ({ name: i.name, href: toFolder(i.href, f) })) : FOOTER_INDUSTRIES), ALL] },
    { h: "Countries", links: NAV_COUNTRIES },
    { h: "Company", links: company },
  ];
  return cols.map((col) => (
    <div key={col.h}>
      <div className="ft-h">{col.h}</div>
      <div className="flex flex-col" style={{ gap: 12 }}>
        {col.links.map((l) => <Link key={l.name} href={l.href} className="svf-link">{l.name}</Link>)}
      </div>
    </div>
  ));
}
