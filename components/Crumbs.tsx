"use client";

import Link from "next/link";
import { useFolder } from "@/lib/country";
import { Icon } from "./IconClient";

/** Home › (Solutions ›) this page. Inside a country, Home is that country's page. */
export default function Crumbs({ name, home }: { name: string; home?: boolean }) {
  const f = useFolder();
  const c = { color: "var(--sv-ink-3)" };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14.5, ...c }}>
      <Link href={f?.base ?? "/"} style={c}>{f ? f.short : "Home"}</Link>
      <Icon name="ph-caret-right" size={11} />
      {!f && !home && <><Link href="/pages/services.html" style={c}>Solutions</Link><Icon name="ph-caret-right" size={11} /></>}
      <span style={{ color: "var(--sv-ink-2)" }}>{name}</span>
    </div>
  );
}
