// The drawing of "Follow one paper" (Mithun, 31 Dec 2026, svasamm#155): one lorry of 1,000 kg goes past five departments on
// one road. Each department stands open on its own floor; components/OnePaper.tsx moves the load and the paper past it.
import { DEPT } from "./departments.ts";
import { INK, iso, type SpotName } from "./iso.ts";
import { kit } from "./machines.ts";
import { plant, type Machine } from "./plant.ts";

const G = 4.5, ROAD_Y = 2.2;
/** Where the camera rests for each stop. */
export const restOf = (i: number) => iso(0, 0).P(i * G, 1.15);

export function road(stops: { d: SpotName; m: Machine }[]): string {
  const k = kit(0, 0), draw = plant(k), end = (stops.length - 1) * G;
  const way = k.box(-9, ROAD_Y - 0.6, -0.12, end + 18, 1.2, 0.1, "#ffffff") + k.line([[-9, ROAD_Y, 0], [end + 9, ROAD_Y, 0]], INK, 3, 'stroke-dasharray="16 16"');
  return way + stops.map(({ d, m }, i) => {
    const x = i * G, [tx, ty] = k.P(x + 1.36, 0.1, 0);
    const floor = k.box(x - 1.36, -1.36, -0.14, 2.72, 2.72, 0.14, "#ffffff"); // open from the start: no roof to lift (Mithun, 31 Dec 2026)
    return `<g data-m="${i}">${floor}${draw[m](x, 0)}<text x="${tx + 14}" y="${ty + 26}" class="op-name">${DEPT[d].name}</text></g>`;
  }).join("");
}

/** What stands on the road at each stop: the load, and at the end the bill. */
export function loads(): string {
  const k = kit(0, 0), y = ROAD_Y, W = "#ffffff";
  const pallet = k.box(-0.62, y - 0.42, 0, 1.24, 0.84, 0.1, "#e2b36b");
  const at: [number, number, number][] = [[-0.36, -0.14, 0.1], [0, -0.14, 0.1], [0.36, -0.14, 0.1], [-0.36, 0.2, 0.1], [0, 0.2, 0.1], [0.36, 0.2, 0.1], [-0.18, 0, 0.5], [0.2, 0, 0.5], [0, 0.05, 0.9]];
  const pile = (n: number) => pallet + at.slice(0, n).map(([a, b, z]) => k.bag(a, y + b, z)).join("");
  const bill = k.box(-0.5, y - 0.42, 0, 1, 0.84, 0.06, W) + [0.2, 0, -0.2].map((a) => k.line([[-0.34, y + a, 0.07], [0.3, y + a, 0.07]], INK, 3)).join("") + k.cyl(0.62, y + 0.15, 0, 0.2, 0.2, 0.32, "#ffc21a");
  const truck = `<g transform="translate(-14,-6)">${k.truck(-0.8, y - 0.35, "#2ed3a2")}</g>`;
  return [truck, pile(9) + k.bag(0.95, y + 0.2, 0, "#ff7a59"), pile(9), pile(4), bill].map((s, i) => `<g data-load="${i}">${s}</g>`).join("");
}
