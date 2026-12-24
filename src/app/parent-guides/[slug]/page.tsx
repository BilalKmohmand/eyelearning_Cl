import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageCta } from "@/components/PageCta";
import { RelatedLinks } from "@/components/SeoBlocks";
import { GUIDE_BY_SLUG, GUIDES, guidePath } from "@/lib/guides";
import { resolveLinks } from "@/lib/links";
import { articleSchema, breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = GUIDE_BY_SLUG[(await params).slug];
  if (!guide) return {};
  return buildPageMetadata({
    path: guidePath(guide.slug),
    title: guide.title,
    description: guide.description,
    type: "article",
    publishedTime: guide.datePublished,
  });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = GUIDE_BY_SLUG[(await params).slug];
  if (!guide) notFound();
  const path = guidePath(guide.slug);
  const others = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Parent Guides", path: "/parent-guides/" },
            { name: guide.h1, path },
          ]),
          articleSchema({ headline: guide.h1, description: guide.description, path, datePublished: guide.datePublished }),
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Parent Guides", href: "/parent-guides/" }, { name: guide.h1 }]} />
      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700 mb-3">Parent guide · {guide.readMinutes} min read</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-4">{guide.h1}</h1>
          <p className="text-sm text-slate-500 mb-8">
            By {SITE.name} · <time dateTime={guide.datePublished}>{new Date(guide.datePublished + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
          </p>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-1">Quick answer</p>
            <p className="text-base text-slate-800 leading-relaxed">{guide.summary}</p>
          </div>
          {guide.sections.map((s) => (
            <section key={s.heading} className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p.slice(0, 24)} className="text-base text-slate-700 leading-relaxed mb-4">{p}</p>
              ))}
              {s.bullets ? (
                <ul className="list-disc pl-6 space-y-2 text-base text-slate-700">
                  {s.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">Want a clear starting point?</h2>
            <p className="text-sm text-slate-600 mb-4">
              Book a free diagnostic level test at {SITE.address.full}, or call {SITE.telephone}.
            </p>
            <Link href="/free-level-test/" className="inline-flex items-center min-h-[44px] px-5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm">
              Book Free Level Test
            </Link>
          </div>
        </div>
      </article>
      <RelatedLinks heading="Related programs" links={resolveLinks(guide.related)} />
      <RelatedLinks heading="More parent guides" links={others.map((g) => ({ label: g.h1, path: guidePath(g.slug) }))} />
      <PageCta tone="light" />
    </>
  );
}
