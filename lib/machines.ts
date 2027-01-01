// The machines of a flour, dal, oil and poha mill, and the guides' covers (Mithun, 31 Dec 2026, svasamm#154), drawn from
// the same boxes as the factory (lib/iso.ts). Our own drawings from start to finish: nothing traced, no licence.
// Used live by components/MillLine.tsx, and written to public/art by scripts/iso-art.mjs.
import { INK, U, iso, type Pt } from "./iso.ts";

const Y = "#ffc21a", R = "#ff7a59", G = "#2ed3a2", W = "#ffffff", B = "#8fb6fb", S = "#c9d6ea", JUTE = "#e2b36b";
export type MillId = "flour" | "dal" | "oil" | "poha";

export function kit(ox: number, oy: number) {
  const k = iso(ox, oy);
  const { P, poly, box, win, dot, shade } = k;
  const n = (v: number) => v.toFixed(1);
  const line = (a: Pt[], c = INK, w = 2.5, extra = "") => `<polyline points="${k.pts(a)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  /** A drum or cone standing on the floor: radius r0 below, r1 above. */
  const cyl = (x: number, y: number, z: number, r0: number, r1: number, h: number, c: string, top = c) => {
    const [a, b] = P(x, y, z), [, t] = P(x, y, z + h), rx = (r: number) => n(r * U * 1.2247), ry = (r: number) => n(r * U * 0.7071);
    const l = (r: number, s: number) => n(a + s * r * U * 1.2247);
    return `<path d="M${l(r1, -1)} ${n(t)}L${l(r0, -1)} ${n(b)}A${rx(r0)} ${ry(r0)} 0 0 0 ${l(r0, 1)} ${n(b)}L${l(r1, 1)} ${n(t)}Z" fill="${shade(c, 0.82)}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<ellipse cx="${n(a)}" cy="${n(t)}" rx="${rx(r1)}" ry="${ry(r1)}" fill="${top}" stroke="${INK}" stroke-width="2.5"/>`;
  };
  /** A heap of grain. */
  const heap = (x: number, y: number, z: number, r: number, h: number, c: string) => {
    const [a, b] = P(x, y, z), w = r * U * 1.2247, d = r * U * 0.7071, t = b - h * U;
    return `<path d="M${n(a - w)} ${n(b)}Q${n(a - w * 0.35)} ${n(t)} ${n(a)} ${n(t)}Q${n(a + w * 0.35)} ${n(t)} ${n(a + w)} ${n(b)}A${n(w)} ${n(d)} 0 0 1 ${n(a - w)} ${n(b)}Z" fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
      [[-0.3, 0.1], [0.1, -0.12], [0.32, 0.18], [-0.05, 0.3]].map(([i, j]) => `<circle cx="${n(a + i * w)}" cy="${n(b + j * d - h * U * 0.25)}" r="2.4" fill="${INK}" opacity=".35"/>`).join("");
  };
  /** A filled sack. */
  const bag = (x: number, y: number, z: number, c = JUTE) => {
    const [a, b] = P(x, y, z);
    return `<g stroke="${INK}" stroke-width="2.3" stroke-linejoin="round"><path d="M${n(a - 19)} ${n(b - 2)}q-5 -22 3 -37q16 -6 32 0q8 15 3 37q-19 9 -38 0z" fill="${c}"/><path d="M${n(a - 11)} ${n(b - 41)}l-5 -10q16 5 32 0l-5 10q-11 4 -22 0z" fill="${shade(c, 0.85)}"/></g>`;
  };
  // A wheel on a face: x faces the lower right, y the lower left. Its spokes turn (class mc-spin).
  const wheel = (face: "x" | "y", x: number, y: number, z: number, r: number, c: string) => {
    const [a, b] = P(x, y, z), m = face === "x" ? `${-0.866 * U} ${0.5 * U}` : `${0.866 * U} ${0.5 * U}`;
    return `<g transform="matrix(${m} 0 ${-U} ${n(a)} ${n(b)})"><circle r="${r}" fill="${c}" stroke="${INK}" stroke-width=".034"/><g class="mc-spin"><path d="M${-r * 0.72} 0H${r * 0.72}M0 ${-r * 0.72}V${r * 0.72}" stroke="${INK}" stroke-width=".045" stroke-linecap="round"/></g><circle r="${r * 0.2}" fill="${INK}"/></g>`;
  };
  /** A drum lying along x. */
  const drum = (x: number, y: number, z: number, r: number, len: number, c: string, rings = 0) => {
    const ring = (at: number) => Array.from({ length: 28 }, (_, i) => { const t = (i / 28) * 2 * Math.PI; return P(at, y + r * Math.cos(t), z + r * Math.sin(t)); });
    const all = [...ring(x), ...ring(x + len)].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const half = (l: [number, number][]) => { const h: [number, number][] = []; for (const p of l) { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (p[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (p[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(p); } return h.slice(0, -1); };
    const hull = [...half(all), ...half([...all].reverse())];
    const str = (l: [number, number][]) => l.map((p) => p.map(n).join()).join(" ");
    const arc = (at: number) => `<polyline points="${str(Array.from({ length: 15 }, (_, i) => { const t = -0.35 * Math.PI + (i / 14) * Math.PI; return P(at, y + r * Math.cos(t), z + r * Math.sin(t)); }))}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
    return `<polygon points="${str(hull)}" fill="${shade(c, 0.88)}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
      Array.from({ length: rings }, (_, i) => arc(x + (len * (i + 1)) / (rings + 1))).join("") + `<polygon points="${str(ring(x + len))}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`;
  };
  const drops = (x: number, y: number, z: number, c: string, cls = "mc-drop") => {
    const [a, b] = P(x, y, z);
    return [0, 1, 2].map((i) => `<path class="${cls}" style="animation-delay:${-i * 0.5}s" d="M${n(a)} ${n(b)}q-6 9 0 12q6 -3 0 -12z" fill="${c}" stroke="${INK}" stroke-width="1.8"/>`).join("");
  };
  const steam = (x: number, y: number, z: number) => [0, 1, 2].map((i) => dot(x, y, z, 11, 11, W, ` class="fx-puff" style="animation-delay:${-i}s" stroke="${INK}" stroke-width="1.5"`)).join("");
  const fire = (x: number, y: number, z: number) => {
    const [a, b] = P(x, y, z);
    return `<g class="mc-fire" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"><path d="M${n(a)} ${n(b)}q-17 -4 -12 -20q4 4 6 2q-2 -14 9 -22q0 11 8 15q3 -2 3 -6q12 20 -14 31z" fill="${R}"/><path d="M${n(a + 1)} ${n(b - 2)}q-9 -4 -4 -13q4 3 5 -3q9 9 -1 16z" fill="${Y}"/></g>`;
  };
  const hopper = (x: number, y: number, z: number, c: string, grain: string) => cyl(x, y, z, 0.14, 0.4, 0.42, c, grain);
  const legs = (x: number, y: number, a: number, b: number, h: number) => ([[x, y], [x + a, y], [x, y + b], [x + a, y + b]] as const).map(([i, j]) => line([[i, j, 0], [i, j, h]], INK, 5)).join("");
  const scale = (x: number, y: number) => box(x - 0.42, y - 0.42, 0, 0.84, 0.84, 0.1, S) + line([[x - 0.36, y - 0.36, 0.1], [x - 0.36, y - 0.36, 0.95]], INK, 6) + box(x - 0.56, y - 0.42, 0.9, 0.4, 0.12, 0.26, INK) + win(x - 0.5, y - 0.3, 0.96, 0.28, 0.13, G);
  const tin = (x: number, y: number, z: number) => box(x, y, z, 0.3, 0.3, 0.42, Y) + win(x + 0.05, y + 0.3, z + 0.1, 0.2, 0.18, W) + box(x + 0.1, y + 0.1, z + 0.42, 0.1, 0.1, 0.05, R);

  // Every machine stands centred on its tile.
  const m = {
    lorry: (grain: string) => (x: number, y: number) => k.truck(x - 0.75, y - 0.55, G) + heap(x - 0.25, y - 0.25, 0.78, 0.33, 0.3, grain) + bag(x - 0.45, y + 0.78, 0) + bag(x + 0.05, y + 0.85, 0) + k.man(x + 0.75, y + 0.72, W),
    // Cleaning: a sloping sieve in a frame, good grain to one side, stones to a tray.
    cleaner: (grain: string) => (x: number, y: number) => legs(x - 0.7, y - 0.4, 1.3, 0.8, 0.5) + box(x - 0.8, y - 0.5, 0.42, 1.5, 1, 0.42, B) + poly([[x - 0.68, y - 0.38, 0.85], [x + 0.58, y - 0.38, 0.85], [x + 0.58, y + 0.38, 0.85], [x - 0.68, y + 0.38, 0.85]], grain, 2) +
      [-0.4, -0.1, 0.2, 0.45].map((d) => line([[x + d, y - 0.38, 0.86], [x + d, y + 0.38, 0.86]], INK, 1.5)).join("") + wheel("y", x - 0.45, y + 0.5, 0.63, 0.15, Y) + hopper(x - 0.45, y - 0.1, 0.95, W, grain) + drops(x + 0.72, y + 0.2, 0.5, "#8a94a3") + heap(x + 0.88, y + 0.35, 0, 0.2, 0.18, "#8a94a3"),
    tank: (c: string, fill: string, wet: boolean) => (x: number, y: number) => cyl(x, y, 0, 0.62, 0.62, 1.25, c, fill) + [0.35, 0.85].map((z) => { const [a, b] = P(x, y, z); const w = 0.62 * U * 1.2247, d = 0.62 * U * 0.7071; return `<path d="M${n(a - w)} ${n(b)}A${n(w)} ${n(d)} 0 0 0 ${n(a + w)} ${n(b)}" fill="none" stroke="${INK}" stroke-width="2.2"/>`; }).join("") +
      (wet ? line([[x - 0.95, y - 0.2, 0], [x - 0.95, y - 0.2, 1.75], [x - 0.15, y - 0.2, 1.75], [x - 0.15, y - 0.2, 1.62]], INK, 11) + line([[x - 0.95, y - 0.2, 0], [x - 0.95, y - 0.2, 1.75], [x - 0.15, y - 0.2, 1.75], [x - 0.15, y - 0.2, 1.62]], B, 6) + drops(x - 0.15, y - 0.2, 1.55, B) : ""),
    // The roller mill: two rolls turning in the front, flour below.
    rolls: (grain: string, out: string) => (x: number, y: number) => box(x - 0.65, y - 0.5, 0, 1.3, 1, 1.05, R) + win(x - 0.52, y + 0.5, 0.42, 1.04, 0.5, "#fff3ee") + wheel("y", x - 0.24, y + 0.5, 0.67, 0.22, S) + wheel("y", x + 0.24, y + 0.5, 0.67, 0.22, S) + win(x - 0.2, y + 0.5, 0.05, 0.4, 0.24, INK) + hopper(x, y, 1.05, W, grain) + heap(x, y + 0.85, 0, 0.32, 0.22, out),
    // Resting: open bins under a clock.
    bins: (grain: string) => (x: number, y: number) => [[-0.75, -0.55], [0.05, -0.55], [-0.75, 0.2], [0.05, 0.2]].map(([a, b]) => box(x + a, y + b, 0, 0.66, 0.62, 0.5, S) + heap(x + a + 0.33, y + b + 0.31, 0.5, 0.24, 0.2, grain)).join("") + line([[x - 0.95, y - 0.75, 0], [x - 0.95, y - 0.75, 1.6]], INK, 6) + (() => { const [a, b] = P(x - 0.95, y - 0.75, 1.75); return `<circle cx="${n(a)}" cy="${n(b)}" r="25" fill="${W}" stroke="${INK}" stroke-width="3"/><path class="mc-hand" style="transform-origin:${n(a)}px ${n(b)}px" d="M${n(a)} ${n(b)}v-16" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M${n(a)} ${n(b)}h10" stroke="${R}" stroke-width="3.5" stroke-linecap="round"/>`; })(),
    // The splitter: an emery drum; husk flies up, dal falls.
    splitter: (grain: string, out: string) => (x: number, y: number) => legs(x - 0.6, y - 0.3, 1.2, 0.6, 0.5) + drum(x - 0.8, y, 0.75, 0.42, 1.5, G, 3) + wheel("x", x + 0.7, y, 0.75, 0.24, Y) + hopper(x - 0.45, y, 1.12, W, grain) + steam(x + 0.35, y, 1.25) + drops(x + 0.1, y + 0.45, 0.42, out) + heap(x + 0.15, y + 0.85, 0, 0.34, 0.24, out),
    kettle: (grain: string) => (x: number, y: number) => cyl(x, y, 0, 0.5, 0.5, 0.3, "#6b7689") + fire(x + 0.42, y + 0.46, 0.02) + cyl(x, y, 0.3, 0.62, 0.5, 0.85, R, grain) + steam(x, y, 1.3) + line([[x + 0.5, y - 0.1, 0.9], [x + 0.95, y - 0.1, 0.9], [x + 0.95, y - 0.1, 0]], INK, 8),
    // The oil press: a long screw barrel; oil drips into a tray, cake comes out of the end.
    expeller: (grain: string) => (x: number, y: number) => box(x - 0.9, y - 0.4, 0, 0.5, 0.8, 0.95, B) + wheel("y", x - 0.65, y + 0.4, 0.5, 0.2, Y) + box(x - 0.35, y - 0.32, 0, 1.0, 0.7, 0.16, Y) + drum(x - 0.4, y, 0.72, 0.27, 1.15, S, 6) + hopper(x - 0.2, y, 0.95, W, grain) + drops(x - 0.05, y + 0.28, 0.5, Y) + drops(x + 0.4, y + 0.28, 0.5, Y) + box(x + 0.78, y - 0.1, 0, 0.34, 0.34, 0.1, "#a5713a") + box(x + 0.8, y - 0.06, 0.1, 0.3, 0.3, 0.1, "#a5713a"),
    tins: () => (x: number, y: number) => cyl(x - 0.4, y - 0.4, 0, 0.42, 0.42, 1.15, S, Y) + line([[x + 0.02, y - 0.2, 0.4], [x + 0.32, y - 0.2, 0.4], [x + 0.32, y - 0.2, 0.62]], INK, 7) + tin(x + 0.2, y - 0.35, 0) + tin(x + 0.55, y - 0.35, 0) + tin(x - 0.25, y + 0.35, 0) + tin(x + 0.12, y + 0.35, 0) + tin(x + 0.5, y + 0.35, 0) + tin(x - 0.06, y + 0.35, 0.47) + tin(x + 0.3, y + 0.35, 0.47),
    roaster: (grain: string) => (x: number, y: number) => box(x - 0.8, y - 0.45, 0, 1.5, 0.9, 0.42, "#6b7689") + win(x - 0.55, y + 0.45, 0.06, 0.4, 0.28, INK) + win(x + 0.1, y + 0.45, 0.06, 0.4, 0.28, INK) + fire(x - 0.36, y + 0.5, 0.05) + fire(x + 0.29, y + 0.5, 0.05) + drum(x - 0.75, y, 0.85, 0.42, 1.4, R, 3) + wheel("x", x + 0.65, y, 0.85, 0.26, Y) + hopper(x - 0.5, y, 1.22, W, grain) + steam(x + 0.3, y, 1.4),
    // The flaker: one great wheel pressing the hot grain flat.
    flaker: (grain: string, out: string) => (x: number, y: number) => box(x - 0.65, y - 0.55, 0, 1.3, 0.7, 0.45, G) + box(x - 0.6, y - 0.55, 0.45, 0.3, 0.5, 0.95, G) + drum(x - 0.3, y - 0.2, 0.85, 0.52, 0.55, S) + wheel("x", x + 0.25, y - 0.2, 0.85, 0.42, Y) + hopper(x - 0.4, y - 0.3, 1.4, W, grain) + drops(x + 0.35, y + 0.25, 0.45, out) + heap(x + 0.3, y + 0.75, 0, 0.42, 0.26, out),
    pack: (c: string) => (x: number, y: number) => scale(x - 0.35, y - 0.3) + bag(x - 0.3, y - 0.22, 0.1, c) + bag(x + 0.5, y - 0.45, 0, c) + bag(x + 0.85, y - 0.1, 0, c) + bag(x + 0.55, y - 0.25, 0.42, c) + bag(x - 0.35, y + 0.75, 0, c) + bag(x + 0.05, y + 0.8, 0, c) + k.man(x + 0.65, y + 0.72, R),
    // For the guides' covers.
    sacks: (c: string) => (x: number, y: number) => [[-0.5, -0.5, 0], [0, -0.5, 0], [0.5, -0.5, 0], [-0.25, -0.45, 0.45], [0.25, -0.45, 0.45], [0, -0.42, 0.9], [-0.55, 0.3, 0], [-0.1, 0.35, 0], [-0.32, 0.36, 0.45]].map(([a, b, z]) => bag(x + a, y + b, z, c)).join("") + k.man(x + 0.65, y + 0.55, G),
    depot: () => (x: number, y: number) => box(x - 0.85, y - 0.7, 0, 1.7, 1.1, 0.8, W) + [0, 1, 2, 3].map((i) => box(x - 0.8 + i * 0.44, y + 0.38, 0, 0.14, 0.14, 0.8, Y)).join("") + poly([[x - 0.95, y + 0.55, 0.8], [x + 0.95, y + 0.55, 0.8], [x + 0.95, y - 0.12, 1.35], [x - 0.95, y - 0.12, 1.35]], R) + poly([[x + 0.95, y + 0.55, 0.8], [x + 0.95, y - 0.8, 0.8], [x + 0.95, y - 0.12, 1.35]], W) + line([[x - 0.1, y - 0.12, 1.35], [x - 0.1, y - 0.12, 2]], INK, 4) + poly([[x - 0.1, y - 0.12, 2], [x + 0.45, y - 0.12, 2], [x + 0.45, y - 0.12, 1.72], [x - 0.1, y - 0.12, 1.72]], G) + bag(x + 0.2, y + 0.95, 0) + bag(x + 0.6, y + 0.85, 0),
    bridge: (grain: string) => (x: number, y: number) => box(x - 1, y - 0.5, 0, 2, 0.95, 0.1, S) + `<g transform="translate(0,-8)">${k.truck(x - 0.8, y - 0.4, R)}${heap(x - 0.3, y - 0.1, 0.78, 0.33, 0.28, grain)}</g>` + box(x - 0.15, y + 0.72, 0, 0.62, 0.3, 0.55, INK) + win(x - 0.07, y + 1.02, 0.2, 0.46, 0.22, G),
    sheet: () => (x: number, y: number) => box(x - 0.65, y - 0.8, 0, 1.3, 1.6, 0.08, W) + poly([[x - 0.5, y - 0.65, 0.09], [x + 0.5, y - 0.65, 0.09], [x + 0.5, y - 0.4, 0.09], [x - 0.5, y - 0.4, 0.09]], "#1257c9", 2) + [-0.2, 0.02, 0.24].map((d, i) => line([[x - 0.48, y + d, 0.09], [x + [0.1, 0.25, 0][i], y + d, 0.09]], INK, 4)).join("") + poly([[x + 0.05, y + 0.42, 0.09], [x + 0.5, y + 0.42, 0.09], [x + 0.5, y + 0.64, 0.09], [x + 0.05, y + 0.64, 0.09]], Y, 2) + [0, 1, 2, 3, 4].map((i) => dot(x + 0.85, y + 0.55, 0.08 + i * 0.1, 22, 12, Y, ` stroke="${INK}" stroke-width="2.3"`)).join(""),
    calendar: () => (x: number, y: number) => box(x - 0.8, y - 0.1, 0, 1.6, 0.2, 1.5, W) + win(x - 0.8, y + 0.1, 1.15, 1.6, 0.35, R) + [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => win(x - 0.66 + c * 0.35, y + 0.1, 0.12 + r * 0.32, 0.25, 0.22, r === 1 && c === 2 ? Y : "#dbe8ff"))).join("") + k.man(x + 0.35, y + 0.85, G),
    // ⛔ Never a red cross on white: a protected emblem (Geneva Conventions Act, 1960).
    clinic: () => (x: number, y: number) => box(x - 0.7, y - 0.65, 0, 1.4, 1.2, 1.15, W) + win(x - 0.18, y + 0.55, 0, 0.36, 0.5, INK) + [[-0.58, 0.2], [0.3, 0.2], [-0.58, 0.72], [0.3, 0.72]].map(([a, z]) => win(x + a, y + 0.55, z, 0.26, 0.24, B)).join("") + box(x - 0.13, y - 0.2, 1.15, 0.26, 0.2, 0.75, "#1257c9") + box(x - 0.38, y - 0.2, 1.4, 0.76, 0.2, 0.25, "#1257c9") + k.man(x + 0.65, y + 0.85, G),
    school: () => (x: number, y: number) => box(x - 0.9, y - 0.5, 0, 1.8, 1, 0.75, Y) + [-0.78, -0.46, 0.22, 0.54].map((a) => win(x + a, y + 0.5, 0.25, 0.24, 0.28, W)).join("") + box(x - 0.3, y - 0.3, 0.75, 0.6, 0.6, 0.55, Y) + win(x - 0.12, y + 0.5, 0, 0.26, 0.45, INK) + dotClock(x, y) + poly([[x - 0.38, y + 0.38, 1.3], [x + 0.38, y + 0.38, 1.3], [x, y, 1.75]], R) + poly([[x + 0.38, y + 0.38, 1.3], [x + 0.38, y - 0.38, 1.3], [x, y, 1.75]], "#d9603f") + k.man(x - 0.35, y + 0.95, B) + k.man(x + 0.45, y + 0.9, R),
    plug: () => (x: number, y: number) => box(x - 0.85, y - 0.45, 0, 0.7, 0.8, 0.85, B) + box(x + 0.2, y - 0.35, 0, 0.65, 0.7, 0.55, G) + line([[x - 0.15, y + 0.1, 0.3], [x + 0.2, y + 0.1, 0.3]], INK, 12) + line([[x - 0.15, y + 0.1, 0.3], [x + 0.2, y + 0.1, 0.3]], Y, 6) + win(x - 0.72, y + 0.35, 0.5, 0.44, 0.2, W) + win(x - 0.72, y + 0.35, 0.2, 0.44, 0.16, Y) + win(x + 0.32, y + 0.35, 0.18, 0.4, 0.2, W) + k.man(x, y + 0.9, R),
    desk: () => (x: number, y: number) => box(x - 0.8, y - 0.35, 0, 1.6, 0.8, 0.5, JUTE) + box(x - 0.3, y - 0.15, 0.5, 0.75, 0.1, 0.55, INK) + win(x - 0.24, y - 0.05, 0.57, 0.63, 0.42, B) + k.man(x - 0.55, y - 0.5, G) + k.man(x + 0.5, y + 0.95, R) + (() => { const [a, b] = P(x + 0.35, y + 0.1, 1.55); return `<path d="M${n(a - 26)} ${n(b - 20)}h56q7 0 7 7v20q0 7-7 7h-34l-14 11v-11h-8q-7 0-7-7v-20q0-7 7-7z" fill="${Y}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${n(a - 18)} ${n(b - 6)}h40M${n(a - 18)} ${n(b + 4)}h26" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`; })(),
  };
  function dotClock(x: number, y: number) { const [a, b] = P(x, y + 0.3, 1.05); return `<circle cx="${n(a)}" cy="${n(b)}" r="13" fill="${W}" stroke="${INK}" stroke-width="2.3"/><path d="M${n(a)} ${n(b)}v-8M${n(a)} ${n(b)}h6" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>`; }
  return { ...k, m, bag, heap, line, tin, cyl, wheel, drum, drops, steam, fire, hopper, legs, scale };
}

