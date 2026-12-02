import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

// The page shell for Privacy, Terms, Pricing, Refund, Shipping and Delete account. Since 2 Dec 2026
// (Mithun) these wear the normal site header and footer like every other page; before that they had
// a bare "Back to site" bar. `children` is the .lg-body prose; `kicker` defaults to "Legal".
export default function LegalPage({ title, updated, kicker = "Legal", children }: { title: string; updated: string; kicker?: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1" style={{ padding: "56px 0 72px" }}>
        <div className="lg-wrap">
          <span className="sv-tag sv-tag-brand" style={{ marginBottom: 18 }}>{kicker}</span>
          <h1 style={{ fontSize: 44, margin: "0 0 10px" }}>{title}</h1>
          <p style={{ fontFamily: "var(--sv-mono)", fontSize: 14, color: "var(--sv-ink-3)", margin: "0 0 8px" }}>Last updated {updated}</p>
          <div className="lg-body">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
