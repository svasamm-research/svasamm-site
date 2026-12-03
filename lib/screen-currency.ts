// Which currency render of a product screen a visitor sees (D12, 2 Dec 2026). A screen's `src`
// is the USD file; the others sit beside it as `<name>-<cur>.webp` and are listed in the
// screen's `currencies`. Pure functions, so the rule is testable without a browser.
import { SCREEN_VERSIONS } from "@/lib/screen-versions";

/** `/screens/<file>.webp?v=<content hash>`. The hash changes when the file does, so a browser or CDN
 * never shows an older render kept under the same name (the Lucoze bed board, 2 Dec 2026). */
export function screenUrl(file: string): string {
  const v = SCREEN_VERSIONS[file];
  return v ? `/screens/${file}.webp?v=${v}` : `/screens/${file}.webp`;
}

export type ScreenCurrency = "usd" | "aed" | "sar" | "sgd" | "gbp" | "inr";

const COUNTRY_CURRENCY: Record<string, ScreenCurrency> = {
  AE: "aed",
  SA: "sar",
  SG: "sgd",
  GB: "gbp",
  IN: "inr",
};

/** Currency for an ISO country code; USD for an unknown or missing country. */
export function currencyForCountry(country: string | null | undefined): ScreenCurrency {
  return (country && COUNTRY_CURRENCY[country]) || "usd";
}

/** The file for a currency: `/screens/x.webp?v=..` -> `/screens/x-aed.webp?v=<its own hash>`. USD is the file itself. */
export function screenSrcFor(src: string, currency: ScreenCurrency): string {
  if (currency === "usd") return src;
  const m = src.match(/^\/screens\/([a-z0-9-]+)\.webp(\?v=\w+)?$/);
  return m ? screenUrl(`${m[1]}-${currency}`) : src.replace(/\.webp(\?v=\w+)?$/, `-${currency}.webp`);
}

/** The file to show for a wanted currency, or the USD file when that render is not declared. */
export function pickScreenSrc(
  screen: { src: string; currencies?: string[] },
  wanted: ScreenCurrency,
): string {
  return wanted !== "usd" && screen.currencies?.includes(wanted)
    ? screenSrcFor(screen.src, wanted)
    : screen.src;
}
