import Ending from "@/components/Ending";
import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import Factory from "@/components/Factory";
import HeroStage from "@/components/HeroStage";
import { Icon } from "@/components/Icon";
import { HOME_PRODUCTS, WHYS, HOME_JSONLD } from "@/lib/home";
import { toRoute } from "@/lib/routes";
import { HOME_FIRST, HOME_MODULES } from "@/lib/home-modules";
import Lands from "@/components/Lands";
import OnePaper from "@/components/OnePaper";
import MoreStories from "@/components/MoreStories";
import { TRADES } from "@/lib/home-stories";
import { INDUSTRIES } from "@/lib/site";
import { MILLS } from "@/lib/mills";
import { MILLINGO_NEXT, NEXT_LINE } from "@/lib/millingo-next";
import { CMR_COVER, CMR_HOW } from "@/lib/cmr-states";

const CONTACT = toRoute("Contact.dc.html");
const MILLINGO = toRoute("Millingo.dc.html");
const TOUR = "/pages/millingo-paddy-in-rice-out.html";
// The other products: one small row (Mithun, 26 Dec 2026). ERP, CRM, DMS and Service Desk are back in it, because the
// new home page had dropped its links to them and Google follows the home page first (svasamm#159).
const ALSO = [["erp", "Purchase, stock and accounts"], ["hrms", "Attendance and payroll"], ["crm", "Leads and calls"], ["dms", "Distributors"], ["service-desk", "For machine makers"], ["t4suite", "CA firms"], ["lucoze", "Clinics and hospitals"]].map(
  ([id, what]) => ({ p: HOME_PRODUCTS.find((h) => h.id === id)!, what }),
);

// Counted as "Product Click" { location: product id } by components/Tracker.tsx; an external product opens in a new tab.
function ProductLink({ p, className, style, children }: { p: (typeof HOME_PRODUCTS)[number]; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  const evt = { "data-evt": "Product Click", "data-evt-loc": p.id };
  return p.external ? (
    <a href={p.href} target="_blank" rel="noopener" className={className} style={style} {...evt}>{children}</a>
  ) : (
    <Link href={p.href} className={className} style={style} {...evt}>{children}</Link>
  );
}

// What an owner asks each evening, and what answers it. Each is a screen in the product today.
const ASKS = [
  ["Output", "Did today's batch give what it should?", "What came out of every batch, beside what you expected."],
  ["Dues", "Who owes me, and since when?", "Customers' dues by age, and what you owe your vendors."],
  ["Stock", "What is lying in my store?", "Raw material, finished goods and spares, in quantity and in rupees."],
  ["Cost", "What did it cost me to make?", "Material, power, labour and packing, against the price it sold at."],
];

const TITLE = "Svasamm One: One System for the Whole Factory";

export const metadata: Metadata = {
  // Manufacturers in general (Mithun, 31 Dec 2026: "One system for factories"; he had asked for a wider page than mills).
  // The mill searches belong to Millingo and the mill pages, the ERP searches to /manufacturing-erp-software.
  title: { absolute: TITLE },
  description:
    "Business software for manufacturers. Purchase, stores, quality, production, sales, accounts and people in one system, so one entry reaches every department.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Svasamm",
    title: TITLE,
    description: "One entry. Every department knows. Business software for manufacturers, built in India.",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Svasamm One: one system for the whole factory" }],
  },
};

