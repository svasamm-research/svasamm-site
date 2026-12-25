// Svasamm contact-form handler — Lambda (Node 20) behind a Lambda Function URL.
// Receives a POST from svasamm.com's ContactForm and emails the enquiry via SES.
//
// Why this exists: svasamm.com is a static export (no server / no API routes), so the
// contact form needs an off-site endpoint. This is it.
//
// Env vars (set on the Lambda):
//   SES_REGION   e.g. "us-east-1"            (the region svasamm.com is verified in)
//   MAIL_FROM    e.g. "no-reply@svasamm.com" (MUST be a verified SES identity/domain)
//   MAIL_TO      e.g. "query@svasamm.com"    (where the enquiry lands)
//   ALLOW_ORIGIN e.g. "https://svasamm.com"  (CORS; comma-separated for more than one)
//
// IAM: the Lambda role needs ses:SendEmail (+ default CloudWatch Logs).
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

const REGION = process.env.SES_REGION || "us-east-1";
const MAIL_FROM = process.env.MAIL_FROM || "no-reply@svasamm.com";
const MAIL_TO = process.env.MAIL_TO || "query@svasamm.com";
const MAIL_TO_JOBS = process.env.MAIL_TO_JOBS || "work@svasamm.com";
const ALLOW_ORIGIN = (process.env.ALLOW_ORIGIN || "https://svasamm.com").split(",").map((s) => s.trim());

const ses = new SESv2Client({ region: REGION });

const MAX = { name: 120, email: 160, company: 160, phone: 40, product: 120, message: 4000, country: 80 };
// Strict enough to reject anything that could break HTML/attribute context (no quotes/brackets).
const validEmail = (v) => typeof v === "string" && v.length <= MAX.email && /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v);
const clip = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");
// Attribute-safe: also encodes " and ' so values are safe in both text and attribute context.
const esc = (s) =>
  String(s).replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" })[c]);

function cors(origin) {
  const allowed = ALLOW_ORIGIN.includes(origin) ? origin : ALLOW_ORIGIN[0];
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };
}
// One line per submission in CloudWatch, with no name, e-mail or phone in it, so "did a lead
// arrive, and what happened to it" has an answer: sent, refused (422) or failed (SES).
const log = (kind, outcome, f) => console.log(JSON.stringify({ kind, outcome, ...f }));
const reply = (status, body, origin) => ({ statusCode: status, headers: cors(origin), body: JSON.stringify(body) });

export const handler = async (event) => {
  const origin = event?.headers?.origin || event?.headers?.Origin || "";
  const method = event?.requestContext?.http?.method || event?.httpMethod || "POST";
  if (method === "OPTIONS") return reply(204, {}, origin);
  if (method !== "POST") return reply(405, { ok: false, error: "Method not allowed" }, origin);

  let data;
  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return reply(400, { ok: false, error: "Invalid JSON" }, origin);
  }

  // The hidden field: people leave it empty, bots fill it. It MARKS a submission, it never drops one
  // (5 Dec 2026): a buyer's 4 Dec enquiry answered OK and never reached query@, and a browser or
  // password manager that autofills a field named "website" made the dropped kind indistinguishable
  // from a bot. A marked lead costs one glance; a dropped one costs the sale. `website` is the old
  // name, kept for pages cached before the rename.
  const suspect = Boolean(clip(data.hp_check, 200) || clip(data.website, 200));
  const mark = suspect ? "[Check: hidden field filled] " : "";

  if (data.kind === "job") return apply(data, origin, mark);

  const name = clip(data.name, MAX.name);
  const email = clip(data.email, MAX.email);
  const company = clip(data.company, MAX.company);
  const phone = clip(data.phone, MAX.phone);
  const product = clip(data.product, MAX.product);
  const message = clip(data.message, MAX.message); // optional — the form no longer collects it
  const country = clip(data.country, MAX.country); // optional; the form sends it since 2 Dec 2026
  const source = clip(data.source, 60) || "svasamm-contact";

  // name + a reachable phone are required. E-mail is optional since 25 Dec 2026 (a mill owner is reached by
  // phone), but one that is given must be valid: it becomes the Reply-To.
  if (!name || (email && !validEmail(email)) || phone.replace(/\D/g, "").length < 8) {
    log("enquiry", "refused", { suspect });
    return reply(422, { ok: false, error: "Missing or invalid fields" }, origin);
  }

  const subject = `${mark}New svasamm.com enquiry — ${name}${product ? ` · ${product}` : ""}`;
  const lines = [
    `Name:    ${name}`,
    email ? `Email:   ${email}` : null,
    `Phone:   ${phone}`,
    country ? `Country: ${country}` : null,
    company ? `Company: ${company}` : null,
    `Product: ${product || "(not specified)"}`,
    `Source:  ${source}`,
    ...(message ? ["", "Message:", message] : []),
  ].filter((l) => l !== null);
  const text = lines.join("\n");
  const html =
    `<h2 style="margin:0 0 12px">New svasamm.com enquiry</h2>` +
    `<table style="border-collapse:collapse;font:14px/1.5 system-ui,sans-serif">` +
    [
      ["Name", esc(name)],
      email ? ["Email", `<a href="mailto:${esc(email)}">${esc(email)}</a>`] : null,
      ["Phone", `<a href="tel:${esc(phone.replace(/[^\d+]/g, ""))}">${esc(phone)}</a>`],
      country ? ["Country", esc(country)] : null,
      company ? ["Company", esc(company)] : null,
      ["Product", esc(product || "(not specified)")],
      ["Source", esc(source)],
    ]
      .filter(Boolean)
      .map(([k, v]) => `<tr><td style="padding:2px 12px 2px 0;color:#666">${k}</td><td>${v}</td></tr>`)
      .join("") +
    `</table>${message ? `<p style="font:14px/1.6 system-ui,sans-serif;white-space:pre-wrap;margin-top:16px">${esc(message)}</p>` : ""}`;

  try {
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: MAIL_FROM,
        Destination: { ToAddresses: [MAIL_TO] },
        ...(email ? { ReplyToAddresses: [email] } : {}),
        Content: {
          Simple: {
            Subject: { Data: subject, Charset: "UTF-8" },
            Body: { Text: { Data: text, Charset: "UTF-8" }, Html: { Data: html, Charset: "UTF-8" } },
          },
        },
      }),
    );
    log("enquiry", "sent", { suspect, product, source });
    return reply(200, { ok: true }, origin);
  } catch (err) {
    log("enquiry", "failed", { suspect, product, source });
    console.error("SES send failed:", err);
    return reply(502, { ok: false, error: "Could not send. Please email query@svasamm.com." }, origin);
  }
};

