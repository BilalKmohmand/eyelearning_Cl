import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageCta } from "@/components/PageCta";
import { HowItWorks, NapStrip, RelatedLinks, SimpleFaq } from "@/components/SeoBlocks";
import { resolveLinks } from "@/lib/links";
import { PROGRAM_BY_SLUG, PROGRAM_PAGES } from "@/lib/programs";
import { breadcrumbSchema, faqSchemaFrom, organizationSchema, serviceSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { TOWNS, townPath } from "@/lib/towns";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROGRAM_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = PROGRAM_BY_SLUG[slug];
  if (!page) return {};
  return buildPageMetadata({ path: `/${page.slug}/`, title: page.title, description: page.description });
}

const IMAGES = { hero: SITE.heroImage, math: SITE.mathImage, english: SITE.englishImage } as const;

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PROGRAM_BY_SLUG[slug];
  if (!page) notFound();
  const path = `/${page.slug}/`;

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: page.label, path },
          ]),
          serviceSchema({ name: page.h1, description: page.description, path, serviceType: page.serviceType }),
          faqSchemaFrom(page.faqs),
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: page.label }]} />

      <section className="bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="relative min-h-[300px] lg:min-h-full">
            <Image src={IMAGES[page.image]} alt={page.imageAlt} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="px-4 sm:px-8 lg:px-12 py-12 sm:py-16 flex flex-col justify-center bg-slate-50">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700 mb-3">{page.eyebrow}</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-5">{page.h1}</h1>
            {page.intro.map((p) => (
              <p key={p.slice(0, 24)} className="text-base text-slate-600 leading-relaxed mb-4 max-w-xl">{p}</p>
            ))}
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <Link href="/free-level-test/" className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm">
                Book Free Level Test
              </Link>
              <a href={`tel:${SITE.telephoneTel}`} className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-semibold text-sm">
                Call {SITE.telephone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">{section.heading}</h2>
              {section.body ? <p className="text-base text-slate-600 leading-relaxed mb-4">{section.body}</p> : null}
              {section.bullets ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm sm:text-base text-slate-700">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">Families come to us from across Nassau County</h2>
            <p className="text-sm text-slate-600 mb-4">
              Our Hicksville center is a short drive from these towns:
            </p>
            <ul className="flex flex-wrap gap-2">
              {TOWNS.map((t) => (
                <li key={t.slug}>
                  <Link href={townPath(t.slug)} className="inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-amber-400 hover:text-amber-800">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HowItWorks />
      <SimpleFaq items={page.faqs} />
      <RelatedLinks links={resolveLinks(page.related)} />
      <NapStrip />
      <PageCta tone="light" />
    </>
  );
}
