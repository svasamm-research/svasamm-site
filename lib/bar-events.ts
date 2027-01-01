import { track } from "./track";

// The bars at the foot of the page (components/GuideBar.tsx, AbroadBar.tsx) count the same way.
export const send = (name: string, location: string) => track(name, { section: "bar", location });
