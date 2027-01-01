// Writes public/art/*.svg from lib/iso.ts, so a small drawing on any page is a cached file and not page weight.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { COVERS, kit, onTile } from "../lib/machines.ts";
import { plant, plantSvg } from "../lib/plant.ts";
import { HERO_ART } from "../lib/hero-art.ts";
import { PLANT } from "../lib/processes.ts";
import { SPOTS, spotSvg, stripSvg } from "../lib/iso.ts";
mkdirSync("public/art", { recursive: true });
for (const id of SPOTS) writeFileSync(`public/art/${id}.svg`, spotSvg(id));
mkdirSync("public/art/covers", { recursive: true });
for (const [id, draw] of Object.entries(COVERS)) writeFileSync(`public/art/covers/${id}.svg`, onTile(draw));
mkdirSync("public/art/one", { recursive: true });
// Read as text: lib/site.ts imports what plain Node cannot.
for (const [, art] of readFileSync("lib/site.ts", "utf8").matchAll(/group: "\w+", art: "(\w+)"/g)) writeFileSync(`public/art/one/${art}.svg`, onTile((k) => plant(k)[art](0, 0)));
writeFileSync("public/art/factory.svg", stripSvg());
for (const [slug, p] of Object.entries({ ...PLANT, ...HERO_ART })) writeFileSync(`public/art/plant-${slug}.svg`, plantSvg(p.hero, kit));
