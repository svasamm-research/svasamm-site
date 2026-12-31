"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { Screen } from "@/lib/site";
import { guessCountry } from "@/lib/timezone-country";
import { currencyForCountry, pickScreenSrc, type ScreenCurrency } from "@/lib/screen-currency";

// A product screen that follows the visitor's currency (D12). The HTML carries the USD file (or
// the pinned currency's file), so crawlers and the first paint never see a rupee on a worldwide
// page. After mount the src swaps to the time-zone guess's render, only when that render is
// declared in screen.currencies. width/height stay on the tag, so nothing shifts when it swaps.
// `pin` fixes the currency: a country page passes its own ("aed"), an India page "inr"; a pinned
// image never swaps.
export default function ScreenImage({
  screen,
  pin,
  alt,
  width,
  height,
  loading,
  style,
}: {
  screen: Screen;
  pin?: ScreenCurrency;
  alt?: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  style?: CSSProperties;
}) {
  const usd = screen.src;
  const [src, setSrc] = useState(() => (pin ? pickScreenSrc(screen, pin) : usd));

  useEffect(() => {
    if (pin) return;
    // Must run after mount: the server HTML is USD, the time zone is only known in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSrc(pickScreenSrc(screen, currencyForCountry(guessCountry())));
  }, [pin, screen]);

  // The phone's cut is in the same currency as the picture: ind-x-phone.webp, ind-x-phone-inr.webp.
  const shown = [...(screen.currencies ?? [])].find((c) => src === pickScreenSrc(screen, c as ScreenCurrency)) as ScreenCurrency | undefined;
  const phone = screen.phone && pickScreenSrc({ src: screen.phone, currencies: screen.currencies }, shown ?? "usd");

  const img = (
    // eslint-disable-next-line @next/next/no-img-element -- static export, images.unoptimized
    <img
      src={src}
      alt={alt ?? screen.caption}
      width={width}
      height={height}
      loading={loading}
      style={style}
      // A declared render that fails to load must never leave a broken picture: fall back to USD.
      onError={() => src !== usd && setSrc(usd)}
    />
  );
  // A phone gets its own cut where there is one; `display: contents` keeps the img laid out as before.
  return screen.phone ? (
    <picture style={{ display: "contents" }}>
      <source media="(max-width: 640px)" srcSet={phone} />
      {img}
    </picture>
  ) : (
    img
  );
}
