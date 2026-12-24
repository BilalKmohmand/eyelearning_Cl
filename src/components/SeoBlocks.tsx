import Link from "next/link";
import type { SiteLink } from "@/lib/links";
import { SITE } from "@/lib/site";

export function SimpleFaq({
  heading = "Questions parents ask",
  items,
}: {
  heading?: string;
  items: { question: string; answer: string }[];
}) {
  return (
    <section className="py-14 sm:py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">{heading}</h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {items.map((item) => (
            <details key={item.question} className="group py-5" open>
              <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-slate-900">
                <h3 className="text-base sm:text-lg">{item.question}</h3>
                <span aria-hidden="true" className="text-amber-600 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
              </summary>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedLinks({
  heading = "Related programs",
  links,
}: {
  heading?: string;
  links: SiteLink[];
}) {
  if (!links.length) return null;
  return (
    <section className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">{heading}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {links.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                className="flex items-center justify-between gap-3 h-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-amber-400 hover:text-amber-800 transition-colors"
              >
                <span>{link.label}</span>
                <span aria-hidden="true" className="text-amber-600">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NapStrip() {
  return (
    <section className="bg-slate-900 text-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">Address</p>
          <p className="text-white font-semibold">{SITE.name}</p>
          <p>{SITE.address.full}</p>
          <a href={SITE.mapDirectionsUrl} rel="noopener noreferrer" className="text-amber-300 hover:underline">Get directions</a>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">Phone</p>
          <a href={`tel:${SITE.telephoneTel}`} className="text-white font-semibold text-lg hover:underline">{SITE.telephoneDisplay}</a>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">Hours</p>
          {SITE.hours.lines.map((l) => (
            <p key={l.days}><span className="text-white">{l.days}:</span> {l.hours}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { title: "Free level test", body: "A calm diagnostic at 760 S Broadway shows what your child has mastered and where to start." },
    { title: "Parent conversation", body: "We explain the results in plain language and show the booklet path that fits your child." },
    { title: "Weekly one-to-one coaching", body: "Your child works step-by-step booklets with an instructor, plus short practice at home." },
  ];
  return (
    <section className="py-14 sm:py-16 bg-amber-50/60 border-y border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">How it works</h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-600 text-white text-sm font-bold">{i + 1}</span>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
