import type { Product } from "../types";
import type { CC, Guide } from "./kit";
import { AE_GUIDES, AE_SELL } from "./ae";
import { SA_GUIDES, SA_SELL } from "./sa";
import { SG_GUIDES, SG_SELL } from "./sg";
import { UK_GUIDES, UK_SELL } from "./uk";

export const SELL: Record<CC, Product[]> = { ae: AE_SELL, sa: SA_SELL, sg: SG_SELL, uk: UK_SELL };
export const GUIDES: Record<CC, Guide[]> = { ae: AE_GUIDES, sa: SA_GUIDES, sg: SG_GUIDES, uk: UK_GUIDES };
const last = (url: string) => url.slice(url.lastIndexOf("/") + 1);
export const slugsOf = (cc: CC) => [...SELL[cc].map((s) => last(s.seo.canonical)), ...GUIDES[cc].map((g) => g.slug)];
export const sellOf = (cc: CC, slug: string) => SELL[cc].find((s) => last(s.seo.canonical) === slug);
export const guideOf = (cc: CC, slug: string) => GUIDES[cc].find((g) => g.slug === slug);
/** Every page of every folder, for the sitemap: the folder's own first page is in lib/global-pages.ts. */
export const COUNTRY_PAGES = [...Object.values(SELL).flat().map((s) => s.seo.canonical), ...Object.values(GUIDES).flat().map((g) => `https://svasamm.com${g.path}`)];
