import type { Metadata } from "next";
import { PAGE_SEO, SITE, type PageKey } from "./site";

export type PageSeoInput = {
  path: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  type?: "website" | "article";
  publishedTime?: string;
};

/**
 * Builds full metadata for any page: self-referencing canonical, hreflang,
 * Open Graph, Twitter card, robots directives. Share image is a real
 * 1200×630 PNG (social platforms do not render SVG).
 */
const OG_IMAGE = {
  url: "/images/og-default.png",
  width: 1200,
  height: 630,
  alt: "Eye Level Learning Center of Hicksville — Math & English tutoring, Pre-K–12",
};

export function buildPageMetadata(seo: PageSeoInput): Metadata {
  const canonical = absoluteUrl(seo.path);
  const ogTitle = seo.ogTitle ?? seo.title;
  const ogDescription = seo.ogDescription ?? seo.description;

  return {
    title: seo.title,
    description: seo.description,
    metadataBase: new URL(SITE.url),
    alternates: {
      canonical,
      languages: {
        "en-US": canonical,
        "x-default": canonical,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: seo.type ?? "website",
      locale: "en_US",
      url: canonical,
      siteName: SITE.name,
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE],
      ...(seo.publishedTime ? { publishedTime: seo.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE.url],
    },
    other: {
      "theme-color": SITE.themeColor,
      "geo.region": "US-NY",
      "geo.placename": "Hicksville",
    },
  };
}

export function buildMetadata(page: PageKey): Metadata {
  return buildPageMetadata(PAGE_SEO[page]);
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalized}`;
}
