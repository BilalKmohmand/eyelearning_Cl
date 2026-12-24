import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageCta } from "@/components/PageCta";
import { GUIDES, guidePath } from "@/lib/guides";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/parent-guides/",
  title: "Parent Guides | Math & Reading Help Tips | Eye Level Hicksville",
  description:
    "Practical guides for Long Island parents: signs your child needs a tutor, choosing a learning center, math and reading help at home, and more.",
});

export default function GuidesIndex() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Parent Guides", path: "/parent-guides/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Parent Guides",
            url: absoluteUrl("/parent-guides/"),
            hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g.h1, url: absoluteUrl(guidePath(g.slug)) })),
          },
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Parent Guides" }]} />
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mb-5">Parent guides</h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mb-12">
            Plain-language answers to the questions Hicksville and Long Island parents ask us most about math, reading,
            writing, and choosing the right help.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={guidePath(g.slug)} className="block h-full rounded-xl border border-slate-200 p-6 hover:border-amber-400 transition-colors">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-2">{g.readMinutes} min read</p>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">{g.h1}</h2>
                  <p className="text-sm text-slate-600">{g.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PageCta tone="light" />
    </>
  );
}
