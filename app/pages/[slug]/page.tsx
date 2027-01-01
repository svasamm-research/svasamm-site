import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProductPage, { endOf } from "@/components/ProductPage";
import Ending from "@/components/Ending";
import ArticleView from "@/components/Article";
import SolutionsPage from "@/components/SolutionsPage";
import ContactPage from "@/components/ContactPage";
import AboutPage from "@/components/AboutPage";
import JsonLd from "@/components/JsonLd";
import { PRODUCT_BY_SLUG } from "@/lib/products";
import { ARTICLE_BY_SLUG } from "@/lib/article-registry";
import { CORE_BY_SLUG } from "@/lib/pages";
import { JOURNEY_BY_SLUG } from "@/lib/journeys";
import { MILL_PAGE_BY_SLUG } from "@/lib/mill-pages";
import MillStates from "@/components/MillStates";
import MillPage from "@/components/MillPage";
import { ONE } from "@/lib/site";
import JourneyView from "@/components/JourneyView";
import { isIndexed } from "@/lib/indexing";
import { fitTitle, fitDescription } from "@/lib/seo-fit";
import { GLOBAL_BY_INDIA_SLUG, hreflangFor } from "@/lib/global-pages";

// Dispatcher for the canonical /pages/*.html scheme. The [slug] segment includes the
// ".html" suffix (e.g. "millingo.html"). Routes products, articles, Solutions and Contact.
function journeyLd(j: (typeof JOURNEY_BY_SLUG)[string]): object[] {
  return [
    { "@context": "https://schema.org", "@type": "HowTo", name: j.title, description: j.seo.metaDescription,
      step: j.stages.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: `${s.does} ${s.rule}`, url: `${j.seo.canonical}#${s.id}` })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://svasamm.com/" },
      { "@type": "ListItem", position: 2, name: "Millingo - Rice Mill ERP", item: "https://svasamm.com/pages/millingo.html" },
      { "@type": "ListItem", position: 3, name: j.title, item: j.seo.canonical } ] },
  ];
}

function lookup(slug: string) {
  const product = PRODUCT_BY_SLUG[slug];
  const article = ARTICLE_BY_SLUG[slug];
  const core = CORE_BY_SLUG[slug];
  const journey = JOURNEY_BY_SLUG[slug];
  const mill = MILL_PAGE_BY_SLUG[slug];
  const seo = mill?.seo ?? product?.seo ?? article?.seo ?? core?.seo ?? (journey && { ...journey.seo, ogType: "article" as const });
  const jsonLd = mill?.jsonLd ?? product?.jsonLd ?? article?.jsonLd ?? core?.jsonLd ?? (journey && journeyLd(journey));
  return { product, article, core, journey, mill, seo, jsonLd };
}

export function generateStaticParams() {
  return [...Object.keys(PRODUCT_BY_SLUG), ...Object.keys(ARTICLE_BY_SLUG), ...Object.keys(CORE_BY_SLUG), ...Object.keys(JOURNEY_BY_SLUG), ...Object.keys(MILL_PAGE_BY_SLUG)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { seo } = lookup(slug);
  if (!seo) return {};
  return {
    title: { absolute: fitTitle(seo.metaTitle) }, // metaTitle carries the "| Svasamm" suffix; lib/seo-fit.ts
    description: fitDescription(seo.metaDescription),
    // 2 Dec 2026: ERP, HRMS, CRM and Service Desk pair with a worldwide page (hreflang, both ways).
    alternates: { canonical: seo.canonical, ...(GLOBAL_BY_INDIA_SLUG[slug] && { languages: hreflangFor(GLOBAL_BY_INDIA_SLUG[slug]) }) },
    robots: { index: isIndexed(slug), follow: true }, // lib/indexing.ts: live, but kept out of Google
    openGraph: {
      type: seo.ogType,
      title: seo.ogTitle ?? seo.metaTitle,
      description: seo.ogDescription ?? seo.metaDescription,
      url: seo.canonical,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Svasamm One: one system for the whole factory" }],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { product, article, core, journey, mill, jsonLd } = lookup(slug);
  if (!product && !article && !core && !journey && !mill) notFound();

  const active = core?.kind === "solutions" ? "solutions" : core?.kind === "contact" ? "contact" : core?.kind === "about" ? "about" : "products";

  return (
    <>
      {jsonLd && jsonLd.length > 0 && <JsonLd data={jsonLd} />}
      <SiteHeader active={active} />
      <main id="main" className="flex-1">
        {product && <ProductPage product={product} pin="inr" />}
        {product?.id === "millingo" && <MillStates />}
        {product && <Ending {...endOf(product)} />}
        {mill && <MillPage m={mill} />}
        {article && <ArticleView article={article} />}
        {journey && <JourneyView j={journey} fill={ONE[journey.product]?.fill ?? "var(--sv-brand)"} />}
        {core?.kind === "solutions" && <SolutionsPage />}
        {core?.kind === "contact" && <ContactPage />}
        {core?.kind === "about" && <AboutPage />}
      </main>
      <SiteFooter end={product || mill || core?.kind === "about" || core?.kind === "solutions" ? "none" : core?.kind === "contact" ? "road" : "lorry"} />
    </>
  );
}
