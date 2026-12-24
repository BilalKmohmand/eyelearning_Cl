import type { MetadataRoute } from "next";
import { GUIDES, guidePath } from "@/lib/guides";
import { PROGRAM_PAGES } from "@/lib/programs";
import { SITE } from "@/lib/site";
import { TOWNS, townPath } from "@/lib/towns";

const lastModified = new Date("2026-12-24");

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/math-tutoring-hicksville/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/english-tutoring-hicksville/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/free-level-test/", priority: 0.9, changeFrequency: "monthly" },
    ...PROGRAM_PAGES.map((p) => ({ path: `/${p.slug}/`, priority: 0.85, changeFrequency: "monthly" as const })),
    { path: "/areas-we-serve/", priority: 0.8, changeFrequency: "monthly" },
    ...TOWNS.map((t) => ({ path: townPath(t.slug), priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/parent-guides/", priority: 0.7, changeFrequency: "weekly" },
    ...GUIDES.map((g) => ({ path: guidePath(g.slug), priority: 0.6, changeFrequency: "monthly" as const })),
    { path: "/faq/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy/", priority: 0.2, changeFrequency: "yearly" },
  ];

  return entries.map((e) => ({
    url: `${SITE.url}${e.path}`,
    lastModified,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}
