"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LANDS, chooseCountry, landFor, useCountry } from "@/lib/country";
import { Icon } from "./IconClient";

/** The country, beside "Talk to us" (Mithun, 31 Dec 2026, svasamm#162). It suggests; it never moves anybody by itself. */
export default function CountryPicker() {
  const path = usePathname(), guess = useCountry();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const now = LANDS.find((l) => l.href === path && l.code !== "IN" && l.code !== "XX") ?? landFor(guess);
  useEffect(() => {
    if (!open) return;
    const out = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("pointerdown", out);
    addEventListener("keydown", out);
    return () => { removeEventListener("pointerdown", out); removeEventListener("keydown", out); };
  }, [open]);
  return (
    <div className="cp" ref={box}>
      <button type="button" className="cp-btn" aria-label={`Your country: ${now.name}`} aria-expanded={open} aria-controls="svh-country-menu" onClick={() => setOpen((v) => !v)}>
        <Icon name="ph-globe-hemisphere-west" size={18} /> <span>{now.short}</span>
      </button>
      {open && (
        <div className="cp-menu sv-card" id="svh-country-menu">
          <div className="svh-h">Where is your business?</div>
          {LANDS.map((l) => (
            <Link key={l.code} href={l.href} className="svh-guide cp-item" aria-current={l.code === now.code || undefined} onClick={() => { chooseCountry(l.code); setOpen(false); }}>
              {l.name}{l.code === now.code && <Icon name="ph-check" size={17} />}
            </Link>
          ))}
          <Link href="/rice-mill-software" className="svh-guide cp-item cp-mills" onClick={() => setOpen(false)}>Rice mills outside India <Icon name="ph-arrow-right" size={16} /></Link>
        </div>
      )}
    </div>
  );
}
