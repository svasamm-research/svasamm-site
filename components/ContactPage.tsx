import Link from "next/link";
import { Icon } from "./Icon";
import ContactForm from "./ContactForm";
import { BUSINESS } from "@/lib/site";

// Contact page body — ports Contact.dc.html onto the --sv-* design system. Left column is
// static contact info (sv-card detail rows with sv-chip icons); the form on the right is the
// client island (owns its own sv-card wrapper).
export default function ContactPage() {
  return (
    <section
      style={{
        borderBottom: "1px solid var(--sv-line)",
        background:
          "radial-gradient(56% 74% at 8% 0%, var(--sv-brand-50), transparent 60%), linear-gradient(180deg, #fbfcfe 0%, var(--sv-bg) 76%)",
      }}
    >
      <div className="sv-wrap" style={{ padding: "22px 24px 0" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            fontSize: 13.5,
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
          gridTemplateColumns: "1fr 1fr",
          columnGap: 56,
          alignItems: "start",
        }}
      >
        <div>
          <span className="sv-tag sv-tag-brand" style={{ marginBottom: 20 }}>
            Get started
          </span>
          <h1 style={{ margin: "0 0 18px", fontSize: "clamp(30px, 7.5vw, 46px)", maxWidth: "17ch" }}>
            Tell us what you run. We&apos;ll show you the fit.
          </h1>
          <p
            className="sv-muted"
            style={{
              fontSize: 17.5,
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
        <div className="ct-details">
          <p
            className="sv-muted"
            style={{ fontSize: 15, lineHeight: 1.6, margin: "0 0 30px", maxWidth: "48ch" }}
          >
            Outside India? Yes, we serve businesses in other countries too.
            Your currency, tax and payroll rules are set up during
            onboarding. See{" "}
            <Link href="/erp-software" style={{ color: "var(--sv-brand)" }}>
              software for any country
            </Link>
            , or the UAE, Saudi Arabia, Singapore and UK pages:{" "}
            <Link href="/ae" style={{ color: "var(--sv-brand)" }}>AE</Link>,{" "}
            <Link href="/sa" style={{ color: "var(--sv-brand)" }}>SA</Link>,{" "}
            <Link href="/sg" style={{ color: "var(--sv-brand)" }}>SG</Link>,{" "}
            <Link href="/uk" style={{ color: "var(--sv-brand)" }}>UK</Link>.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <a
              href="mailto:query@svasamm.com"
              className="sv-card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 18px",
                color: "var(--sv-ink)",
              }}
            >
              <span className="sv-chip sv-chip-sm">
                <Icon name="ph-envelope-simple" size={18} />
              </span>
              <span>
                <span
                  style={{
                    display: "block",
                    fontSize: 12.5,
                    color: "var(--sv-ink-3)",
                  }}
                >
                  Email
                </span>
                <span style={{ fontWeight: 500 }}>query@svasamm.com</span>
              </span>
            </a>
            <a
              href="tel:+919007793575"
              className="sv-card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 18px",
                color: "var(--sv-ink)",
              }}
            >
              <span className="sv-chip sv-chip-sm">
                <Icon name="ph-phone" size={18} />
              </span>
              <span>
                <span
                  style={{
                    display: "block",
                    fontSize: 12.5,
                    color: "var(--sv-ink-3)",
                  }}
                >
                  Phone
                </span>
                <span style={{ fontWeight: 500 }}>+91 90077 93575</span>
              </span>
            </a>
            <div
              className="sv-card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 18px",
                color: "var(--sv-ink)",
              }}
            >
              <span className="sv-chip sv-chip-sm">
                <Icon name="ph-map-pin" size={18} />
              </span>
              <span>
                <span
                  style={{
                    display: "block",
                    fontSize: 12.5,
                    color: "var(--sv-ink-3)",
                  }}
                >
                  Registered office
                </span>
                <span style={{ fontWeight: 500 }}>{BUSINESS.registeredAddress}</span>
              </span>
            </div>
            {/* The registered identity a payment provider and a client's accounts team look
                for: legal name, GSTIN and CIN, matching the GST certificate. */}
            <div
              className="sv-card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 18px",
                color: "var(--sv-ink)",
              }}
            >
              <span className="sv-chip sv-chip-sm">
                <Icon name="ph-buildings" size={18} />
              </span>
              <span>
                <span
                  style={{
                    display: "block",
                    fontSize: 12.5,
                    color: "var(--sv-ink-3)",
                  }}
                >
                  Company
                </span>
                <span style={{ fontWeight: 500, display: "block" }}>{BUSINESS.legalName}</span>
                <span style={{ fontFamily: "var(--sv-mono)", fontSize: 13, color: "var(--sv-ink-2)", display: "block" }}>
                  GSTIN {BUSINESS.gstin} · CIN {BUSINESS.cin}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
