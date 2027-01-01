import Link from "next/link";
import { INDUSTRIES, NAV_BUSINESS } from "@/lib/site";
import { AUTOMATION_NAV } from "@/lib/country-nav";
import { MILLS } from "@/lib/mills";

// Every industry and software page in one place (Mithun, 1 Jan 2027): the footer carries six links a column, this page carries them all.
// ⛔ A page taken out of the footer must be here: a test reads the sitemap and fails on a page nobody links to.
type L = { name: string; href: string };
const COLS: { h: string; links: L[] }[] = [
  { h: "Industries", links: INDUSTRIES.filter((i) => !i.external && i.product !== "millingo" && !i.href.includes("digital-")).map((i) => ({ name: i.to, href: i.href })) },
  { h: "Mills", links: [{ name: "Private rice mills abroad", href: "/rice-mill-software" }, ...MILLS.map((m) => ({ name: m.name, href: m.href }))] },
  { h: "Business software", links: NAV_BUSINESS.filter((l) => !["/food-manufacturing-software", "/plant-automation"].includes(l.href)) },
  { h: "Plant automation", links: AUTOMATION_NAV },
];
export default function AllPages() {
  return (
    <section id="industries" className="sv-wrap al" data-section="all-pages">
      <h2>Every industry and every page</h2>
      <div>
        {COLS.map((c) => (
          <div key={c.h}>
            <h3>{c.h}</h3>
            <ul>{c.links.map((l) => <li key={l.href + l.name}><Link href={l.href}>{l.name}</Link></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
