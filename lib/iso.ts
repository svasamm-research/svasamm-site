// The factory drawing (Mithun, 31 Dec 2026: "One system for the whole factory", direction A). Every building is worked
// out here from boxes on an isometric floor, so the home scene (components/Factory.tsx) and the small drawings in
// public/art/*.svg (after a change here: node scripts/iso-art.mjs, then commit them) are the same factory. No image editor, no licence.
export const INK = "#0b1b2b";
const Y = "#ffc21a", R = "#ff7a59", G = "#2ed3a2", W = "#ffffff", B = "#8fb6fb";
export const U = 78;
export type Pt = [number, number, number?];

export function iso(ox: number, oy: number) {
  const P = (x: number, y: number, z = 0): [number, number] => [ox + (x - y) * 0.866 * U, oy + (x + y) * 0.5 * U - z * U];
  const pts = (a: Pt[]) => a.map((p) => P(...(p as [number, number, number])).map((n) => n.toFixed(1)).join()).join(" ");
  const shade = (c: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
  const poly = (a: Pt[], f: string, w = 2.5) => `<polygon points="${pts(a)}" fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const box = (x: number, y: number, z: number, a: number, b: number, h: number, c: string) =>
    poly([[x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]], shade(c, 0.88)) +
    poly([[x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]], shade(c, 0.7)) +
    poly([[x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]], c);
  const win = (x: number, y: number, z: number, a: number, h: number, f: string) => poly([[x, y, z], [x + a, y, z], [x + a, y, z + h], [x, y, z + h]], f, 2);
  const dot = (x: number, y: number, z: number, rx: number, ry: number, f: string, extra = "") => {
    const p = P(x, y, z);
    return `<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${rx}" ry="${ry}" fill="${f}"${extra}/>`;
  };
  const truck = (x: number, y: number, c: string) =>
    box(x, y, 0.14, 1, 0.62, 0.62, c) + box(x + 1.04, y + 0.04, 0.14, 0.34, 0.54, 0.44, W) + win(x + 1.1, y + 0.58, 0.34, 0.22, 0.18, B) +
    [0.2, 0.8, 1.2].map((d) => dot(x + d, y + 0.63, 0.12, 9, 11, INK)).join("");
  const man = (x: number, y: number, c: string) => {
    const [a, b] = P(x, y);
    return `<g stroke="${INK}" stroke-width="2.2"><rect x="${a - 6}" y="${b - 26}" width="12" height="26" rx="5" fill="${c}"/><circle cx="${a}" cy="${b - 32}" r="7" fill="#c98a5e"/><path d="M${a - 9} ${b - 34}a9 8 0 0 1 18 0z" fill="${Y}"/></g>`;
  };
  const tile = (x: number, y: number, c: string) => poly([[x - 1.05, y - 1.05], [x + 1.05, y - 1.05], [x + 1.05, y + 1.05], [x - 1.05, y + 1.05]], c);

  const build: Record<string, (x: number, y: number) => string> = {
    sales: (x, y) => box(x - 0.6, y - 0.6, 0, 1.2, 1.2, 0.9, R) + win(x - 0.4, y + 0.6, 0, 0.35, 0.6, INK) + win(x + 0.08, y + 0.6, 0.25, 0.4, 0.4, W) + box(x - 0.7, y - 0.7, 0.9, 1.4, 1.4, 0.12, W),
    purchase: (x, y) => truck(x - 0.8, y - 0.35, G) + man(x + 0.2, y + 0.85, W),
    quality: (x, y) => {
      const [a, b] = P(x, y, 0.7);
      return box(x - 0.6, y - 0.5, 0, 1.2, 1, 0.7, W) + win(x - 0.45, y + 0.5, 0.2, 0.9, 0.32, B) +
        `<circle cx="${a}" cy="${b - 34}" r="25" fill="${G}" stroke="${INK}" stroke-width="3"/><path d="M${a - 11} ${b - 34}l8 9 15-18" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    },
    stores: (x, y) =>
      ([[-0.6, -0.6, 0], [0, -0.6, 0], [-0.6, 0, 0], [0, 0, 0], [-0.6, -0.6, 0.5], [0, -0.6, 0.5], [-0.6, 0, 0.5], [-0.6, -0.6, 1]] as const)
        .map(([a, b, c], i) => box(x + a, y + b, c, 0.56, 0.56, 0.48, [Y, R, B, Y, G, Y, R, B][i])).join("") + man(x + 0.75, y + 0.75, R),
    production: (x, y) =>
      [0, 1, 2].map((i) => dot(x - 0.55, y - 0.75, 2.05, 13, 13, W, ` class="fx-puff" style="animation-delay:${-i}s"`)).join("") +
      box(x - 0.75, y - 0.95, 0, 0.35, 0.35, 2, R) + box(x - 0.85, y - 0.55, 0, 1.7, 1.2, 0.85, Y) +
      [0, 1, 2].map((i) => {
        const l = x - 0.85 + i * 0.567, r = l + 0.567, f = y + 0.65, k = y - 0.55;
        return poly([[l, f, 0.85], [l, f, 1.25], [r, f, 0.85]], W) + poly([[l, f, 1.25], [r, f, 0.85], [r, k, 0.85], [l, k, 1.25]], B);
      }).join("") + [0, 1, 2].map((i) => win(x - 0.7 + i * 0.5, y + 0.65, 0.25, 0.34, 0.34, INK)).join(""),
    dispatch: (x, y) => truck(x - 0.8, y - 0.35, R) + box(x, y + 0.6, 0, 0.36, 0.36, 0.34, Y) + man(x + 0.75, y + 0.75, G),
    accounts: (x, y) => box(x - 0.6, y - 0.6, 0, 1.2, 1.2, 0.35, W) +
      ([[0, 5], [0.42, 8]] as const).map(([d, n]) => Array.from({ length: n }, (_, i) => dot(x - 0.2 + d * 0.6, y + 0.1 - d * 0.6, 0.4 + i * 0.1, 25, 13, Y, ` stroke="${INK}" stroke-width="2.3"`)).join("")).join(""),
    people: (x, y) => box(x - 0.75, y - 0.75, 0, 0.9, 0.5, 0.75, B) + win(x - 0.6, y - 0.25, 0.3, 0.6, 0.28, W) + man(x - 0.45, y + 0.35, R) + man(x + 0.15, y + 0.15, G) + man(x + 0.3, y + 0.75, W),
  };
  return { P, pts, poly, box, tile, build, win, dot, truck, man, shade };
}

// The road through the factory: the order's way from Sales to Accounts. `card` is what each department learns from it.
// ⛔ Every card is a thing the software does (platform v0.17.2, read 31 Dec 2026). Check the code before changing one.
/** A department's own colour, the ground it stands on in every drawing. Names and use: lib/departments.ts. */
export const DEPT_COLOR = { sales: "#ffb7a5", purchase: "#9aeed3", quality: "#d9ccff", stores: "#c4d8ff", production: "#ffd96b", dispatch: "#ffcf9f", accounts: "#d5ee9f", people: "#ffc6dd" };
export const ROAD: { id: string; name: string; at: [number, number]; card: [string, string] }[] = [
  { id: "sales", name: "Sales", at: [0, 0], card: ["Order", "500 boxes for the 12th"] },
  { id: "purchase", name: "Purchase", at: [3, 0], card: ["Purchase order", "For what the store asked"] },
  { id: "quality", name: "Quality", at: [3, -3], card: ["Checked", "980 kg good, 20 kg not"] },
  { id: "stores", name: "Stores", at: [6, -3], card: ["Stock", "980 kg in, not 1,000"] },
  { id: "production", name: "Production", at: [6, -6], card: ["Batch made", "With what it cost"] },
  { id: "dispatch", name: "Dispatch", at: [9, -6], card: ["Sent and billed", "One challan, one invoice"] },
  { id: "accounts", name: "Accounts", at: [9, -9], card: ["In the books", "Nobody typed it again"] },
];

/** The whole scene, 1440 x 540: the road, the tiles and the buildings; the parts that move carry a data attribute. */
export function scene(labels = true): string {
  const { P, pts, tile, build } = iso(112, 286);
  const line = (w: number, c: string, extra = "") => `<polyline points="${pts(ROAD.map((r) => r.at))}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
  let h = `<g transform="translate(0,14)">${line(40, "#0a3a8c")}</g>${line(40, INK)}${line(33, "#dbe8ff")}${line(3, "#5c92f2", 'stroke-dasharray="12 14" data-belt=""')}`;
  h += ROAD.map((r) => tile(...r.at, DEPT_COLOR[r.id as keyof typeof DEPT_COLOR])).join("") + '<g data-parcel=""></g>';
  h += ROAD.map((r, i) => ({ r, i })).sort((a, b) => a.r.at[0] + a.r.at[1] - b.r.at[0] - b.r.at[1]).map(({ r, i }) => {
    const [x, y] = P(...r.at);
    return `<g class="fx-st" data-st="${i}">${build[r.id](...r.at)}</g>` + (labels ? `<text class="fx-lb" x="${x.toFixed(1)}" y="${(y + 106).toFixed(1)}" text-anchor="middle">${r.name}</text>` : "");
  }).join("");
  return h;
}

/** Where a department stands in the 1440 x 540 scene. */
export const stand = (i: number) => iso(112, 286).P(...ROAD[i].at);
/** The parcel between two departments, t in 0..6. */
export function parcel(t: number): string {
  const i = Math.min(Math.floor(t), 6), f = Math.min(1, Math.max(0, (t - i - 0.5) * 2)), e = f * f * (3 - 2 * f);
  const a = ROAD[i].at, b = ROAD[Math.min(i + 1, 6)].at;
  return iso(112, 286).box(a[0] + (b[0] - a[0]) * e - 0.2, a[1] + (b[1] - a[1]) * e - 0.2, 0.05, 0.4, 0.4, 0.36, "#ffc21a");
}

export const SPOTS = ["sales", "purchase", "quality", "stores", "production", "dispatch", "accounts", "people"] as const;
export type SpotName = (typeof SPOTS)[number];
/** One building on its tile, as a file of its own. */
export function spotSvg(id: SpotName): string {
  const k = iso(150, 200);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 292">${k.tile(0, 0, DEPT_COLOR[id])}${k.build[id](0, 0)}</svg>`;
}
export const stripSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 92 1440 410">${scene(false)}</svg>`;