// ── Job applications (15 Oct 2026) ───────────────────────────────────────────
// svasamm.com/jobs posts { kind: "job", name, email, phone, position, note, resume: { name, data } }
// — phone an Indian mobile, the résumé one PDF
// with the résumé base64-encoded. It is mailed to MAIL_TO_JOBS as an attachment (raw MIME,
// which needs ses:SendRawEmail — deploy.sh grants it). The request limit in front of the Lambda
// is about 6 MB, so the file is capped at 3.5 MB (≈ 4.7 MB once base64-encoded).
const RESUME_MAX = 3.5 * 1024 * 1024;
// PDF only (Mithun, 15 Oct 2026): one format that opens the same everywhere.
const RESUME_TYPES = { pdf: "application/pdf" };
// The file's first bytes, not its name, decide what it is: a PDF starts "%PDF".
const MAGIC = { pdf: [0x25, 0x50, 0x44, 0x46] };
// An Indian mobile number: 10 digits starting 6–9, with an optional +91, 91 or 0 in front.
const indianMobile = (v) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(String(v).replace(/[\s-]/g, ""));
// Since 10 Nov 2026 the form has a country picker and sends "+<code> <number>". A +91 number must
// still be an Indian mobile; another country's must be 6–15 digits (the international limit).
const reachablePhone = (v) => {
  const s = String(v).replace(/[\s-]/g, "");
  if (!s.startsWith("+") || s.startsWith("+91")) return indianMobile(s);
  const n = s.replace(/\D/g, "").length;
  return n >= 6 && n <= 15;
};

async function apply(data, origin, mark = "") {
  const name = clip(data.name, MAX.name);
  const email = clip(data.email, MAX.email);
  const phone = clip(data.phone, MAX.phone);
  const position = clip(data.position, 120);
  const note = clip(data.note, 2000);
  const file = data.resume || {};
  const ext = String(file.name || "").toLowerCase().split(".").pop();
  if (!name || !validEmail(email) || !position) {
    return reply(422, { ok: false, error: "Missing or invalid fields" }, origin);
  }
  if (!reachablePhone(phone)) {
    return reply(422, { ok: false, error: "Enter a 10-digit mobile number." }, origin);
  }
  if (!RESUME_TYPES[ext] || typeof file.data !== "string") {
    return reply(422, { ok: false, error: "Attach your résumé as a PDF." }, origin);
  }
  const bytes = Buffer.from(file.data, "base64");
  if (!bytes.length || bytes.length > RESUME_MAX) {
    return reply(422, { ok: false, error: "The résumé must be under 3.5 MB." }, origin);
  }
  if (!MAGIC[ext].every((b, i) => bytes[i] === b)) {
    return reply(422, { ok: false, error: "That file is not a real PDF." }, origin);
  }

  const safeFile = `${name.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "applicant"}-resume.${ext}`;
  const subject = `${mark}Application — ${position} — ${name}`;
  // A marked application is mailed WITHOUT the file: the details reach us, an automated flood carries no
  // 3.5 MB payloads, and a real applicant is asked to send the résumé again (5 Dec 2026, security review).
  const held = mark ? ["", "The résumé was held back because the hidden field was filled. Ask them to send it."] : [];
  const text = [`Position: ${position}`, `Name:     ${name}`, `Email:    ${email}`, `Phone:    ${phone}`, ...(note ? ["", note] : []), ...held].join("\n");
  const boundary = `sv-${Date.now().toString(36)}`;
  const enc = (v) => `=?UTF-8?B?${Buffer.from(v).toString("base64")}?=`;
  const mime = [
    `From: ${MAIL_FROM}`,
    `To: ${MAIL_TO_JOBS}`,
    `Reply-To: ${email}`,
    `Subject: ${enc(subject)}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    Buffer.from(text).toString("base64").replace(/.{76}/g, "$&\r\n"),
    ...(mark ? [] : [
      `--${boundary}`,
      `Content-Type: ${RESUME_TYPES[ext]}; name="${safeFile}"`,
      `Content-Disposition: attachment; filename="${safeFile}"`,
      "Content-Transfer-Encoding: base64",
      "",
      bytes.toString("base64").replace(/.{76}/g, "$&\r\n"),
    ]),
    `--${boundary}--`,
    "",
  ].join("\r\n");

  try {
    await ses.send(new SendEmailCommand({ Content: { Raw: { Data: Buffer.from(mime) } } }));
    log("job", "sent", { suspect: Boolean(mark) });
    return reply(200, { ok: true }, origin);
  } catch (err) {
    log("job", "failed", { suspect: Boolean(mark) });
    console.error("SES raw send failed:", err);
    return reply(502, { ok: false, error: "Could not send. Please email work@svasamm.com." }, origin);
  }
}
