import { DEPT } from "@/lib/departments";
import { STORIES } from "@/lib/home-stories";

// The other things that cross departments, each as one short chain (svasamm#155).
export default function MoreStories() {
  return (
    <div className="ms">
      {STORIES.map((s) => (
        <div key={s.when}>
          <h3>{s.when}</h3>
          <ol>{s.steps.map(([d, w]) => (
            <li key={d} data-dept={d} style={{ "--c": DEPT[d].color } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, an SVG file */}
              <img src={`/art/${d}.svg`} alt="" width={300} height={292} loading="lazy" />
              <span><b>{DEPT[d].name}</b> {w}</span>
            </li>
          ))}</ol>
        </div>
      ))}
    </div>
  );
}