// Home (31 Dec 2026, svasamm#153): the factory at work, what crosses departments, Millingo, the other trades.
export default function Home() {
  return (
    <>
      <JsonLd data={HOME_JSONLD} />
      <SiteHeader active="home" />
      <main id="main" className="flex-1 ml">
        <section className="pp-hero-wash" data-section="hero">
          <div className="hm-top">
            <h1>One entry. <span>Every department knows.</span></h1>
            <p>
              Svasamm One is one system for the whole factory. It connects purchase, stores, quality, production, sales,
              accounts and people, so nobody types the same thing twice.
            </p>
            <div className="ml-row">
              <Link href={CONTACT} className="sv-btn sv-btn-primary sv-btn-lg">Book a walkthrough</Link>
              <a href="#stories" className="sv-btn sv-btn-secondary sv-btn-lg">See how it connects</a>
            </div>
          </div>
          <Factory />
        </section>

        <section id="stories" className="hm-big" aria-label="One lorry, followed through every department">
          <OnePaper title={<>One thing happens.<br />The rest follows.</>} />
        </section>

        <section id="next" data-section="bad days" className="ml-sec hm-big" style={{ paddingBlock: 96 }}>
          <div className="sv-wrap">
            <h2 style={{ marginBottom: 38 }}>It works for the bad days too.</h2>
            <MoreStories />
          </div>
        </section>

        <section id="products" className="hm-mill hm-big">
          <HeroStage modules={HOME_MODULES} first={HOME_FIRST}>
            <h2 style={{ marginBottom: 18 }}>Run a mill? Start with Millingo.</h2>
            <p>Our own brand for agro processing. Yield, bags, stacks and government rice are already inside, joined to the same stores, sales and accounts.</p>
            <div className="ml-row">
              <Link href={MILLINGO} className="sv-btn sv-btn-primary sv-btn-lg">Open Millingo</Link>
              <Link href={TOUR} className="sv-btn sv-btn-secondary sv-btn-lg" data-evt="Tour Click" data-evt-loc="home">Take the tour</Link>
            </div>
          </HeroStage>
          <div className="sv-wrap">
            <div className="hm-mills">
              {MILLS.map((m) => (
                <Link key={m.id} href={m.href} data-evt="Mill Click" data-evt-loc={m.id}><Icon name={m.icon} size={21} />{m.name}</Link>
              ))}
            </div>
            <p className="hm-cmr" id="cmr-states">{CMR_COVER} {CMR_HOW}</p>
            <p className="hm-cmr">
              Read the guide for your state: <Link href="/pages/rice-mill-software-west-bengal.html">West Bengal</Link>, <Link href="/pages/rice-mill-software-uttar-pradesh.html">Uttar Pradesh</Link>, <Link href="/pages/rice-mill-software-odisha.html">Odisha</Link>, <Link href="/pages/rice-mill-software-bihar.html">Bihar</Link> and <Link href="/pages/punjab-custom-milling-policy-2026-27.html">Punjab</Link>.
            </p>
          </div>
        </section>

        <section className="ml-sec ml-alt hm-big" style={{ paddingBlock: 96 }}>
          <div className="sv-wrap">
            <h2>Made for people who make things.</h2>
            <div className="hm-tr">
              {TRADES.map((t) => (
                <Link key={t.name} href={t.href} style={{ "--c": t.c } as React.CSSProperties} data-evt="Industry Click" data-evt-loc={t.name}>
                  <h3>{t.name}</h3>
                  <p>{t.body}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
                  <img src={`/art/plant-${t.art}.svg`} alt="" width={712} height={650} loading="lazy" />
                </Link>
              ))}
            </div>
            <div className="hm-more">
              {INDUSTRIES.filter((x) => x.nav !== false && !TRADES.some((t) => t.href === x.href)).map((x) => (
                <Link key={x.href} href={x.href} data-evt="Industry Click" data-evt-loc={x.name}><Icon name={x.icon} size={21} />{x.name}</Link>
              ))}
              <Link href="/pages/erp-for-manufacturing.html" data-evt="Industry Click" data-evt-loc="India factories"><Icon name="ph-factory" size={21} />Factories in India</Link>
            </div>
          </div>
        </section>

        <section className="ml-sec hm-big" style={{ paddingBlock: 96 }}>
          <div className="sv-wrap">
            <h2 style={{ marginBottom: 34 }}>What the owner knows every evening</h2>
            <div className="ml-g">
              {ASKS.map(([k, q, a]) => (
                <div key={k} className="ml-box">
                  <span className="ml-big">{k}</span>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ml-sec hm-big" style={{ paddingBlock: "0 96px" }}>
          <div className="sv-wrap"><Lands /></div>
        </section>

        <section className="ml-sec ml-alt" id="connected">
          <div className="sv-wrap">
            <h2>On your phone, on WhatsApp, on the GST portal and in Tally</h2>
            <p className="ml-lead">{NEXT_LINE}</p>
            <div className="ml-g">
              {MILLINGO_NEXT.map((x) => (
                <div key={x.id} className="ml-box">
                  <span className="ml-ic" style={{ "--w": "#fff" } as React.CSSProperties}><Icon name={x.icon} size={24} /></span>
                  <h3>{x.name}</h3>
                  <p>{x.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="ml-sec">
          <div className="sv-wrap">
            <h2 style={{ marginBottom: 30 }}>Built for your industry, hosted in India</h2>
            <div className="ml-g">
              {WHYS.map((w) => (
                <Link key={w.title} href={w.href} className="sv-card sv-card-i" style={{ padding: 24, color: "var(--sv-ink)" }}>
                  <span className="sv-chip" style={{ marginBottom: 16 }}><Icon name={w.icon} size={22} /></span>
                  <h3 style={{ margin: "0 0 8px", fontSize: 20 }}>{w.title}</h3>
                  <p style={{ fontSize: 15.5, lineHeight: 1.5, margin: 0, color: "var(--sv-text)" }}>{w.body}</p>
                </Link>
              ))}
            </div>
            <p style={{ margin: "26px 0 0", fontSize: 17 }}>
              <Link href="/pages/customized-software-for-your-industry.html" style={{ fontWeight: 600, textDecoration: "underline" }}>Customized for your industry, not customizable: what that means</Link>. <Link href="/pages/services.html" style={{ fontWeight: 600, textDecoration: "underline" }}>See all our solutions</Link>
            </p>
            <div className="ml-g" style={{ "--n": 3, marginTop: 44 } as React.CSSProperties}>
              {ALSO.map(({ p, what }) => (
                <ProductLink key={p.id} p={p} className="sv-card sv-card-i" style={{ padding: "14px 18px", fontSize: 16, color: "var(--sv-ink)" }}>
                  <strong>{p.name}</strong> <span style={{ color: "var(--sv-ink-3)" }}>· {what}</span>
                </ProductLink>
              ))}
            </div>
          </div>
        </section>

        <Ending h="Show us one day at your factory" p="We will show it on the screen, with the people who build it, and say plainly where it does not fit." />
      </main>
      <SiteFooter end="none" />
    </>
  );
}
