import Link from "next/link";
import type { ReactNode } from "react";

// `[label](/path)` in a FAQ answer or a body paragraph draws as a link, never as raw text
// (5 Dec 2026: the worldwide pages showed "[Millingo](/pages/millingo.html)" in their body).
// A path, or an https/http address (25 Dec 2026: guides link the official page a figure came from),
// which opens in a new tab. faqPageLd strips the syntax from the JSON-LD. `inner` styles the text
// between links (Article passes its **bold** renderer).
const LINK = /(\[[^\]]+\]\((?:\/|https?:\/\/)[^)]*\))/g;
const ONE = /^\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)]*)\)$/;

export function withLinks(text: string, inner: (t: string) => ReactNode = (t) => t): ReactNode {
  const parts = text.split(LINK);
  if (parts.length === 1) return inner(text);
  return parts.map((part, i) => {
    const m = ONE.exec(part);
    if (m?.[2].startsWith("http"))
      return (
        <a key={i} href={m[2]} target="_blank" rel="noopener" style={{ color: "var(--sv-brand)", textDecoration: "underline" }}>
          {m[1]}
        </a>
      );
    return m ? (
      <Link key={i} href={m[2]} style={{ color: "var(--sv-brand)", textDecoration: "underline" }}>
        {m[1]}
      </Link>
    ) : (
      <span key={i}>{inner(part)}</span>
    );
  });
}
