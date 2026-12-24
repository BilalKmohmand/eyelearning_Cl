import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * 301-redirect every URL from the old Eye Level corporate-platform site
 * (/US/…/*.do, /Singapore/…, /Malaysia/…, /Global/…) to the matching page,
 * always dropping the old ?lang=&country= query so Google sees one clean URL.
 */
const LEGACY_RULES: [RegExp, string][] = [
  [/^\/US\/programs\/math/i, "/math-tutoring-hicksville/"],
  [/^\/US\/programs\/english/i, "/english-tutoring-hicksville/"],
  [/^\/US\/programs\/summit/i, "/high-school-math-tutoring-hicksville/"],
  [/^\/US\/programs/i, "/learning-center-hicksville/"],
  [/^\/US\/customer\/contact/i, "/contact/"],
  [/^\/US\/footer\/faq/i, "/faq/"],
  [/^\/US\/footer\/getPrivacyPolicy/i, "/privacy/"],
  [/^\/US\/resources\/blog/i, "/parent-guides/"],
  [/^\/US\/center/i, "/contact/"],
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const match = LEGACY_RULES.find(([re]) => re.test(pathname));
  // Build from a plain URL so the trailing slash is kept (one redirect hop).
  const url = new URL(match ? match[1] : "/", request.url);
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: ["/US/:path*", "/Singapore/:path*", "/Malaysia/:path*", "/Global/:path*"],
};