const WHEAT = "#e8b04a", TUR = "#c98a3c", DAL = "#ffd24a", SEED = "#5b4030", PADDY = "#d9b44a", WHITE = "#fffdf5";
export type Draw = (x: number, y: number) => string;
/** Each mill's line: the lorry, then its four machines, in the order of `steps` in lib/mill-pages.ts. */
export function lineOf(id: MillId, k: ReturnType<typeof kit>): Draw[] {
  const m = k.m;
  return {
    flour: [m.lorry(WHEAT), m.cleaner(WHEAT), m.tank(B, WHEAT, true), m.rolls(WHEAT, WHITE), m.pack(WHITE)],
    dal: [m.lorry(TUR), m.cleaner(TUR), m.bins(TUR), m.splitter(TUR, DAL), m.pack(DAL)],
    oil: [m.lorry(SEED), m.cleaner(SEED), m.kettle(SEED), m.expeller(SEED), m.tins()],
    poha: [m.lorry(PADDY), m.tank(B, "#9cc7ff", true), m.roaster(PADDY), m.flaker(PADDY, WHITE), m.pack(WHITE)],
  }[id];
}
export const GAP = 3.1;
/** Where station i stands in the line's own drawing. */
export const spotOf = (i: number) => iso(0, 0).P(i * GAP, 0);

