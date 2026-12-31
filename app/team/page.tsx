import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Spot from "@/components/Spot";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { BUSINESS } from "@/lib/site";
import { TEAM, WORK, DAY } from "@/lib/team";
import { ONE } from "@/lib/site";
import { JOBS } from "@/lib/jobs";

// The people behind Svasamm (15 Oct 2026): how we work, then a card per person that turns
// over on hover or focus to show a few words about them, and a last "You?" card to /jobs.
// The turn is CSS only (.tm-* in globals.css); with reduced motion it fades instead.
const initials = (n: string) => n.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("");

export const metadata: Metadata = {
  title: { absolute: "Our Team — the People Behind Svasamm | Svasamm" },
  description: "The people who build, test and sell Svasamm's software for rice mills, CA firms, hospitals and payroll — and how we work, in our office in Hooghly, West Bengal.",
  alternates: { canonical: "/team" },
  robots: { index: true, follow: true },
};

export default function Team() {
  const ld = {
    "@context": "https://schema.org", "@type": "Organization", name: BUSINESS.legalName, url: "https://svasamm.com",
    founder: TEAM.filter((t) => t.role === "Co-Founder").map((t) => ({ "@type": "Person", name: t.name })),
    employee: TEAM.map((t) => ({ "@type": "Person", name: t.name, jobTitle: t.role })),
  };
  return (
    <>
      <JsonLd data={[ld]} />
      <SiteHeader active="about" />
      <main id="main" className="flex-1">
        <section className="pp-hero-wash" style={{ borderBottom: "1px solid var(--sv-line)" }}>
          <div className="sv-wrap sv-top" style={{ padding: "64px 24px 48px" }}>
            <div>
                        <h1 style={{ margin: "0 0 14px" }}>The people behind Svasamm</h1>
            <p className="sv-muted" style={{ fontSize: 19.5, lineHeight: 1.6, margin: 0, maxWidth: "56ch" }}>{WORK.intro}</p>
            </div>
            <Spot id="people" />
          </div>
        </section>

        {/* Facts strip — each figure is true today and read from the data, not typed */}
        <section style={{ borderBottom: "1px solid var(--sv-line)", background: "var(--sv-surface)" }}>
          <div className="sv-wrap tm-facts" style={{ maxWidth: 1200 }}>
            {[
              ["April 2024", "founded"],
              [String(TEAM.length), "people"],
              [String(Object.keys(ONE).length), "products on Svasamm One"],
              ["1", "office, Hooghly"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="tm-fact-n">{n}</div>
                <div className="tm-fact-l">{l}</div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: "56px 0 24px" }}>
          <div className="sv-wrap" style={{ maxWidth: 1200 }}>
            <h2 style={{ margin: "0 0 26px" }}>How we work</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18, marginTop: 10 }} className="tint">
              {WORK.points.map((p) => (
                <div key={p.title} className="sv-card" style={{ padding: 22 }}>
                  <h2 style={{ fontSize: 24, margin: "0 0 8px" }}>{p.title}</h2>
                  <p className="sv-muted" style={{ fontSize: 17.5, lineHeight: 1.5, margin: 0 }}>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "40px 0 16px" }}>
          <div className="sv-wrap" style={{ maxWidth: 1200 }}>
            <h2 style={{ margin: "0 0 26px" }}>A day at Svasamm</h2>
            <ol className="tm-day">
              {DAY.map((d) => (
                <li key={d.when}>
                  <span className="tm-day-when">{d.when}</span>
                  <h3 style={{ fontSize: 24, margin: "2px 0 6px" }}>{d.what}</h3>
                  <p className="sv-muted" style={{ fontSize: 16.5, lineHeight: 1.6, margin: 0 }}>{d.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section style={{ padding: "40px 0 88px" }}>
          <div className="sv-wrap" style={{ maxWidth: 1200 }}>
            <h2 style={{ margin: "0 0 26px" }}>The team</h2>
            <div className="tm-grid">
              {TEAM.map((t) => (
                <div key={t.name} className="tm-card" tabIndex={0} aria-label={`${t.name}, ${t.role}. ${t.words}`}>
                  <div className="tm-inner">
                    <div className="tm-face sv-card">
                      {t.photo ? (
                        <img src={t.photo} alt="" width={150} height={150} loading="lazy" className="tm-photo" />
                      ) : (
                        <span aria-hidden="true" className="tm-photo tm-initials">{initials(t.name)}</span>
                      )}
                      <h2 style={{ fontSize: 20.5, margin: "0 0 4px" }}>{t.name}</h2>
                      <div className="tm-role">{t.role}</div>
                    </div>
                    <div className="tm-face tm-back sv-card" aria-hidden="true">
                      <p style={{ fontSize: 17.5, lineHeight: 1.6, margin: "0 0 14px" }}>“{t.words}”</p>
                      <div style={{ fontWeight: 600 }}>{t.name}</div>
                      <div className="tm-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
              <Link href="/jobs" className="tm-card tm-you" data-evt="Team You Click">
                <div className="tm-face sv-card" style={{ position: "relative" }}>
                  <span aria-hidden="true" className="tm-photo tm-initials tm-dashed">You?</span>
                  <div style={{ flex: 1 }}>
                    <h2 style={{ fontSize: 21, margin: "0 0 4px" }}>Your name could be here</h2>
                    <div className="tm-role">{JOBS.length} open {JOBS.length === 1 ? "role" : "roles"} · {[...new Set(JOBS.map((j) => j.department))].join(" · ")}</div>
                  </div>
                  <span className="sv-btn sv-btn-primary">
                    See the openings <Icon name="ph-arrow-right" size={15} />
                  </span>
                </div>
              </Link>
            </div>
            {/* The About page had no link from any page's body, only the footer (seo_pages.py, 10 Nov 2026). */}
            <p style={{ marginTop: 28, fontSize: 17.5, color: "var(--sv-ink-2)" }}>
              How Svasamm began, and what it builds: <Link href="/pages/about.html" style={{ color: "var(--sv-brand)", fontWeight: 600 }}>About Svasamm</Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
