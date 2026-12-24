import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageCta } from "@/components/PageCta";
import { HowItWorks, NapStrip, RelatedLinks, SimpleFaq } from "@/components/SeoBlocks";
import { PROGRAM_LINKS } from "@/lib/links";
import { breadcrumbSchema, faqSchemaFrom, organizationSchema, serviceSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { TOWN_BY_SLUG, TOWNS, townPath } from "@/lib/towns";

export const dynamicParams = false;

const PREFIX = "tutoring-";

export function generateStaticParams() {
  return TOWNS.map((t) => ({ town: `${PREFIX}${t.slug}` }));
}

function getTown(param: string) {
  return param.startsWith(PREFIX) ? TOWN_BY_SLUG[param.slice(PREFIX.length)] : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ town: string }> }): Promise<Metadata> {
  const town = getTown((await params).town);
  if (!town) return {};
  return buildPageMetadata({
    path: townPath(town.slug),
    title: `Tutoring & Learning Center for ${town.name}, NY | Math & English`,
    description: `Math & English tutoring for ${town.name}, NY families at Eye Level Learning Center of Hicksville, ${town.direction}. Pre-K–12. Free level test: ${SITE.telephone}.`,
    ogTitle: `Tutoring for ${town.name}, NY families — Eye Level Hicksville`,
  });
}

export default async function TownPage({ params }: { params: Promise<{ town: string }> }) {
  const town = getTown((await params).town);
  if (!town) notFound();
  const path = townPath(town.slug);
  const nearby = town.nearby.map((s) => TOWN_BY_SLUG[s]).filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Areas We Serve", path: "/areas-we-serve/" },
            { name: `${town.name}, NY`, path },
          ]),
          serviceSchema({
            name: `Math and English tutoring for ${town.name}, NY`,
            description: town.intro,
            path,
            serviceType: "Tutoring",
            areaServed: [town.name],
          }),
          faqSchemaFrom(town.faqs),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Areas We Serve", href: "/areas-we-serve/" },
          { name: `${town.name}, NY` },
        ]}
      />

      <section className="relative overflow-hidden bg-slate-900 text-white">
        <Image src={SITE.heroImage} alt={`Students from ${town.name}, NY learning at Eye Level Hicksville`} fill priority className="object-cover opacity-40" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/40" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300 mb-3">Serving {town.name}, NY</p>
          <h1 className="max-w-3xl text-3xl sm:text-5xl font-extrabold leading-tight mb-5">
            Math &amp; English tutoring for {town.name} families
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed mb-8">{town.intro}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/free-level-test/" className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold">
              Book Free Level Test
            </Link>
            <a href={`tel:${SITE.telephoneTel}`} className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10">
              Call {SITE.telephone}
            </a>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                A learning center close to {town.name}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-4">
                Eye Level Learning Center of Hicksville is {town.direction}, at {SITE.address.full}. We work with
                students from Pre-K through Grade 12 in Math and English, and many of our families come from {town.name}.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">{town.localFocus}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Getting here from {town.name}</h2>
              <p className="text-base text-slate-600 leading-relaxed mb-3">{town.gettingHere}</p>
              <a href={SITE.mapDirectionsUrl} rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
                Open directions in Google Maps →
              </a>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Programs for {town.name} students</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-slate-700">
                <li><Link className="font-semibold text-slate-900 hover:text-amber-700" href="/math-tutoring-hicksville/">Math tutoring</Link> — arithmetic, fractions, word problems</li>
                <li><Link className="font-semibold text-slate-900 hover:text-amber-700" href="/reading-tutoring-hicksville/">Reading tutoring</Link> — phonics, fluency, comprehension</li>
                <li><Link className="font-semibold text-slate-900 hover:text-amber-700" href="/writing-tutoring-hicksville/">Writing tutoring</Link> — four forms of writing</li>
                <li><Link className="font-semibold text-slate-900 hover:text-amber-700" href="/math-enrichment-hicksville/">Math enrichment</Link> — critical-thinking math</li>
                <li><Link className="font-semibold text-slate-900 hover:text-amber-700" href="/high-school-math-tutoring-hicksville/">Summit of Math</Link> — middle &amp; high school</li>
                <li><Link className="font-semibold text-slate-900 hover:text-amber-700" href="/pre-k-kindergarten-tutoring-hicksville/">Pre-K &amp; kindergarten</Link> — early learning</li>
              </ul>
            </div>
          </div>
          <aside className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">{town.name} at a glance</h2>
              <dl className="space-y-3 text-sm">
                <div><dt className="text-slate-500">School district</dt><dd className="font-semibold text-slate-900">{town.districts}</dd></div>
                <div><dt className="text-slate-500">Nearest Eye Level center</dt><dd className="font-semibold text-slate-900">{SITE.name}</dd></div>
                <div><dt className="text-slate-500">Address</dt><dd className="font-semibold text-slate-900">{SITE.address.full}</dd></div>
                <div><dt className="text-slate-500">Phone</dt><dd><a href={`tel:${SITE.telephoneTel}`} className="font-semibold text-amber-700">{SITE.telephoneDisplay}</a></dd></div>
                <div><dt className="text-slate-500">Grades</dt><dd className="font-semibold text-slate-900">{SITE.gradeRange}</dd></div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <HowItWorks />
      <SimpleFaq heading={`Questions from ${town.name} parents`} items={town.faqs} />
      <RelatedLinks
        heading="Nearby towns we also serve"
        links={nearby.map((t) => ({ label: `Tutoring in ${t.name}, NY`, path: townPath(t.slug) }))}
      />
      <RelatedLinks heading="Programs" links={PROGRAM_LINKS.slice(0, 8)} />
      <NapStrip />
      <PageCta tone="light" heading={`Ready to see where your ${town.name} student stands?`} />
    </>
  );
}
