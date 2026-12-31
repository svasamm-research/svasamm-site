"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    plausible?: (
      event: string,
      opts?: { props?: Record<string, string> },
    ) => void;
  }
}

import { useEffect, useRef, useState } from "react";
import PhoneField, { validPhone, fullNumber, ALL } from "./PhoneField";
import { guessCountry } from "@/lib/timezone-country";
import { chosenCountry } from "@/lib/country";
import { Icon } from "./IconClient";
import { BUSINESS } from "@/lib/site";
import { track, leadOrigin, lastSolution } from "@/lib/track";

const PRODUCT_OPTIONS = [
  "Not sure yet — help me choose",
  "Millingo — Rice Mill ERP",
  "Lucoze — Healthcare HIMS",
  "DMS — Distributor Management",
  "ERP System",
  "Svasamm People — HR & Payroll",
  "CRM Platform",
  "After-sales service",
  "Plant automation",
  "Svasamm Digital for Healthcare",
  "Svasamm Digital for Schools",
];

// Product-page CTAs pass ?solution=<product-id>; this maps it to the matching option so the
// dropdown pre-selects. Home/Solutions CTAs omit the param → stays "Not sure yet".
const SOLUTION_BY_ID: Record<string, string> = {
  millingo: "Millingo — Rice Mill ERP",
  lucoze: "Lucoze — Healthcare HIMS",
  dms: "DMS — Distributor Management",
  erp: "ERP System",
  hrms: "Svasamm People — HR & Payroll",
  crm: "CRM Platform",
  "service-desk": "After-sales service",
  automation: "Plant automation",
  "digital-healthcare": "Svasamm Digital for Healthcare",
  "digital-schools": "Svasamm Digital for Schools",
};

// Contact-form backend: API Gateway HTTP API → Lambda → SES. Handler + runbook: aws/contact-form/.
// (Function URLs are blocked by the AWS-org guardrail, so we front the Lambda with API Gateway.)
// While empty, submit falls back to an error state pointing at query@svasamm.com (never a silent
// fake-success). Public URL — safe to commit; the browser calls it directly.
export const CONTACT_ENDPOINT: string =
  "https://p5ld0swl76.execute-api.us-east-1.amazonaws.com/";

const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const ERR = "#b42318"; // design's .ct-err red
// Ports the design's inline .ct-err rule (not a global class).
const errStyle = {
  fontSize: 15,
  color: ERR,
  marginTop: 5,
  display: "block" as const,
};

// Contact form island. Client-side validation, then POST to the SES-backed endpoint.
// What they chose in the header, else the time zone. "XX" (another country) names none.
const visitorCountry = () => { const c = chosenCountry(); return c && c !== "XX" ? c : guessCountry(); };

