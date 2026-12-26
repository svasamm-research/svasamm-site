// The pages this release changes, and the day it goes live: their lastmod in the sitemap (svasamm#139).
// Google recrawls a resubmitted page only if its date moved; on 26 Dec 2026 /pricing had new prices and an October date.
// Replace BOTH for each release, from web-dev: python3 tools/seo_release.py OLD_OUT NEW_OUT --date <day>
// (it compares the live build with this one and fails while a changed page's date is older than the day).
// This release's day and list move down to BEFORE_* when the next one starts, so no page's date goes backwards.
export const RELEASE_DAY = "2026-12-28"; // v0.23.0
export const RELEASE_CHANGED = new Set([
  "/",
  "/pricing",
  "/pricing/features",
  "/pages/flour-mill-software.html",
  "/pages/dal-mill-software.html",
  "/pages/oil-mill-software.html",
  "/pages/poha-mill-software.html",
  "/pages/flour-dal-oil-mill-software.html",
  "/pages/dal-mill-business.html",
  "/pages/oil-mill-business.html",
  "/pages/poha-mill-business.html",
  "/pages/flour-mill-business.html",
  "/pages/india-compliance.html",
]);

// The release before this one, not in production when this one was built (v0.22.0): its pages keep their own day.
export const BEFORE_DAY = "2026-12-26";
export const BEFORE_CHANGED = new Set([
  "/pages/rice-mill-setup-cost.html",
  "/pages/dal-mill-business.html",
  "/pages/oil-mill-business.html",
  "/pages/rice-mill-machines.html",
  "/pages/weighbridge-software.html",
  "/pages/flour-dal-oil-mill-software.html",
  "/pages/flour-mill-business.html",
  "/pages/millingo.html",
  "/resources",
  "/pages/poha-mill-business.html",
  "/pages/rice-mill-software-price.html",
  "/pages/contact.html",
  "/pricing",
  "/pages/millingo-vs-samadhan.html",
  "/pages/erp-for-food-industry.html",
  "/pages/millingo-vs-dataman.html",
  "/pages/gunny-bags-cmr-state-by-state.html",
  "/pages/best-rice-mill-software.html",
  "/pages/physical-stock-verification.html",
  "/pages/punjab-release-order-paddy-allotment.html",
  "/pages/cmr-out-turn-shortfall-moisture.html",
  "/pages/up-paddy-procurement-cmr-2026-27.html",
  "/pages/frk-blending-cmr-records.html",
  "/pages/three-way-match-po-grn-bill.html",
  "/pages/vendor-rating-method.html",
  "/pages/rice-mill-software-odisha.html",
  "/pages/rice-mill-software-bihar.html",
  "/pages/punjab-custom-milling-policy-2026-27.html",
  "/pages/broken-rice-10-percent-cmr-improved-rice.html",
  "/pages/reorder-level-formula.html",
  "/pages/rice-mill-accounting-software.html",
]);
