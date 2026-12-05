import Link from "next/link";
import type { ReactNode } from "react";

// `[label](/path)` in a FAQ answer or a body paragraph draws as a link, never as raw text
// (5 Dec 2026: the worldwide pages showed "[Millingo](/pages/millingo.html)" in their body).
// Internal paths only; faqPageLd strips the syntax from the JSON-LD. `inner` styles the text
// between links (Article passes its **bold** renderer).
const LINK = /(\[[^\]]+\]\(\/[^)]*\))/g;
const ONE = /^\[([^\]]+)\]\((\/[^)]*)\)$/;

export function withLinks(text: string, inner: (t: string) => ReactNode = (t) => t): ReactNode {
  const parts = text.split(LINK);
  if (parts.length === 1) return inner(text);
  return parts.map((part, i) => {
    const m = ONE.exec(part);
    return m ? (
      <Link key={i} href={m[2]} style={{ color: "var(--sv-brand)", textDecoration: "underline" }}>
        {m[1]}
      </Link>
    ) : (
      <span key={i}>{inner(part)}</span>
    );
  });
}
