// The mills we serve, once: the home page's "Which mill do you run?" cards and the "Other mills" row on each mill's
// page. Rice opens Millingo, which keeps the rice mill searches; the other four open their own page (lib/mill-pages.ts).
// Mithun, 26 Dec 2026: the home page speaks to agro processing mills in general, not to rice mills only.
export type Mill = { id: string; name: string; icon: string; line: string; ink: string; wash: string; href: string };

export const MILLS: Mill[] = [
  { id: "rice", name: "Rice mill", icon: "ph-grains", line: "Paddy in; rice, broken, bran and husk out. Government rice too, in every state that buys paddy.", ink: "#06635f", wash: "#e6f5f4", href: "/pages/millingo.html" },
  { id: "flour", name: "Flour mill", icon: "ph-package", line: "Wheat in; atta, maida, suji and bran out.", ink: "#8a5100", wash: "#fdf3e2", href: "/pages/flour-mill-software.html" },
  { id: "dal", name: "Dal mill", icon: "ph-bean", line: "Whole pulses in; dal, chuni and husk out.", ink: "#a33a1c", wash: "#fdece6", href: "/pages/dal-mill-software.html" },
  { id: "oil", name: "Oil mill", icon: "ph-drops", line: "Seed in; oil and cake out.", ink: "#6b5600", wash: "#fbf5d9", href: "/pages/oil-mill-software.html" },
  { id: "poha", name: "Poha mill", icon: "ph-bowl-food", line: "Paddy in; poha, bran and husk out.", ink: "#0d449e", wash: "#eff5ff", href: "/pages/poha-mill-software.html" },
];
