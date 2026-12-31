import Link from "next/link";
import { Icon } from "./Icon";
import Lands from "./Lands";
import ContactForm from "./ContactForm";
import { BUSINESS } from "@/lib/site";

// Contact page body — ports Contact.dc.html onto the --sv-* design system. Left column is
// static contact info (sv-card detail rows with sv-chip icons); the form on the right is the
// client island (owns its own sv-card wrapper).
export default function ContactPage() {
  return (
    <>
    <section className="pp-hero-wash">
      <div className="sv-wrap" style={{ padding: "22px 24px 0" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            fontSize: 15.5,
            color: "var(--sv-ink-3)",
          }}
        >
          <Link href="/" style={{ color: "var(--sv-ink-2)" }}>
            Home
          </Link>
          <Icon name="ph-caret-right" size={14} />
          <span style={{ color: "var(--sv-ink)" }}>Contact</span>
        </div>
      </div>
      <div
        className="sv-wrap pp-two ct-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.12fr)",
          columnGap: 56,
          alignItems: "start",
        }}
      >
        <div>
          <h1 style={{ margin: "0 0 18px", fontSize: "clamp(32px, 4.4vw, 60px)", maxWidth: "15ch" }}>
            Tell us what you run. We&apos;ll show you the fit.
          </h1>
          <p
            className="sv-muted"
            style={{
              fontSize: 19,
              lineHeight: 1.62,
              margin: 0,
              maxWidth: "48ch",
            }}
          >
            A short walkthrough with the people who build the software — not a
            sales script. We&apos;ll map your workflow to a product and be
            honest about where it fits.
          </p>
        </div>
        <div className="ct-form"><ContactForm /></div>
        <ol className="ct-next">
          <li><b>You tell us what you run</b> A few lines are enough.</li>
          <li><b>We call within one business day</b> and ask how your work moves today.</li>
          <li><b>We show it on your own figures</b> and say plainly what does not fit.</li>
        </ol>
      </div>
    </section>
    <section className="ct-below">
      <div className="sv-wrap">
        <div className="ct-tiles">
          <a href="tel:+919007793575" style={{ "--c": "#ffd96b" } as React.CSSProperties}><Icon name="ph-phone" size={34} /><span>Phone</span><b>+91 90077 93575</b></a>
          <a href="mailto:query@svasamm.com" style={{ "--c": "#b9ecd6" } as React.CSSProperties}><Icon name="ph-envelope-simple" size={34} /><span>Email</span><b>query@svasamm.com</b></a>
          <div style={{ "--c": "#c4d8ff" } as React.CSSProperties}><Icon name="ph-map-pin" size={34} /><span>Registered office</span><b className="ct-long">{BUSINESS.registeredAddress}</b></div>
          {/* The registered identity a payment provider and a client's accounts team look for: legal name, GSTIN
              and CIN, matching the GST certificate. */}
          <div style={{ "--c": "#ffb7a5" } as React.CSSProperties}><Icon name="ph-buildings" size={34} /><span>Company</span><b className="ct-long">{BUSINESS.legalName}</b><small>GSTIN {BUSINESS.gstin} · CIN {BUSINESS.cin}</small></div>
        </div>
        <Lands />
      </div>
    </section>
    </>
  );
}
