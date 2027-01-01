import { cover } from "@/lib/covers";

// A guide's drawing on its colour (lib/covers.ts). Decoration beside the title, so a card's has no alt words; the guide's own page says what it is.
export default function Cover({ slug, className = "", alt = "" }: { slug: string; className?: string; alt?: string }) {
  const c = cover(slug);
  // eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file
  return <span className={`cv ${className}`} style={{ background: c.ground }}><img src={c.src} alt={alt} width={400} height={345} loading="lazy" /></span>;
}
