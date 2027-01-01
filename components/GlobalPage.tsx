import type { Metadata } from "next";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ProductPage, { endOf } from "./ProductPage";
import Ending from "./Ending";
import type { ScreenCurrency } from "@/lib/screen-currency";
import JsonLd from "./JsonLd";
import { GLOBAL_PRODUCT_BY_SLUG, hreflangFor, type GlobalSlug } from "@/lib/global-pages";
import { fitTitle, fitDescription } from "@/lib/seo-fit";

// A worldwide page (lib/global-pages.ts): the shared product body, its own title, canonical and
// hreflang pair (x-default and "en" here, "en-IN" on the India page).
export function globalMetadata(slug: GlobalSlug): Metadata {
  const { seo } = GLOBAL_PRODUCT_BY_SLUG[slug];
  return {
    title: { absolute: fitTitle(seo.metaTitle) },
    description: fitDescription(seo.metaDescription),
    alternates: { canonical: seo.canonical, languages: hreflangFor(slug) },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      title: seo.ogTitle ?? seo.metaTitle,
      description: seo.ogDescription ?? seo.metaDescription,
      url: seo.canonical,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Svasamm — business software for any country" }],
    },
  };
}

// A country page shows its own currency; the worldwide pages follow the visitor.
const COUNTRY_PIN: Partial<Record<GlobalSlug, ScreenCurrency>> = { ae: "aed", sa: "sar", sg: "sgd", uk: "gbp" };

export default function GlobalPage({ slug }: { slug: GlobalSlug }) {
  const product = GLOBAL_PRODUCT_BY_SLUG[slug];
  return (
    <>
      <JsonLd data={product.jsonLd} />
      <SiteHeader active="products" />
      <main id="main" className="flex-1">
        <ProductPage product={product} pin={COUNTRY_PIN[slug]} />
        <Ending {...endOf(product)} />
      </main>
      <SiteFooter end="none" />
    </>
  );
}