export default function ContactForm() {
  // The phone's country (PhoneField). The server HTML says India; once mounted, the browser's time zone
  // may move it (2 Dec 2026), unless the person has already picked one. India stays when the zone is unknown.
  const [cc, setCc] = useState("IN");
  const [ccPicked, setCcPicked] = useState(false);
  const [started, setStarted] = useState(false);
  const [f, setF] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    product: PRODUCT_OPTIONS[0],
  });
  const [hpCheck, setHpCheck] = useState(""); // the hidden field — real users leave this empty
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState("");
  // Where a visitor stopped (4 Dec 2026): the last field they were in, kept in a ref so the
  // page-leave listener reads the latest without re-binding. Sent once, only if never sent.
  const lastField = useRef("");
  const fRef = useRef(f);
  useEffect(() => {
    fRef.current = f;
  }, [f]);
  const leftSent = useRef(false);

  useEffect(() => {
    const g = visitorCountry();
    if (g && ALL.some((x) => x.c === g)) setCc((prev) => (ccPicked ? prev : g));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on mount
  }, []);

  // Pre-select "Which solution?" from ?solution=<product-id> set by product-page CTAs, or from the last
  // product page or guide read in this tab (the header button carries no product).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("solution") ?? lastSolution();
    const opt = id ? SOLUTION_BY_ID[id] : undefined;
    if (opt) setF((prev) => ({ ...prev, product: opt }));
  }, []);

  useEffect(() => {
    if (!started || sent) return;
    const onLeave = (e: Event) => {
      if (leftSent.current) return;
      if (e.type === "visibilitychange" && document.visibilityState !== "hidden") return;
      leftSent.current = true;
      const v = fRef.current;
      const filled = [v.name.trim(), v.email.trim(), v.phone.trim()].filter(Boolean).length;
      track("Lead Form Field Left", { field: lastField.current || "(none)", filled: `${filled} of 3` });
    };
    addEventListener("pagehide", onLeave);
    document.addEventListener("visibilitychange", onLeave);
    return () => {
      removeEventListener("pagehide", onLeave);
      document.removeEventListener("visibilitychange", onLeave);
    };
  }, [started, sent]);

  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setF((prev) => ({ ...prev, [k]: e.target.value }));

  const errName = touched && !f.name.trim();
  // E-mail is optional (25 Dec 2026, WS-23): a mill owner is reached by phone. One that is typed must be valid.
  const badEmail = f.email.trim() !== "" && !validEmail(f.email.trim());
  const errEmail = touched && badEmail;
  const errPhone = touched && !validPhone(cc, f.phone);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    const refused = !f.name.trim()
      ? ["name", "missing"]
      : !validPhone(cc, f.phone)
        ? ["phone", f.phone.trim() ? "invalid" : "missing"]
        : badEmail
          ? ["email", "invalid"]
          : null;
    if (refused) {
      track("Lead Form Error", { field: refused[0], reason: refused[1] });
      return;
    }
    setStatus("sending");
    try {
      if (!CONTACT_ENDPOINT) throw new Error("endpoint not configured");
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name.trim(),
          email: f.email.trim(),
          company: f.company.trim(),
          phone: fullNumber(cc, f.phone),
          country: ALL.find((x) => x.c === cc)?.n ?? cc, // the picker's country, by name (2 Dec 2026)
          product: f.product,
          source: "svasamm-contact",
          hp_check: hpCheck, // the hidden field: the server marks the mail, never drops it
        }),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setSentName(f.name.trim().split(" ")[0]);
      setSent(true);
      window.gtag?.("event", "generate_lead", {
        form: "contact",
        interest: f.product,
        page_location: location.href,
      });
      // Dual-emit to Plausible (cookieless, consent-independent). "Lead Submitted" must be added
      // as a Goal in the Plausible dashboard to show up (pageviews are automatic).
      leftSent.current = true; // sent: leaving now is not a drop-off
      track("Lead Submitted", { interest: f.product || "unspecified", ...leadOrigin() });
    } catch {
      track("Lead Form Error", { field: "server", reason: "failed" });
      setStatus("error");
    }
  }

  function reset() {
    setCc(visitorCountry() ?? "IN");
    setF({
      name: "",
      email: "",
      company: "",
      phone: "",
      product: PRODUCT_OPTIONS[0],
    });
    setHpCheck("");
    setTouched(false);
    setStatus("idle");
    setSent(false);
    leftSent.current = false;
  }

  return (
    <div className="sv-card ct-paper" data-private>
      {sent ? (
        <div style={{ textAlign: "center", padding: "40px 12px" }}>
          <span
            className="sv-chip"
            style={{
              width: 60,
              height: 60,
              margin: "0 auto 20px",
              background: "var(--sv-teal-50)",
              borderColor: "var(--sv-teal-50)",
              color: "var(--sv-teal)",
            }}
          >
            <Icon name="ph-check" size={30} />
          </span>
          <h2 style={{ fontSize: 34, margin: "0 0 10px" }}>Thanks, {sentName}</h2>
          <p
            className="sv-muted"
            style={{ fontSize: 16.5, margin: "0 0 24px" }}
          >
            We&apos;ve got your details. We&apos;ll call you within one business
            day to understand what you need.
          </p>
          <button onClick={reset} className="sv-btn sv-btn-secondary">
            Send another
          </button>
        </div>
      ) : (
        <form
          onSubmit={submit}
          onFocus={(e) => {
            const id = (e.target as HTMLElement).id;
            if (id.startsWith("cf-")) lastField.current = id.slice(3);
            // "Lead Form Started", once — the gap between this and "Lead Submitted" is the form's drop-off.
            if (started) return;
            setStarted(true);
            track("Lead Form Started", leadOrigin());
          }}
          style={{ display: "flex", flexDirection: "column", gap: 17 }}
          noValidate
        >
          {/* The hidden field: bots fill it, people do not. Its name means nothing to a browser's or a
              password manager's autofill (it was "website", which they fill); the server marks a filled
              one "[Check: …]" in the mail and still sends it (5 Dec 2026). */}
          <input
            type="text"
            name="hp_check"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            data-1p-ignore
            data-lpignore="true"
            data-bwignore
            data-form-type="other"
            value={hpCheck}
            onChange={(e) => setHpCheck(e.target.value)}
            style={{
              position: "absolute",
              left: "-9999px",
              width: 1,
              height: 1,
              opacity: 0,
            }}
          />
          <div
            className="pp-two"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 17 }}
          >
            <div className="sv-field">
              <label htmlFor="cf-name">Name<span className="sv-req" aria-hidden="true"> *</span></label>
              <input
                id="cf-name"
                className="sv-input"
                value={f.name}
                onChange={set("name")}
                aria-required="true"
                placeholder="Your name"
                aria-invalid={errName || undefined}
                aria-describedby={errName ? "cf-name-err" : undefined}
              />
              {errName && (
                <span id="cf-name-err" role="alert" style={errStyle}>
                  Please enter your name
                </span>
              )}
            </div>
            <PhoneField
              id="cf-phone"
              label="Phone"
              required
              cc={cc}
              value={f.phone}
              onCountry={(c) => { setCcPicked(true); setCc(c); }}
              onNumber={(v) => setF((prev) => ({ ...prev, phone: v }))}
              error={errPhone && "Enter a number we can call you on"}
            />
          </div>
          <div
            className="pp-two"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 17 }}
          >
            <div className="sv-field">
              <label htmlFor="cf-email">Email (optional)</label>
              <input
                id="cf-email"
                className="sv-input"
                type="email"
                value={f.email}
                onChange={set("email")}
                placeholder="you@company.com"
                aria-invalid={errEmail || undefined}
                aria-describedby={errEmail ? "cf-email-err" : undefined}
              />
              {errEmail && (
                <span id="cf-email-err" role="alert" style={errStyle}>
                  Enter a valid email
                </span>
              )}
            </div>
            <div className="sv-field">
              <label htmlFor="cf-company">Company / operation</label>
              <input
                id="cf-company"
                className="sv-input"
                value={f.company}
                onChange={set("company")}
                placeholder="e.g. rice mill, school, hospital"
              />
            </div>
          </div>
          <div className="sv-field">
            <label htmlFor="cf-product">Which solution?</label>
            <select
              id="cf-product"
              className="sv-input"
              value={f.product}
              onChange={set("product")}
            >
              {PRODUCT_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          {status === "error" && (
            <span role="alert" style={{ fontSize: 15, color: ERR }}>
              Sorry — that didn&apos;t send. Please email us at{" "}
              <a
                href="mailto:query@svasamm.com"
                style={{
                  color: "var(--sv-ink)",
                  textDecoration: "underline",
                }}
              >
                query@svasamm.com
              </a>{" "}
              or call{" "}
              <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`} style={{ color: "var(--sv-ink)", textDecoration: "underline" }}>
                {BUSINESS.phone}
              </a>
              .
            </span>
          )}
          <button
            type="submit"
            className="sv-btn sv-btn-primary sv-btn-block sv-btn-lg"
            disabled={status === "sending"}
            style={{ opacity: status === "sending" ? 0.6 : 1 }}
          >
            {status === "sending" ? (
              "Sending…"
            ) : (
              <>
                Request a walkthrough <Icon name="ph-arrow-right" size={17} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
