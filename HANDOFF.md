# Task 6 — Off-site SEO & GEO handoff checklist

## Google Business Profile
- [ ] Set the business name exactly to **Eye Level Learning Center of Hicksville**
- [ ] Category: tutoring center / educational services (primary tutoring-related category)
- [ ] Hours: Tue–Fri 3:00 PM–7:00 PM; Sat 10:00 AM–2:00 PM; Sun–Mon closed
- [ ] Website URL: `https://www.myeyelevelhicksville.com`
- [ ] Phone: `(516) 597-5300` · Address: `760 S Broadway, Hicksville, NY 11801`

## NAP consistency (name, address, telephone)
Update the same NAP on:
- [ ] YellowPages
- [ ] Yelp
- [ ] Foursquare
- [ ] Nextdoor
- [ ] Facebook — page URL is currently `facebook.com/eyelevelhicskville` (misspelled). Website now links to that live page; ask Meta/page admin to rename the username to **Hicksville** when possible and align name/address/phone
- [x] Website footer Instagram/Facebook updated to local Hicksville accounts (`@eyelevel_hicksville`, `eyelevelhicskville`)

## Search Console & analytics
- [x] GTM container `GTM-W837H2Z5` installed sitewide (head + body noscript)
- [x] GA4 Measurement ID `G-Q0Q9FD0KMQ` installed (gtag helper/config + `phone_click`, `book_level_test_click`, `generate_lead` / `consultation_submit` into dataLayer)
- [ ] In GTM, confirm GA4 Configuration tag uses `G-Q0Q9FD0KMQ` — if yes, remove the direct gtag config in code to prevent double counting
- [ ] Verify `https://www.myeyelevelhicksville.com` in Google Search Console (needs client verification code / DNS or HTML tag)
- [ ] Submit `https://www.myeyelevelhicksville.com/sitemap.xml` in Search Console after verification
- [ ] In GA4 Admin → Events, mark `generate_lead`, `phone_click`, and `book_level_test_click` as key events / conversions

## Reviews routine
- [ ] Establish a routine for requesting customer reviews after successful consultations or progress milestones (no incentives that violate platform policies)

## Validate structured data
1. Open [Google Rich Results Test](https://search.google.com/test/rich-results)
2. Enter a live page URL (Home, FAQ, Math, English, Contact) or paste the page HTML
3. Confirm FAQ, Organization/LocalBusiness-related, Breadcrumb, and Service detections where expected; fix errors before launch
4. Cross-check with the [Schema Markup Validator](https://validator.schema.org/) by URL or JSON-LD paste
5. Re-test after any copy change that affects FAQ answers (schema text must match visible answers exactly)

## Indexing (added Dec 2026 SEO expansion)
- [ ] Google Search Console → add property `https://www.myeyelevelhicksville.com` → HTML tag method → put the `content` value in Vercel env `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` → redeploy → Verify
- [ ] Submit `sitemap.xml` (42 URLs), then URL Inspection → Request indexing for the home page, `/learning-center-hicksville/`, `/areas-we-serve/` and the top town pages
- [ ] Bing Webmaster Tools → import from Search Console (or `NEXT_PUBLIC_BING_SITE_VERIFICATION`)
- [ ] After every deploy: `npm run indexnow` (pings Bing/Yandex/IndexNow with every sitemap URL; key file is in `public/`)
- [ ] Google Business Profile: add all program names as Services and list the towns from `/areas-we-serve/` as service areas
