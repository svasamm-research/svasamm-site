// Alt text for the hero photos in public/hero/<slug>.webp. Kept by hand, beside the generated
// lib/heroes.ts (which lists only which slugs have a photo). Each line says what the picture
// SHOWS, in plain words; a photo that is removed loses its line here too.
export const HERO_ALTS: Record<string, string> = {
  "best-rice-mill-software": "Hand-drawn wireframes of software screens on paper",
  "crm-for-b2b-sales": "A hand drawing a Business Model diagram on a whiteboard",
  "crm-for-services-firms": "An empty boardroom with a long table and a screen on the wall",
  "custom-milled-rice-cmr-process": "Green paddy stalks growing in a field",
  "digital-healthcare": "Watercolour sketch of a clinic website laid out on several screens",
  "digital-schools": "Sketch of a school admissions web page on a desk",
  "dms-agri-farm-equipment-oem": "A tractor pulling a plough across a dusty golden field",
  "dms-automotive-aftermarket-oem": "Car bodies and robot arms on an assembly line in a factory hall",
  "dms-coding-marking-oem": "A laser marking head firing a spark onto a dark surface",
  "dms-electrical-electronics-oem": "Close-up of the moving parts inside an engine",
  "dms-hvac-equipment-oem": "Insulated pipes and a pressure gauge in a plant room",
  "dms-packaging-machinery-oem": "A packaging machine line inside a factory",
  "dms-pharma-medical-device-oem": "A stethoscope, pills and tablet strips on a white table",
  dms: "Warehouse racking stacked with boxes under bright lights",
  "erp-for-manufacturing": "Grey industrial pipework and valves",
  "erp-implementation-guide": "A hammer, pliers and other hand tools on a workbench",
  erp: "Glowing blue strands of light twisting across a dark background",
  "gst-for-rice-mills": "A laptop, calculator and phone showing charts on a desk",
  home: "A circuit-board brain beside blocks of coloured data",
  hrms: "A hand placing a wooden block onto a stack of blocks",
  "hrms-for-hospitals-clinics": "Hospital staff in scrubs and white coats walking down a bright corridor",
  "hrms-for-manufacturing": "Workers in blue uniforms along a factory production line",
  "itsm-fundamentals-guide": "A brass service bell marked Coffee on a table",
  millingo: "A rice mill with chimneys releasing steam under a hazy sky",
  "oem-distributor-management": "Close-up of printed text with the word Steps circled in green",
  "rice-mill-byproduct-accounting": "Close-up of golden rice husk and bran",
  "rice-mill-software-bihar": "Chhath festival offerings of fruit and lit lamps",
  "rice-mill-software-odisha": "A carved stone chariot wheel from the Konark temple",
  "rice-mill-software-price": "Blank paper price tags hanging from strings",
  "rice-mill-software-uttar-pradesh": "Boats on the Ganga in front of the Varanasi ghats",
  "rice-mill-software-west-bengal": "Hands shaping the face of a clay Durga idol",
  "rice-mill-yield-recovery": "Paddy spread out to dry on open ground, with workers raking it",
  "service-desk-for-internal-it": "A keyboard, a cup of coffee and a notebook on a white desk",
  "service-desk-for-msps": "A headset resting on a laptop keyboard",
  services: "Glass cubes with blue dots on a pale background",
};

/** Alt text for the hero photo of a page slug; empty only if the slug has no line above. */
export function heroAlt(slug: string): string {
  return HERO_ALTS[slug] ?? "";
}
