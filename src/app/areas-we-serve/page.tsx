import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageCta } from "@/components/PageCta";
import { NapStrip } from "@/components/SeoBlocks";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { TOWNS, townPath } from "@/lib/towns";

export const metadata = buildPageMetadata({
  path: "/areas-we-serve/",
  title: "Areas We Serve | Tutoring Near Hicksville, Long Island NY",
  description:
    "Eye Level Learning Center of Hicksville serves families in Plainview, Bethpage, Syosset, Jericho, Westbury, Levittown, Massapequa and more across Nassau County.",
});

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Areas We Serve", path: "/areas-we-serve/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Towns served by Eye Level Learning Center of Hicksville",
            itemListElement: TOWNS.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `Tutoring in ${t.name}, NY`,
              url: absoluteUrl(townPath(t.slug)),
            })),
          },
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Areas We Serve" }]} />
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700 mb-3">Nassau County · Long Island</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-5 max-w-3xl">
            Math &amp; English tutoring near you on Long Island
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed mb-12">
            {SITE.name} is at {SITE.address.full}, in the center of Nassau County. Families from these towns come to us
            for Math and English tutoring from Pre-K through Grade 12. Choose your town for directions, school district
            details, and answers to local questions.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TOWNS.map((t) => (
              <li key={t.slug}>
                <Link href={townPath(t.slug)} className="block h-full rounded-xl border border-slate-200 bg-slate-50 p-5 hover:border-amber-400 hover:bg-white transition-colors">
                  <h2 className="text-lg font-bold text-slate-900 mb-1">Tutoring in {t.name}, NY</h2>
                  <p className="text-sm text-slate-600 mb-2">{t.districts}</p>
                  <p className="text-xs text-slate-500 capitalize">{t.direction}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <NapStrip />
      <PageCta tone="light" />
    </>
  );
}
