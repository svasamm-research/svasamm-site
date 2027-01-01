"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MAX, pickArt, pickThree, type Pick } from "@/lib/picks";
import { useCountry } from "@/lib/country";
import { Icon } from "./IconClient";

// Three picks in place of the long lists (lib/picks.ts says how they are chosen). The first three are in the page itself, so
// they show without script; the choice is made in the browser. What was read is kept for this visit only and never sent.
const KEY = "sv-read";

export default function GuidePicks({ path, pool }: { path: string; pool: Pick[] }) {
  const country = useCountry();
  const [read, setRead] = useState<string[]>([]);
  useEffect(() => {
    try {
      const before: string[] = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
      sessionStorage.setItem(KEY, JSON.stringify([...before.filter((x) => x !== path), path].slice(-30)));
      // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows it
      setRead(before.filter((x) => x !== path));
    } catch { /* no storage: the page's own three stay */ }
  }, [path]);
  const three = pickThree(pool, { path, read, country });
  // Everything else stays in the page behind one closed line: the related pages keep their links (SEO), the eye gets three.
  const rest = pool.filter((p, i) => p.href !== path && !three.some((t) => t.href === p.href) && pool.findIndex((q) => q.href === p.href) === i);
  if (!three.length) return null;
  return (
    <section data-section="guides" style={{ padding: "16px 0 0" }}>
      <div className="sv-wrap">
        <div className="gp-top">
          <h2>Where to go next</h2>
          <Link href="/resources" className="gp-all">All guides <Icon name="ph-arrow-right" size={17} /></Link>
        </div>
        <div className="gp-row" data-count={Math.min(MAX, three.length)}>
          {three.map((p) => {
            const a = pickArt(p.href);
            return (
              <Link key={p.href} href={p.href} className="gp-card">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
                <span className="gp-art" style={{ background: a.ground }}><img src={a.src} alt="" width={400} height={345} loading="lazy" /></span>
                <span className="gp-title">{p.title}</span>
              </Link>
            );
          })}
        </div>
        {rest.length > 0 && (
          <details className="gp-more">
            <summary>More on this subject <Icon name="ph-caret-down" size={16} /></summary>
            <ul>{rest.map((p) => <li key={p.href}><Link href={p.href}>{p.title}</Link></li>)}</ul>
          </details>
        )}
      </div>
    </section>
  );
}
