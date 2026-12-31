// Writes public/art/*.svg from lib/iso.ts, so a small drawing on any page is a cached file and not page weight.
import { mkdirSync, writeFileSync } from "node:fs";
import { SPOTS, spotSvg, stripSvg } from "../lib/iso.ts";
mkdirSync("public/art", { recursive: true });
for (const id of SPOTS) writeFileSync(`public/art/${id}.svg`, spotSvg(id));
writeFileSync("public/art/factory.svg", stripSvg());
