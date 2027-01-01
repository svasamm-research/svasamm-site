import Link from "next/link";
import { BUSINESS } from "@/lib/site";

// How every page ends (Mithun, 31 Dec 2026, svasamm#154): our lorry drives in with the page's last word painted on its
// side. The big words behind it are decoration. Plain CSS, no script; it stands still for reduced motion.
const TO = "/pages/contact.html";
export type End = { h: string; p?: string; cta?: string; href?: string; second?: { label: string; href: string } };
export default function Ending({ h, p, cta = "Book a walkthrough", href = TO, second }: End) {
  const wa = `https://wa.me/${BUSINESS.phone.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Svasamm, I'd like to see how you can help my business.")}`;
  return (
    <section className="en" data-section="cta">
      <p className="en-big" aria-hidden="true">one entry</p>
      <div className="en-lorry" data-guide-cta="">
        <div className="en-board">
          <h2>{h}</h2>
          {p && <p>{p}</p>}
          <div className="ml-row">
            <Link href={href} className="sv-btn sv-btn-primary sv-btn-lg">{cta}</Link>
            {second ? <Link href={second.href} className="sv-btn sv-btn-secondary sv-btn-lg">{second.label}</Link>
              : <a href={wa} target="_blank" rel="noopener" data-evt="WhatsApp Click" data-evt-loc="page end" className="sv-btn sv-btn-secondary sv-btn-lg">WhatsApp us</a>}
          </div>
        </div>
        <svg className="en-cab" viewBox="0 0 170 250" aria-hidden="true"><g stroke="#0b1b2b" strokeWidth="5" strokeLinejoin="round"><path d="M0 214h14v14H0z" fill="#0b1b2b" /><path d="M10 40h84q12 0 17 11l31 66q18 5 18 24v87H10z" fill="#ff7a59" /><path d="M60 60h30q7 0 10 7l22 48H60z" fill="#dbe8ff" /><path d="M36 60v150M60 135h22" fill="none" /><path d="M140 160h20v20h-20z" fill="#ffc21a" /><path d="M10 212h150v18H10z" fill="#0b1b2b" /></g></svg>
        <div className="en-wheels" aria-hidden="true"><i /><i /><i /></div>
      </div>
      <div className="en-road" aria-hidden="true" />
    </section>
  );
}
