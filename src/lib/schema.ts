import { FAQ_ITEMS, SITE, type PageKey } from "./site";
import { absoluteUrl } from "./seo";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": SITE.businessId,
    name: SITE.name,
    alternateName: [
      SITE.shortName,
      "Eye Level Hicksville",
      "Eye Level Learning Center Hicksville",
    ],
    description:
      "Math and English learning center in Hicksville, NY for students from Pre-K through Grade 12. Free diagnostic level test, step-by-step curriculum, and one-to-one coaching.",
    url: SITE.url,
    logo: absoluteUrl(SITE.logoPath),
    image: [absoluteUrl(SITE.heroImage), absoluteUrl(SITE.mathImage), absoluteUrl(SITE.englishImage)],
    telephone: SITE.telephone,
    email: SITE.email,
    hasMap: SITE.mapDirectionsUrl,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.telephoneTel,
      contactType: "customer service",
      areaServed: "US-NY",
      availableLanguage: ["English"],
    },
    knowsAbout: [
      "Math tutoring",
      "English tutoring",
      "Reading tutoring",
      "Writing tutoring",
      "Phonics",
      "Reading comprehension",
      "Critical-thinking math",
      "Math enrichment",
      "Summit of Math",
      "Pre-K and kindergarten readiness",
      "After-school tutoring",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tutoring programs",
      itemListElement: [
        { name: "Eye Level Math", path: "/math-tutoring-hicksville/" },
        { name: "Eye Level English", path: "/english-tutoring-hicksville/" },
        { name: "Summit of Math", path: "/high-school-math-tutoring-hicksville/" },
        { name: "Reading tutoring", path: "/reading-tutoring-hicksville/" },
        { name: "Writing tutoring", path: "/writing-tutoring-hicksville/" },
        { name: "Pre-K & kindergarten learning", path: "/pre-k-kindergarten-tutoring-hicksville/" },
        { name: "Math enrichment", path: "/math-enrichment-hicksville/" },
        { name: "Free diagnostic level test", path: "/free-level-test/" },
      ].map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: p.name,
          url: absoluteUrl(p.path),
        },
      })),
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    openingHoursSpecification: SITE.hours.openingHoursSpecification,
    areaServed: SITE.serviceArea.map((town) => ({
      "@type": "City",
      name: `${town}, NY`,
    })),
    sameAs: [
      SITE.social.facebook,
      SITE.social.instagram,
      SITE.social.youtube,
      SITE.social.corporate,
    ],
    parentOrganization: {
      "@type": "Organization",
      name: SITE.legalParent,
    },
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${item.shortAnswer} ${item.detailedAnswer}`,
      },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: `${SITE.url}/`,
    inLanguage: "en-US",
    publisher: { "@id": SITE.businessId },
  };
}

export function faqSchemaFrom(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: absoluteUrl(opts.path),
    url: absoluteUrl(opts.path),
    datePublished: opts.datePublished,
    dateModified: opts.datePublished,
    image: absoluteUrl("/images/og-default.png"),
    inLanguage: "en-US",
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@id": SITE.businessId },
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    url: absoluteUrl(opts.path),
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
    },
    areaServed: (opts.areaServed ?? SITE.serviceArea).map((town) => ({
      "@type": "City",
      name: `${town}, NY`,
    })),
    provider: {
      "@id": SITE.businessId,
    },
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE.name}`,
    url: absoluteUrl("/contact/"),
    mainEntity: {
      "@id": SITE.businessId,
    },
  };
}

export function schemasForPage(page: PageKey): object[] {
  const base = [organizationSchema()];

  switch (page) {
    case "home":
      return [...base, websiteSchema(), faqPageSchema()];
    case "math":
      return [
        ...base,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Math Tutoring", path: "/math-tutoring-hicksville/" },
        ]),
        serviceSchema({
          name: "Math Tutoring in Hicksville",
          description:
            "Math tutoring covering basic arithmetic, critical-thinking math, and Summit of Math at Eye Level Learning Center of Hicksville.",
          path: "/math-tutoring-hicksville/",
          serviceType: "Math tutoring",
        }),
      ];
    case "english":
      return [
        ...base,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "English Tutoring", path: "/english-tutoring-hicksville/" },
        ]),
        serviceSchema({
          name: "English Tutoring in Hicksville",
          description:
            "Reading and writing tutoring in narrative, informational, opinion, and research forms at Eye Level Learning Center of Hicksville.",
          path: "/english-tutoring-hicksville/",
          serviceType: "English tutoring",
        }),
      ];
    case "levelTest":
      return [
        ...base,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Free Level Test", path: "/free-level-test/" },
        ]),
      ];
    case "faq":
      return [
        ...base,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Parent FAQ", path: "/faq/" },
        ]),
        faqPageSchema(),
      ];
    case "contact":
      return [
        ...base,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ]),
        contactPageSchema(),
      ];
    default:
      return base;
  }
}
