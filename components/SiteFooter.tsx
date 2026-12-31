import Link from "next/link";
import Image from "next/image";
import Ending from "./Ending";
import { PRODUCTS, ONE, INDUSTRIES, BUSINESS, NAV_ONE_IDS, NAV_BUSINESS, NAV_COUNTRIES } from "@/lib/site";

// Built for clients, not Svasamm One products: still one click from every page.
const ALSO = PRODUCTS.filter((p) => !ONE[p.id]);

export default function SiteFooter({ end = "lorry" }: { end?: "lorry" | "road" | "none" }) {
  return (
    <>
    {end === "lorry" && <Ending h="Show us one day at your factory" p="We will show it on the screen, with the people who build it, and say plainly where it does not fit." />}
    {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
    {end === "road" && <div className="sv-road"><img src="/art/factory.svg" alt="" width={1440} height={410} loading="lazy" /></div>}
    <footer style={{ background: "#0b1b2b", color: "#fff", padding: "64px 0 32px" }}>
      <div className="sv-wrap">
        <div className="grid grid-cols-2 mob:[grid-template-columns:1.5fr_repeat(5,1fr)]" style={{ gap: 36 }}>
          <div>
            <div className="flex items-center" style={{ gap: 10, marginBottom: 18 }}>
              <Image src="/assets/logo-svasamm.svg" alt="Svasamm" width={32} height={32} style={{ borderRadius: 7 }} />
              <span style={{ fontFamily: "var(--sv-display)", fontWeight: 800, fontSize: 24, letterSpacing: "-.03em", color: "#fff" }}>Svasamm</span>
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "rgba(255,255,255,.82)", margin: "0 0 18px", maxWidth: "32ch" }}>
              {BUSINESS.legalName} makes Svasamm One, one system for the whole factory, and Millingo for agro processing mills.
            </p>
            <p style={{ fontFamily: "var(--sv-mono)", fontSize: 12.5, color: "rgba(255,255,255,.66)", margin: 0, lineHeight: 1.6 }}>
              {BUSINESS.addressShort[0]}
              <br />
              {BUSINESS.addressShort[1]}
            </p>
            <div className="flex flex-col" style={{ gap: 6, marginTop: 14, fontSize: 14 }}>
              <a href={`mailto:${BUSINESS.email}`} className="svf-link">{BUSINESS.email}</a>
              <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`} className="svf-link">{BUSINESS.phone}</a>
            </div>
          </div>

          {[
            { h: "Industries", links: INDUSTRIES.map((i) => ({ name: i.name, href: i.href, external: i.external })) },
            { h: "Svasamm One", links: NAV_ONE_IDS.map((id) => PRODUCTS.find((p) => p.id === id)!) },
            { h: "Business software", links: NAV_BUSINESS },
            { h: "Countries", links: NAV_COUNTRIES },
            {
              h: "Company",
              links: [
                { name: "About", href: "/pages/about.html" },
                { name: "Our team", href: "/team" },
                { name: "Jobs", href: "/jobs" },
                { name: "Contact", href: "/pages/contact.html" },
                { name: "All solutions", href: "/pages/services.html" },
                { name: "Guides", href: "/resources" },
                { name: "Pricing", href: "/pricing" },
              ],
            },
          ].map((col) => (
            <div key={col.h}>
              <div className="ft-h">{col.h}</div>
              <div className="flex flex-col" style={{ gap: 12 }}>
                {col.links.map((l: { name: string; href: string; external?: boolean }) =>
                  l.external ? (
                    <a key={l.name} href={l.href} target="_blank" rel="noopener" className="svf-link">{l.name}</a>
                  ) : (
                    <Link key={l.name} href={l.href} className="svf-link">{l.name}</Link>
                  )
                )}
              </div>
            </div>
          ))}
        </div>

        <p style={{ fontSize: 13, color: "rgba(255,255,255,.66)", margin: "34px 0 0", display: "flex", flexWrap: "wrap", gap: "6px 18px" }}>
          <span>Also:</span>
          {ALSO.map((p) => (
            <Link key={p.id} href={p.href} className="svf-link">{p.name}</Link>
          ))}
        </p>
        <div style={{ height: 1, background: "rgba(255,255,255,.14)", margin: "20px 0 22px" }} />
        <div
          className="flex justify-between items-center flex-wrap"
          style={{ gap: 14, fontSize: 13, color: "rgba(255,255,255,.66)" }}
        >
          <span className="flex flex-wrap" style={{ gap: "6px 22px" }}>
            <span>© 2026 {BUSINESS.legalName}</span>
            <span style={{ fontFamily: "var(--sv-mono)", fontSize: 12 }}>GSTIN {BUSINESS.gstin}</span>
            <span style={{ fontFamily: "var(--sv-mono)", fontSize: 12 }}>CIN {BUSINESS.cin}</span>
          </span>
          <div className="flex items-center flex-wrap" style={{ gap: 22 }}>
            <Link href="/pricing" className="svf-link" style={{ fontSize: 13 }}>Pricing</Link>
            <Link href="/refund-policy" className="svf-link" style={{ fontSize: 13 }}>Refund and cancellation</Link>
            <Link href="/shipping-policy" className="svf-link" style={{ fontSize: 13 }}>Shipping and delivery</Link>
            <Link href="/privacy" className="svf-link" style={{ fontSize: 13 }}>Privacy Policy</Link>
            <Link href="/terms" className="svf-link" style={{ fontSize: 13 }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
