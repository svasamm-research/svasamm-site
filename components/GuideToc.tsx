"use client";

import { useEffect, useRef, useState } from "react";

// A guide's contents, beside the text on a desk (svasamm#157): a road with one stop for each heading, and a lorry that
// drives down it as the reader reads. The links are in the HTML; the script only moves the lorry.
export default function GuideToc({ items, title }: { items: { id: string; h: string }[]; title: string }) {
  const [at, setAt] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    let id = 0;
    const run = () => {
      id = 0;
      let n = 0;
      items.forEach((it, i) => { const el = document.getElementById(it.id); if (el && el.getBoundingClientRect().top < innerHeight * 0.35) n = i; });
      setAt(n);
      const ol = list.current!, li = ol.children[n] as HTMLElement;
      ol.style.setProperty("--y", `${li.offsetTop}px`);
      if (ol.scrollHeight > ol.clientHeight) ol.scrollTop = li.offsetTop - ol.clientHeight / 2;
    };
    const ask = () => { if (!id) id = requestAnimationFrame(run); };
    run();
    addEventListener("scroll", ask, { passive: true });
    return () => { removeEventListener("scroll", ask); cancelAnimationFrame(id); };
  }, [items]);
  return (
    <nav aria-label={title} className="gd-toc">
      <b>{title}</b>
      <ol ref={list}>
        {items.map((it, i) => <li key={it.id} className={i === at ? "on" : i < at ? "gone" : ""}><a href={`#${it.id}`}>{it.h}</a></li>)}
        <li className="gd-lorry" aria-hidden="true"><svg viewBox="0 0 64 40"><path d="M3 5h36v24H3z" fill="#ffc21a" stroke="#0b1b2b" strokeWidth="3" /><path d="M39 12h12l9 9v8H39z" fill="#fff" stroke="#0b1b2b" strokeWidth="3" strokeLinejoin="round" /><circle cx="15" cy="31" r="6" fill="#0b1b2b" /><circle cx="48" cy="31" r="6" fill="#0b1b2b" /></svg></li>
      </ol>
    </nav>
  );
}
