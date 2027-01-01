// Checks the job-application path without AWS: copies index.mjs next to a fake
// @aws-sdk/client-sesv2 that records what would be sent, then drives the handler.
// Run: node aws/contact-form/apply.test.mjs
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const dir = mkdtempSync(join(tmpdir(), "apply-"));
copyFileSync(join(dirname(fileURLToPath(import.meta.url)), "index.mjs"), join(dir, "index.mjs"));
const sdk = join(dir, "node_modules/@aws-sdk/client-sesv2");
mkdirSync(sdk, { recursive: true });
writeFileSync(join(sdk, "package.json"), JSON.stringify({ name: "@aws-sdk/client-sesv2", type: "module", main: "index.js" }));
writeFileSync(join(sdk, "index.js"),
  "export const sent = []; export class SendEmailCommand { constructor(i) { this.input = i; } }\n" +
  "export class SESv2Client { async send(c) { sent.push(c.input); return {}; } }\n");
// The origins deploy.sh allows by default are the ones the Lambda is given.
const deploy = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "deploy.sh"), "utf8");
process.env.ALLOW_ORIGIN = deploy.match(/ALLOW_ORIGIN="\$\{ALLOW_ORIGIN:-([^}]+)\}"/)[1];
const { handler } = await import(join(dir, "index.mjs"));
const { sent } = await import(join(sdk, "index.js"));

const pdf = Buffer.concat([Buffer.from("%PDF-1.4\n"), Buffer.alloc(2000, 65)]).toString("base64");
const post = (body) => handler({ headers: { origin: "https://svasamm.com" }, requestContext: { http: { method: "POST" } }, body: JSON.stringify(body) });
const good = { kind: "job", name: "Asha Roy", email: "asha@example.com", phone: "98300 12345", position: "Marketing Intern", note: "Hello", resume: { name: "cv.pdf", data: pdf } };

let r = await post(good);
assert.equal(r.statusCode, 200, r.body);
const raw = Buffer.from(sent.at(-1).Content.Raw.Data).toString();
assert.match(raw, /To: work@svasamm\.com/);
assert.match(raw, /Reply-To: asha@example\.com/);
assert.match(raw, /filename="Asha-Roy-resume\.pdf"/);
assert.match(raw, /Content-Type: application\/pdf/);

r = await post({ ...good, resume: { name: "cv.pdf", data: Buffer.from("MZ not a pdf").toString("base64") } });
assert.equal(r.statusCode, 422, "a file whose bytes are not a PDF is refused");
r = await post({ ...good, resume: { name: "cv.exe", data: pdf } });
assert.equal(r.statusCode, 422, "an .exe is refused");
r = await post({ ...good, resume: { name: "cv.pdf", data: Buffer.concat([Buffer.from("%PDF"), Buffer.alloc(3.6 * 1024 * 1024)]).toString("base64") } });
assert.equal(r.statusCode, 422, "over 3.5 MB is refused");
r = await post({ ...good, phone: "123" });
assert.equal(r.statusCode, 422, "a short phone is refused");
r = await post({ ...good, phone: "831731993212" });
assert.equal(r.statusCode, 422, "twelve digits is not a mobile number");
r = await post({ ...good, phone: "+91 98300-12345" });
assert.equal(r.statusCode, 200, "+91 with spaces and dashes is a mobile number");
r = await post({ ...good, phone: "+44 7700 900123" });
assert.equal(r.statusCode, 200, "another country's number, sent with its code, is accepted (10 Nov 2026)");
r = await post({ ...good, phone: "+91 12345 67890" });
assert.equal(r.statusCode, 422, "a +91 number must still be an Indian mobile");
r = await post({ ...good, phone: "+44 12" });
assert.equal(r.statusCode, 422, "too short for any country");
r = await post({ ...good, resume: { name: "cv.docx", data: Buffer.from("PK\u0003\u0004word").toString("base64") } });
assert.equal(r.statusCode, 422, "a Word file is refused — PDF only");
// UAT posts to the same sender: the browser blocks the answer unless its origin is echoed back.
const uat = await handler({ headers: { origin: "https://uat.svasamm.com" }, requestContext: { http: { method: "OPTIONS" } } });
assert.equal(uat.headers["Access-Control-Allow-Origin"], "https://uat.svasamm.com", "UAT is an allowed origin");
// 5 Dec 2026: the hidden field MARKS a submission and never drops it. A buyer's 4 Dec enquiry was
// answered OK and never mailed; autofill fills a field called "website", so a person can trip it.
let n = sent.length;
r = await post({ ...good, website: "https://example.com" });
assert.equal(r.statusCode, 200);
assert.equal(sent.length, n + 1, "an application with the old hidden field filled is still sent");
const heldRaw = Buffer.from(sent.at(-1).Content.Raw.Data).toString();
assert.doesNotMatch(heldRaw, /application\/pdf/, "a marked application carries no file");
assert.match(heldRaw, new RegExp(Buffer.from("[Check: hidden field filled] Application").toString("base64").slice(0, 32)),
  "a marked application says so in its subject");
const lead = { name: "Ravi", email: "ravi@example.com", phone: "98300 00000", product: "Millingo" };
for (const trap of [{ hp_check: "x" }, { website: "https://example.com" }]) {
  n = sent.length;
  r = await post({ ...lead, ...trap });
  assert.equal(r.statusCode, 200);
  assert.equal(sent.length, n + 1, `an enquiry with ${Object.keys(trap)[0]} filled is still mailed`);
  assert.match(sent.at(-1).Content.Simple.Subject.Data, /^\[Check: hidden field filled\] New svasamm\.com enquiry/);
}
r = await post(lead);
assert.doesNotMatch(sent.at(-1).Content.Simple.Subject.Data, /Check/, "a clean enquiry is not marked");
const before = sent.length;
r = await post({ name: "Ravi", email: "ravi@example.com", phone: "98300 00000", product: "Millingo" });
assert.equal(r.statusCode, 200, "the contact enquiry still works");
assert.equal(sent.length, before + 1);
assert.ok(sent.at(-1).Content.Simple, "an enquiry is a simple mail, not raw");
// 2 Dec 2026: the form also sends the picker's country. It is shown in the mail, and never required.
r = await post({ name: "Omar", email: "omar@example.com", phone: "+971 50 123 4567", product: "ERP System", country: "United Arab Emirates" });
assert.equal(r.statusCode, 200, "an enquiry with a country is accepted");
assert.match(sent.at(-1).Content.Simple.Body.Text.Data, /Country: United Arab Emirates/, "the country is in the mail");
r = await post({ name: "Ravi", email: "ravi@example.com", phone: "98300 00000", product: "Millingo" });
assert.doesNotMatch(sent.at(-1).Content.Simple.Body.Text.Data, /Country:/, "no country line when none was sent");
// 25 Dec 2026: the e-mail is optional on an enquiry. None: mailed, no Reply-To. A bad one: refused.
r = await post({ name: "Ravi", email: "", phone: "98300 00000", product: "Millingo" });
assert.equal(r.statusCode, 200, "an enquiry without an e-mail is accepted");
assert.equal(sent.at(-1).ReplyToAddresses, undefined, "no Reply-To when no e-mail was given");
assert.doesNotMatch(sent.at(-1).Content.Simple.Body.Text.Data, /Email:/, "no empty e-mail line");
r = await post({ name: "Ravi", email: "not-an-address", phone: "98300 00000" });
assert.equal(r.statusCode, 422, "a bad e-mail is still refused");
r = await post({ name: "Ravi", email: "" });
assert.equal(r.statusCode, 422, "a phone number is still required");
console.log("apply.test: all checks passed");
