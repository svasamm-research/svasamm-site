// What differs per site. site.spec.ts, visual.spec.ts and static-server.mjs are the SAME
// files in svasamm-site, t4suite-site and lucoze-website — change them in all three.
export const SITE = {
  origin: "https://svasamm.com",
  built: "out",
  sitemaps: ["out/sitemap.xml"],
  // The approved-screenshot pages: home, the money page, the most-searched product
  // page, a legal page Play and Cashfree read, the form, and one industry page with its processes.
  keyPages: ["/", "/pricing", "/pages/millingo.html", "/refund-policy", "/pages/contact.html", "/steel-industry-erp-software"],
  forms: [{ path: "/pages/contact.html", form: "form", fields: ["cf-name", "cf-email", "cf-phone", "cf-company", "cf-product"] }],
  // Native <select>s render a pixel up or down between identical runs (seen 8 Oct 2026 on
  // the contact form, 401 px); masked so the tight 100-px allowance stays honest.
  mask: ["select"] as string[],
  // The factory drawings smoke, burn and spark inside their own SVG files, where a test cannot stop them (svasamm.spec.ts checks the drawings).
  hide: [`img[src*="/art/plant-"]`] as string[],
  // The home hero's product stage moves on when its progress line finishes (HeroStage.tsx).
  // With the line still, the stage stays on its first product, so the picture is repeatable.
  css: ".hs-fill{animation:none!important} .fx,.pl{--still:1} .en-lorry,.ml-day>div,.ml-plan-sheet svg{animation:none!important}",
};
