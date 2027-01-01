// The bars at the foot of the page (components/GuideBar.tsx, AbroadBar.tsx) count the same way.
export function send(name: string, location: string) {
  const p = { site: "svasamm.com", page: window.location.pathname, location };
  window.plausible?.(name, { props: p });
  window.gtag?.("event", name.toLowerCase().replace(/[^a-z0-9]+/g, "_"), p);
}
