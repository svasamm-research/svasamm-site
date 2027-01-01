import Link from "next/link";
import { AUTOMATION_NAV } from "@/lib/country-nav";
import { Icon } from "./Icon";

// The short plant automation block on the factory pages (Mithun, 31 Dec 2026, svasamm#166): steel, food, rice mills, manufacturing.
export const HAS_AUTOMATION = new Set(["steel-industry-erp-software", "food-manufacturing-software", "manufacturing-erp-software", "rice-mill-software", "millingo", "erp-software", "erp", "automotive-erp-software", "chemical-erp-software", "textile-erp-software", "plastics-packaging-erp-software"]);
export default function AutomationBlock() {
  return (
    <section className="au" data-section="automation">
      <div className="sv-wrap au-in">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
        <img src="/art/plant-plant-automation.svg" alt="Drawing of a truck at a gate under a camera, a meter panel, a machine with its signal lamp and a control screen" width={712} height={650} loading="lazy" />
        <div>
          <h2>Let the plant do the typing</h2>
          <p>The gate, the weighbridge, the meters and the machines can send their own figures, to Svasamm One or to the SAP you already run. It is a project of its own, built for your plant, starting with one gate or one line.</p>
          <ul>{AUTOMATION_NAV.map((l) => <li key={l.href}><Link href={l.href}>{l.name} <Icon name="ph-arrow-right" size={16} /></Link></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
