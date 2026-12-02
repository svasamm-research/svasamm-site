import { WORDMARKS } from "@/lib/wordmarks";
import { Icon } from "./Icon";
import ProductMark, { hasMark } from "./ProductMark";

// Each product's own lockup — its mark and its wordmark, copied from the product's
// design (sources in scripts/outline-wordmarks.py), never redrawn here. Fixed colours
// on purpose: a brand mark does not re-colour with the page. Svasamm People has no
// logo designed yet, so it shows the launcher's people icon on its green and its name (FALLBACK).

const FALLBACK: Record<string, { bg: string; icon: string }> = {
  hrms: { bg: "#15803D", icon: "ph-users-three" },
};
const NAMES: Record<string, string> = { millingo: "Millingo", t4suite: "T4Suite", lucoze: "Lucoze", hrms: "Svasamm People" };

/** `size` is the wordmark's font size in px; the mark is drawn a little taller. */
export default function ProductLogo({ id, size = 22, ink = "var(--sv-ink)" }: { id: string; size?: number; ink?: string }) {
  const wm = WORDMARKS[id];
  const k = size / 100;
  return (
    <span
      role="img"
      aria-label={NAMES[id]}
      style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.38), flex: "none" }}
    >
      {hasMark(id) ? (
        <ProductMark id={id} s={Math.round(size * 1.45)} />
      ) : (
        <span
          aria-hidden="true"
          style={{ width: Math.round(size * 1.45), height: Math.round(size * 1.45), borderRadius: Math.round(size * 0.36), background: (FALLBACK[id] ?? FALLBACK.hrms).bg, color: "#fff", display: "grid", placeItems: "center", flex: "none" }}
        >
          <Icon name={(FALLBACK[id] ?? FALLBACK.hrms).icon} size={Math.round(size * 0.85)} />
        </span>
      )}
      {wm ? (
        <svg viewBox={`0 0 ${wm.w} ${wm.h}`} width={wm.w * k} height={wm.h * k} aria-hidden="true" style={{ flex: "none" }}>
          {wm.runs.map((r, i) => (
            <path key={i} d={r.d} fill={r.fill === "INK" ? ink : r.fill} />
          ))}
        </svg>
      ) : (
        <span aria-hidden="true" style={{ fontWeight: 600, fontSize: size, letterSpacing: "-.02em", lineHeight: 1, color: ink }}>
          {NAMES[id]}
        </span>
      )}
    </span>
  );
}
