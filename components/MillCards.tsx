import Link from "next/link";
import { Icon } from "./Icon";
import type { Mill } from "@/lib/mills";

// The mills as cards (lib/mills.ts): on the home page, and as "Other mills" on each mill's page.
export default function MillCards({ mills }: { mills: Mill[] }) {
  return (
    <div className="ml-g" style={{ "--n": mills.length } as React.CSSProperties}>
      {mills.map((m) => (
        <Link key={m.id} href={m.href} className="sv-card sv-card-i ml-mill" style={{ "--c": m.ink, "--w": m.wash } as React.CSSProperties} data-evt="Mill Click" data-evt-loc={m.id}>
          <span className="ml-ic"><Icon name={m.icon} size={24} /></span>
          <h3>{m.name}</h3>
          <p>{m.line}</p>
        </Link>
      ))}
    </div>
  );
}
