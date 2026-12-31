import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

// The page shell for Privacy, Terms, Pricing, Refund, Shipping and Delete account. Since 2 Dec 2026
// (Mithun) these wear the normal site header and footer like every other page; before that they had
// a bare "Back to site" bar. `children` is the .lg-body prose.
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="pp-hero-wash">
          <div className="sv-wrap" style={{ paddingBlock: "52px 44px" }}>
            <h1 style={{ fontSize: "clamp(36px, 4.4vw, 60px)", margin: "0 0 12px" }}>{title}</h1>
            <p style={{ fontSize: 17.5, margin: 0 }}>Last updated {updated}</p>
          </div>
        </section>
        <div className="lg-wrap" style={{ paddingBlock: "28px 72px" }}>
          <div className="lg-body">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
