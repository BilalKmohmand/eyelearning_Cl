import { GUIDES, guidePath } from "./guides";
import { PROGRAM_PAGES } from "./programs";
import { TOWNS, townPath } from "./towns";

export type SiteLink = { label: string; path: string };

const CORE: Record<string, SiteLink> = {
  "math-tutoring-hicksville": { label: "Math Tutoring", path: "/math-tutoring-hicksville/" },
  "english-tutoring-hicksville": { label: "English Tutoring", path: "/english-tutoring-hicksville/" },
  "free-level-test": { label: "Free Level Test", path: "/free-level-test/" },
  faq: { label: "Parent FAQ", path: "/faq/" },
  contact: { label: "Contact & Directions", path: "/contact/" },
  "areas-we-serve": { label: "Areas We Serve", path: "/areas-we-serve/" },
  "parent-guides": { label: "Parent Guides", path: "/parent-guides/" },
};

const ALL: Record<string, SiteLink> = {
  ...CORE,
  ...Object.fromEntries(PROGRAM_PAGES.map((p) => [p.slug, { label: p.label, path: `/${p.slug}/` }])),
  ...Object.fromEntries(GUIDES.map((g) => [g.slug, { label: g.h1, path: guidePath(g.slug) }])),
  ...Object.fromEntries(TOWNS.map((t) => [t.slug, { label: `Tutoring in ${t.name}, NY`, path: townPath(t.slug) }])),
};

export function resolveLinks(slugs: string[]): SiteLink[] {
  return slugs.map((s) => ALL[s]).filter(Boolean);
}

/** Program pages shown in footer / hubs. */
export const PROGRAM_LINKS: SiteLink[] = [
  CORE["math-tutoring-hicksville"],
  CORE["english-tutoring-hicksville"],
  ...PROGRAM_PAGES.map((p) => ({ label: p.label, path: `/${p.slug}/` })),
];
