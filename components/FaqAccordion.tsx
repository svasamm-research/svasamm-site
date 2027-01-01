"use client";

import { useId, useState } from "react";
import { Icon } from "./IconClient";
import { withLinks } from "./inline-links";
import type { Faq } from "@/lib/types";
import { track } from "@/lib/track";

// Questions and answers, one card each; the open one is yellow.
export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState(-1);
  const base = useId();
  return (
    <div className="faq">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div key={i} className={isOpen ? "on" : ""}>
            <button
              id={btnId}
              type="button"
              onClick={() => {
                if (!isOpen) track("FAQ Open", { question: f.q.slice(0, 80) });
                setOpen(isOpen ? -1 : i);
              }}
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              {f.q}
              <span><Icon name={isOpen ? "ph-minus" : "ph-plus"} size={20} /></span>
            </button>
            {/* Always in the HTML (svasamm#159): an assistant that runs no script reads the answers too. */}
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>{withLinks(f.a)}</div>
          </div>
        );
      })}
    </div>
  );
}
