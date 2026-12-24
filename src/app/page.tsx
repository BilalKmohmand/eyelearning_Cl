import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageCta } from "@/components/PageCta";
import { schemasForPage } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { PROGRAM_PAGES } from "@/lib/programs";
import { PARENT_REVIEWS, SITE } from "@/lib/site";
import { TOWNS, townPath } from "@/lib/towns";

export const metadata = buildMetadata("home");

const steps = [
  {
    title: "Free level test",
    body: "Your child sits for a calm diagnostic at 760 S Broadway so we can see what is solid and what still needs practice.",
  },
  {
    title: "Parent conversation",
    body: "We walk you through the results in plain language and show the booklet path that fits your child—not a one-size grade label.",
  },
  {
    title: "Steady weekly coaching",
    body: "Your child works step-by-step booklets with one-to-one coaching, then practices at home between visits.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={schemasForPage("home")} />

      {/* Full-bleed photo hero — brand + one CTA */}
      <section className="relative min-h-[78vh] flex items-end overflow-hidden bg-slate-900 text-white">
        <Image
          src={SITE.heroImage}
          alt="Students working on individualized booklets at Eye Level Learning Center of Hicksville"
          fill
          priority
          className="object-cover opacity-55"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-slate-900/30"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 pt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300 mb-4">
            Eye Level Learning Center of Hicksville
          </p>
          <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-white mb-5">
            Math &amp; English tutoring that meets your child where they are
          </h1>
          <p className="max-w-xl text-base sm:text-lg text-slate-200 leading-relaxed mb-8">
            Pre-K through Grade 12 in Hicksville, NY. Start with a free level
            test—then a clear plan you can understand.
          </p>
          <Link
            href="/free-level-test/"
            className="inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold text-base transition-colors shadow-lg shadow-amber-900/30"
          >
            Book Free Level Test
          </Link>
        </div>
      </section>

      {/* How it works strip */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              How it works for Hicksville families
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Three calm steps. No pressure to enroll on day one.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="relative pl-12 md:pl-0 md:pt-12">
                <span className="absolute left-0 top-0 md:left-0 md:top-0 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-amber-300 text-sm font-bold">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Two large program tiles */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">
            Two programs. One Hicksville center.
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Link
              href="/math-tutoring-hicksville/"
              className="group relative min-h-[300px] overflow-hidden rounded-none sm:rounded-2xl bg-slate-950 text-white"
            >
              <Image
                src={SITE.mathImage}
                alt="Child working through Eye Level Math booklets"
                fill
                className="object-cover opacity-45 transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-900/35"
                aria-hidden="true"
              />
              <div className="relative z-10 flex h-full min-h-[300px] flex-col justify-end p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300 mb-2">
                  Eye Level Math
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  From basic arithmetic to Summit of Math
                </h3>
                <p className="text-sm text-slate-100 max-w-md mb-4 leading-relaxed">
                  Calculation fluency plus critical-thinking problems, coached
                  one-to-one in small steps.
                </p>
                <span className="text-sm font-semibold text-amber-300 group-hover:underline">
                  Explore Math tutoring →
                </span>
              </div>
            </Link>

            <Link
              href="/english-tutoring-hicksville/"
              className="group relative min-h-[300px] overflow-hidden rounded-none sm:rounded-2xl bg-slate-950 text-white"
            >
              <Image
                src={SITE.englishImage}
                alt="Student practicing reading and writing at Eye Level Hicksville"
                fill
                className="object-cover opacity-45 transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-900/35"
                aria-hidden="true"
              />
              <div className="relative z-10 flex h-full min-h-[300px] flex-col justify-end p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300 mb-2">
                  Eye Level English
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  Reading plus four kinds of writing
                </h3>
                <p className="text-sm text-slate-100 max-w-md mb-4 leading-relaxed">
                  Narrative, informational, opinion, and research—so school
                  writing feels less scary at home.
                </p>
                <span className="text-sm font-semibold text-amber-300 group-hover:underline">
                  Explore English tutoring →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Learning center overview + every program (internal links) */}
      <section className="py-14 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700 mb-3">
              Learning center · Hicksville, Long Island
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              Hicksville&rsquo;s Math &amp; English learning center for every age
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              Eye Level Learning Center of Hicksville is a tutoring and learning
              center at 760 S Broadway serving Nassau County families. From
              Pre-K phonics and number sense to middle school essays and high
              school math, every child starts with a free diagnostic level test
              and a plan built around what they are ready for.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you are searching for a math tutor, a reading tutor,
              after-school tutoring, or enrichment for an advanced learner near
              Hicksville, our one-to-one coaching and step-by-step curriculum
              keep progress steady and visible.
            </p>
          </div>
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
            {PROGRAM_PAGES.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}/`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 hover:border-amber-400 hover:bg-white transition-colors"
                >
                  <span>{p.label}</span>
                  <span aria-hidden="true" className="text-amber-600">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Real Google parent reviews */}
      <section className="py-14 sm:py-16 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700 mb-3">
              Google reviews from Hicksville families
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Parents see the difference in confidence and skills
            </h2>
            <p className="text-sm text-slate-600">
              Excerpts from public Google reviews for Eye Level Learning Center
              of Hicksville.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PARENT_REVIEWS.map((review) => (
              <blockquote
                key={review.name}
                className="flex flex-col justify-between border border-slate-200 bg-slate-50 p-6 text-left"
              >
                <p className="text-sm text-slate-700 leading-relaxed mb-4">
                  “{review.quote}”
                </p>
                <footer className="text-sm font-semibold text-slate-900">
                  — {review.name}
                  <span className="block text-xs font-normal text-slate-500 mt-0.5">
                    Google review · Hicksville, NY
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href={SITE.social.googleReviews}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-semibold text-sm hover:bg-slate-50"
            >
              Read more on Google
            </a>
            <a
              href={SITE.social.instagram}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-amber-700 hover:underline"
            >
              Follow @eyelevel_hicksville
            </a>
          </div>
        </div>
      </section>

      {/* Hours + map */}
      <section className="py-14 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Visit us in Hicksville, NY
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We serve families from Hicksville and nearby Long Island towns:{" "}
              {TOWNS.map((t, i) => (
                <span key={t.slug}>
                  <Link href={townPath(t.slug)} className="text-slate-900 underline decoration-slate-300 underline-offset-2 hover:text-amber-700">
                    {t.name}
                  </Link>
                  {i < TOWNS.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
            <address className="not-italic text-slate-900 font-semibold">
              {SITE.address.full}
            </address>
            <a
              href={`tel:${SITE.telephoneTel}`}
              className="inline-flex text-amber-700 font-bold hover:underline"
            >
              {SITE.telephoneDisplay}
            </a>
            <ul className="text-sm text-slate-700 space-y-2 border-t border-slate-200 pt-4">
              {SITE.hours.lines.map((line) => (
                <li key={line.days} className="flex justify-between gap-4 max-w-sm">
                  <span className="font-medium">{line.days}</span>
                  <span>{line.hours}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact/"
              className="inline-flex text-sm font-semibold text-slate-900 underline underline-offset-4"
            >
              Directions &amp; contact details
            </Link>
          </div>
          <div className="min-h-[280px] overflow-hidden border border-slate-200 bg-slate-200">
            <iframe
              title="Map to Eye Level Learning Center of Hicksville"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-73.545%2C40.748%2C-73.515%2C40.768&amp;layer=mapnik&amp;marker=40.758%2C-73.530"
              className="w-full h-full min-h-[280px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <PageCta
        tone="dark"
        heading="Curious what level fits your child?"
        body="Book a free level test at Eye Level Learning Center of Hicksville, or call and we’ll find a time that works for your family."
      />
    </>
  );
}