/** A mill's whole line on one belt, drawn round 0,0: components/MillLine.tsx moves the camera along it. */
export const millLine = (id: MillId): string => beltLine((k) => lineOf(id, k));

/** Any line of drawings on one belt: a mill's machines, or a process of lib/processes.ts. */
export function beltLine(draw: (k: ReturnType<typeof kit>) => Draw[]): string {
  const k = kit(0, 0), all = draw(k), end = (all.length - 1) * GAP;
  const belt = k.box(-0.2, -0.32, -0.16, end + 0.4, 0.64, 0.14, "#dbe8ff") + k.line([[-0.2, 0, 0], [end + 0.2, 0, 0]], INK, 2.5, 'stroke-dasharray="10 14" class="mc-belt"');
  const T = 1.22, tile = (x: number) => k.box(x - T, -T, -0.16, 2 * T, 2 * T, 0.16, "#ffffff");
  return belt + all.map((d, i) => `<g data-m="${i}">${tile(i * GAP)}${d(i * GAP, 0)}</g>`).join("");
}

/** One drawing alone on its tile: a mill's own machine, or a guide's cover. */
export function onTile(draw: (k: ReturnType<typeof kit>) => string, tile = "#2b6fe3"): string {
  const k = kit(200, 235);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 345">${k.box(-1.22, -1.22, -0.14, 2.44, 2.44, 0.14, tile)}${draw(k)}</svg>`;
}
export const COVERS: Record<string, (k: ReturnType<typeof kit>) => string> = {
  paddy: (k) => k.m.lorry(PADDY)(0, 0), cmr: (k) => k.m.depot()(0, 0), gunny: (k) => k.m.sacks(JUTE)(0, 0), weighbridge: (k) => k.m.bridge(PADDY)(0, 0),
  tax: (k) => k.m.sheet()(0, 0), payday: (k) => k.m.calendar()(0, 0), clinic: (k) => k.m.clinic()(0, 0), school: (k) => k.m.school()(0, 0),
  connect: (k) => k.m.plug()(0, 0), desk: (k) => k.m.desk()(0, 0), flour: (k) => k.m.rolls(WHEAT, WHITE)(0, 0), dal: (k) => k.m.splitter(TUR, DAL)(0, 0),
  oil: (k) => k.m.expeller(SEED)(0, 0), poha: (k) => k.m.flaker(PADDY, WHITE)(0, 0), cleaner: (k) => k.m.cleaner(PADDY)(0, 0), packing: (k) => k.m.pack(WHITE)(0, 0),
  stock: (k) => k.build.stores(0, 0), factory: (k) => k.build.production(0, 0), lab: (k) => k.build.quality(0, 0), dealer: (k) => k.build.dispatch(0, 0),
  shop: (k) => k.build.sales(0, 0), money: (k) => k.build.accounts(0, 0), team: (k) => k.build.people(0, 0),
};
