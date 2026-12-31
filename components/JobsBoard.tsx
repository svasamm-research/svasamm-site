"use client";

import { useState } from "react";
import type { Job } from "@/lib/jobs";
import { CONTACT_ENDPOINT } from "./ContactForm";
import PhoneField, { validPhone, fullNumber } from "./PhoneField";

// /jobs: department chips, the openings, and one application form that opens over the page.
// The form posts { kind: "job", …, resume } to the contact-form Lambda, which mails it to
// work@svasamm.com with the résumé attached (aws/contact-form/index.mjs `apply`). Its limits
// are checked here first so a visitor learns at once, not after the upload: one PDF under
// 3.5 MB, and an Indian mobile number (the same rules the Lambda applies). Counted as "Job Apply Opened" and "Job Application Submitted" { location: job id }.
const MAX_BYTES = 3.5 * 1024 * 1024;
// 10 digits starting 6–9, with an optional +91, 91 or 0 in front — spaces and dashes ignored.
const MOBILE = /^(?:\+?91|0)?[6-9]\d{9}$/;

function track(name: string, job: string) {
  const props = { site: "svasamm.com", page: location.pathname, location: job };
  window.plausible?.(name, { props });
  window.gtag?.("event", name.toLowerCase().replace(/[^a-z0-9]+/g, "_"), props);
}

