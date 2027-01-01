import type { SpotName } from "@/lib/iso";

// One building of the factory beside a page's title (public/art, from lib/iso.ts). Decoration, so it has no alt words.
export default function Spot({ id, className = "" }: { id: SpotName; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file
  return <img src={`/art/${id}.svg`} alt="" width={300} height={292} className={`sv-spot ${className}`} />;
}