export default function JobsBoard({ jobs, departments }: { jobs: Job[]; departments: string[] }) {
  const [dept, setDept] = useState("All");
  const [open, setOpen] = useState<Job | null>(null);
  const shown = jobs.filter((j) => dept === "All" || j.department === dept);
  const chip = (d: string, n: number) => (
    <button key={d} type="button" className="sv-res-chip" data-on={dept === d ? "" : undefined} aria-pressed={dept === d} onClick={() => setDept(d)}>
      {d} <span style={{ opacity: 0.6 }}>{n}</span>
    </button>
  );
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, paddingBottom: 22, borderBottom: "1px solid var(--sv-line)", marginBottom: 28 }}>
        {chip("All", jobs.length)}
        {departments.map((d) => chip(d, jobs.filter((j) => j.department === d).length))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {shown.map((j) => (
          <article key={j.id} id={j.id} className="sv-card jb" style={{ scrollMarginTop: 90 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <span className="sv-tag sv-tag-brand">{j.department}</span>
              <span style={{ fontSize: 14.5, color: "var(--sv-ink-3)" }}>{j.type}</span>
            </div>
            <h2 style={{ fontSize: 34, lineHeight: 1.05, margin: "0 0 10px" }}>{j.title}</h2>
            <p className="sv-muted" style={{ fontSize: 17.5, lineHeight: 1.6, margin: "0 0 16px", maxWidth: "62ch" }}>{j.summary}</p>
            <details style={{ marginBottom: 18 }}>
              <summary style={{ cursor: "pointer", fontWeight: 500, color: "var(--sv-brand)", fontSize: 16.5 }}>What you would do</summary>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginTop: 14 }}>
                <div>
                  <div className="sv-eyebrow" style={{ marginBottom: 8 }}>The work</div>
                  <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7, fontSize: 16.5 }}>{j.duties.map((d) => <li key={d}>{d}</li>)}</ul>
                </div>
                <div>
                  <div className="sv-eyebrow" style={{ marginBottom: 8 }}>We are looking for</div>
                  <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7, fontSize: 16.5 }}>{j.lookingFor.map((d) => <li key={d}>{d}</li>)}</ul>
                </div>
              </div>
            </details>
            <button type="button" className="sv-btn sv-btn-primary" onClick={() => { setOpen(j); track("Job Apply Opened", j.id); }}>
              Apply for this role
            </button>
          </article>
        ))}
      </div>
      {open && <ApplyForm job={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function ApplyForm({ job, onClose }: { job: Job; onClose: () => void }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", note: "", hp_check: "" });
  const [cc, setCc] = useState("IN"); // the phone's country (PhoneField)
  const [file, setFile] = useState<File | null>(null);
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const ext = file?.name.toLowerCase().split(".").pop() ?? "";
  const problems = {
    name: !f.name.trim() && "Your name, please.",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) && "An email address we can reply to.",
    // India keeps the mobile rule the jobs service checks (starts 6–9); elsewhere, that country's lengths.
    phone: !(cc === "IN" ? MOBILE.test(f.phone.replace(/[\s-]/g, "")) : validPhone(cc, f.phone)) && (cc === "IN" ? "Enter a 10-digit mobile number, e.g. 98300 12345." : "Enter a number we can call you on."),
    file: !file ? "Attach your résumé." : ext !== "pdf" ? "Only a PDF — save your résumé as a PDF first." : file.size > MAX_BYTES ? "Keep it under 3.5 MB." : false,
  };
  const ok = !Object.values(problems).some(Boolean);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!ok || !file) return;
    setState("sending");
    try {
      const data = await new Promise<string>((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(String(r.result).split(",")[1] ?? "");
        r.onerror = () => rej(r.error);
        r.readAsDataURL(file);
      });
      const resp = await fetch(CONTACT_ENDPOINT, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "job", position: job.title, ...f, phone: fullNumber(cc, f.phone), resume: { name: file.name, data } }),
      });
      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(body.error || `status ${resp.status}`);
      setState("sent");
      track("Job Application Submitted", job.id);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "");
      setState("error");
    }
  }

  const field = (id: keyof typeof f, label: string, type = "text") => (
    <div className="sv-field">
      <label htmlFor={`ap-${id}`}>{label}<span className="sv-req" aria-hidden="true"> *</span></label>
      <input id={`ap-${id}`} type={type} className="sv-input" value={f[id]} onChange={set(id)}
        aria-required="true"
        aria-invalid={tried && !!problems[id as keyof typeof problems]} aria-describedby={`ap-${id}-err`} />
      {tried && problems[id as keyof typeof problems] && <span id={`ap-${id}-err`} role="alert" style={{ color: "#b42318", fontSize: 15 }}>{problems[id as keyof typeof problems]}</span>}
    </div>
  );

  return (
    <div data-private role="dialog" aria-modal="true" aria-labelledby="ap-title" onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{ position: "fixed", inset: 0, zIndex: 60, background: "rgba(11,27,43,.45)", display: "grid", placeItems: "center", padding: 16 }}>
      <div className="sv-card" style={{ width: "min(560px, 100%)", maxHeight: "90vh", overflowY: "auto", padding: 28, background: "var(--sv-surface)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start", marginBottom: 6 }}>
          <h2 id="ap-title" style={{ fontSize: 22, margin: 0 }}>Apply: {job.title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" style={{ border: 0, background: "none", fontSize: 22, cursor: "pointer", color: "var(--sv-ink-3)" }}>×</button>
        </div>
        <p className="sv-muted" style={{ fontSize: 16, margin: "0 0 20px" }}>{job.department} · {job.type}</p>
        {state === "sent" ? (
          <div role="status">
            <p style={{ fontSize: 17.5, lineHeight: 1.6 }}>Thank you, {f.name.split(" ")[0]}. Your application has reached us — we read every one and reply by email.</p>
            <button type="button" className="sv-btn sv-btn-secondary" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <input type="text" name="hp_check" tabIndex={-1} autoComplete="off" aria-hidden="true" data-1p-ignore data-lpignore="true"
              data-bwignore data-form-type="other" value={f.hp_check} onChange={set("hp_check")}
              style={{ position: "absolute", left: -9999, width: 1, height: 1 }} />
            {field("name", "Your name")}
            {field("email", "Email", "email")}
            <PhoneField id="ap-phone" label="Phone" required cc={cc} value={f.phone} onCountry={setCc}
              onNumber={(v) => setF({ ...f, phone: v })} error={tried && problems.phone} />
            <div className="sv-field">
              <label htmlFor="ap-file">Résumé — one PDF, under 3.5 MB<span className="sv-req" aria-hidden="true"> *</span></label>
              <span id="ap-file-hint" style={{ fontSize: 15, color: "var(--sv-ink-3)", lineHeight: 1.5 }}>
                Have it in Word? Choose File → Save As (or Export) → PDF, then upload that file.
              </span>
              <input id="ap-file" type="file" accept=".pdf,application/pdf" className="sv-input" onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                aria-invalid={tried && !!problems.file} aria-describedby="ap-file-hint" />
              {tried && problems.file && <span role="alert" style={{ color: "#b42318", fontSize: 15 }}>{problems.file}</span>}
            </div>
            <div className="sv-field">
              <label htmlFor="ap-note">Anything you would like us to know (optional)</label>
              <textarea id="ap-note" className="sv-input" rows={4} value={f.note} onChange={set("note")} />
            </div>
            {state === "error" && (
              <p role="alert" style={{ color: "#b42318", fontSize: 16, margin: 0 }}>
                {serverError || "It did not send."} You can also email your résumé to work@svasamm.com.
              </p>
            )}
            <button type="submit" className="sv-btn sv-btn-primary" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send application"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
