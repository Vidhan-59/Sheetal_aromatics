# Site audit: sheetalaromatics.com

**Date:** 13 Dec 2026 · **Branch:** `feat/nickel-spent-catalyst-and-audit` (merged into `main`) · **Status column:** the commit that fixed each item. Results and before/after scores: `docs/reports/REPORT.md`.

## How this was checked

- **Crawl:** local production build (`next build && next start`), every URL in `sitemap.xml` (125) plus `/image-credits`, the draft nickel page and a 404. For each page: status, title and description length, canonical, robots, H1 count, heading order, main-content word count, image alt text, JSON-LD parsing, Open Graph and Twitter tags, every internal link target (no redirects followed), click depth from the home page, and 135 external links.
- **Browser:** Playwright with the installed Chrome at 360, 390, 414, 768, 1024, 1280 and 1440 px on home, `/products`, `/products/metals`, a product page, `/request-a-quote` and `/contact`. It checked horizontal overflow, tap targets, input font size, whether the H1 and a CTA show above the fold, and console errors. It also tested the cookie banner and footer button by keyboard.
- **Lighthouse 12, mobile:** each page run three times; the median is shown. Lighthouse 13 can't run its SEO checks on Node 20, so version 12 was used.
- **Live site:** redirects and response headers on the production domain.

## What is already in good shape

No broken internal links. Every page is at most 3 clicks from the home page. Every page has one H1, a self-referencing canonical, a unique title and description, and Open Graph and Twitter tags. All JSON-LD parses, every image has alt text, there is no horizontal scrolling at any width and no console errors. Lighthouse accessibility scores 100 on all six pages tested. The http→https→www redirects and HSTS preload work, and security headers are set.

## Findings

Impact: H = 3, M = 2, L = 1. Effort: S = 1, M = 2, L = 3. Sorted by impact ÷ effort. Phase 3 fixes them in this order: tracking and conversion, bugs, SEO/AEO/GEO, UX, performance, polish.

| ID | Area | Page(s) | Problem | Evidence | Impact | Effort | Fix | Status |
|---|---|---|---|---|---|---|---|---|
| T2 | Tracking | — | No `/thank-you` page for Meta and GA4 conversions | Live `/thank-you` returns 404 | H | S | Add a noindex `/thank-you` page and send the form there after a successful submit | ✅ `4178908` |
| T3 | Tracking | All forms | UTM tags, `fbclid` and `gclid` are not captured | No code reads them; the enquiry email has no source | H | S | Save first- and last-touch values in a first-party cookie; send them as hidden fields and include them in the notification email | ✅ `4178908` |
| T7 | Legal | `/privacy-policy`, `/cookie-policy` | Neither policy names the Meta Pixel or Conversions API | The only "Meta" in either is WhatsApp | H | S | Name the Pixel, the Conversions API and the advertising-consent choice before the Pixel goes live | ✅ `4178908` |
| U1 | UX/CRO | All product pages, mobile | The H1 and hero CTAs sit below a 4:3 photo, so only the sticky bar is visible at first | H1 at 607–612 px on an 800 px screen (360–414 px wide) | H | S | On mobile, show the name, key facts and CTAs before the photo | ✅ `19163a4` |
| U2 | UX/a11y | Quote, contact and product forms | Inputs use 14 px text, so iOS zooms in when a field is tapped | 10–13 inputs under 16 px per form at every mobile width | H | S | Use 16 px text on mobile and 14 px from `sm` up | ✅ `4178908`, header search in the final commit |
| S1 | SEO | 5 categories, 7 industries, 7 guides, 12 products | 31 titles are over 60 characters | Longest is 76 chars (`/guides/diphenylacetonitrile-supplier-india`). Template pages add " \| Sheetal Aromatics" regardless of length; product titles are allowed up to 62 | H | S | Fix it in `pageMetadata()`: drop the brand suffix when the title would go over 60. Lower the product limit to 60 | ✅ `08dc28e` (31 → 0) |
| T4 | Tracking | Product pages, contact links | GA4 has no `view_item` event, and contact clicks have no shared `contact` event with a `method` | `components/analytics/analytics.tsx` sends `click_to_call`, `email_click` and `whatsapp_click` only | M | S | Add `view_item` and `contact` (method: whatsapp/phone/email); keep the existing events so current GA4 key events don't break | ✅ `4178908` |
| T5 | Tracking | Site-wide | Meta domain verification isn't supported | No `facebook-domain-verification` tag | M | S | Read `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` into `metadata.other` | ✅ `4178908` (needs the owner's value) |
| T6 | Security | Site-wide | The CSP doesn't allow Meta domains | Live `Content-Security-Policy-Report-Only` lists Google and Clarity only | M | S | Add `connect.facebook.net` and `www.facebook.com` to `next.config.mjs` alongside the Pixel | ✅ `4178908` |
| U3 | UX/CRO | Product pages, mobile | The sticky bar ignores which product is on screen: Quote goes to `/request-a-quote` and WhatsApp sends a generic message | `MobileQuoteBar` in `components/layout/site-header.tsx` | M | S | On product pages, Quote jumps to the pre-filled form and WhatsApp carries the product message | ✅ `19163a4` |
| U5 | CRO/trust | Product pages, `/request-a-quote` | No trust signals next to the CTAs | GST, IEC and "since 2005" appear only in the footer and about page | M | S | Add a short trust line from `siteConfig` (since 2005, GST and IEC numbers, COA/SDS on request). No response-time promise until the owner confirms one | ✅ `19163a4`, quote page `08dc28e` |
| S2 | SEO | 15 pages | Meta descriptions under 120 characters | `/faq` 108, `/products` 113, `/products/phase-transfer-catalysts` 112, 11 auto-generated product descriptions at 111–119 | M | S | Rewrite the three page descriptions to 140–158; make the product generator add a second line when it runs short | ✅ `08dc28e` (15 → 0) |
| S3 | Content | Home and quote-page meta, every product page, product FAQs | Incoterms disagree: 4 places say "EXW, FOB or CIF" while the FAQ, export page, guides and form say EXW/FOB/CFR/CIF | `app/page.tsx:30`, `app/request-a-quote/page.tsx:15`, `app/products/[category]/[slug]/page.tsx`, `lib/catalogue/content/index.ts` | M | S | One `incoterms` constant in `siteConfig`, used everywhere | ✅ `19163a4` |
| S10 | Content/safety | Sodium Metal, Selenium, Iodine cards and pages | Hazard information isn't shown where buyers scan (cards); Sodium Metal's UN 1428 only appears in the product table | `components/product/product-card.tsx` shows CAS and form only. ECHA classifications via PubChem: sodium H260 + H314 (Danger), selenium H301 + H331 + H373 (Danger), iodine H312 and others | M | S | Optional `hazard` line on cards and pages, from verified data only (the ECHA classifications above, the UN number on record) | ✅ `19163a4` |
| T1 | Tracking | Site-wide | No Meta Pixel, no Conversions API, and the cookie banner has no advertising option. **This blocks the Meta campaign** | No `fbq`; banner says "No advertising cookies" | H | M | Consent-gated Pixel (PageView on route changes; ViewContent, Lead, Contact); a `/api/meta-capi` route with hashed email/phone, fbp/fbc, IP and user agent, sharing an `event_id` with the browser Pixel; an "Accept advertising" choice in the banner; no-op without env vars | ✅ `4178908`. Live once the owner sets the Pixel ID and token |
| U4 | CRO | Ad landing pages | The quote form has 15 fields (specification, Incoterm, destination, packaging…), which is long for first-time ad visitors | `components/forms/quote-form-client.tsx` | M | M | A short mode (name, company, country, phone/WhatsApp, email, product, quantity, message) on the ad landing pages | ✅ `4178908` (compact mode), on product pages `19163a4` |
| S4 | SEO/AEO | `/request-a-quote` (131 words), `/industries` (141), `/contact` (163), `/products/metals` (209), other categories (247–391), `/guides` (301) | Thin main content | Crawl word counts (`<main>` text only) | M | M | Add useful facts: how quoting works, the documents provided, what to include, short FAQs. No filler | ✅ `08dc28e` |
| P1 | Performance | `/products` | 674 KB of HTML (62 KB gzipped), 386 KB of it the inline React payload; high Total Blocking Time on mobile | Byte breakdown of the built page; Lighthouse below | M | M | Send a lighter catalogue list (fewer card props and SVGs) to cut the payload; measure again | ⏸ Backlog: kept all cards server-rendered (crawlable catalogue); 62 KB gzipped |
| A2 | Accessibility | Site-wide | Small tap targets (breadcrumbs, footer and menu links, filter chips) | 33–122 non-inline controls under 24 px per page; 3–14 buttons under 44 px | M | M | Enlarge the hit areas of breadcrumb, footer and chip links (padding, not font size) | ✅ Partly, `08dc28e` + `19163a4` (breadcrumbs, footer, sticky bar); filter chips in the backlog |
| T8 | Operations | `/api/enquiry` | An enquiry is lost if the email fails on Vercel: the fallback log writes to a read-only filesystem | `lib/server/logger.ts`; README notes it | M | M | Owner decision: add a persistent store (e.g. Vercel KV or a Google Sheet). Backlog | ⏸ Backlog (owner decision on a lead store) |
| B1 | Bug | 404 page | Heading jumps from H1 to H3 | Crawl heading order | L | S | Use H2 | ✅ `08dc28e` |
| B2 | a11y/SEO | `/products/*`, `/private-label`, `/chemical-supplier-ahmedabad-gujarat` | Category links read "Metals3 products" in raw text (crawlers and some assistive tech); browsers show "Metals 3 products" | `textContent` vs `innerText` on category links | L | S | Add a real separator between name and count | ✅ `08dc28e` |
| S5 | Content | Selenium Metal Powder | The photo alt says "lustrous grey selenium metal pieces", but the product is listed as powder | `lib/catalogue/images.ts` | L | S | Alt text that says the photo shows the element, with the product supplied as powder | ✅ `08dc28e` |
| S11 | AEO | `/llms.txt` | No "How to request a quote" section | `lib/seo/llms.ts` | L | S | Add a short section (what to send, documents, terms) | ✅ `08dc28e` |
| B5 | Code | 3 files | 4 lint warnings | `npm run lint` | L | S | Fix or annotate | ✅ `08dc28e` (lint clean) |
| D1 | Dependencies | — | `npm audit`: zod < 4.6.6 (high; about oversized collections, and the enquiry schema has none) and postcss via next (moderate, build-time) | `npm audit --omit=dev` | L | M | Backlog: upgrade when a non-breaking release is available | ⏸ Backlog |
| S6 | SEO/entity | Organization schema, footer | `sameAs` lists only LinkedIn and Google Maps | `lib/site-config.ts` | M | S | **TODO(owner):** URLs of real profiles (Google Business Profile, IndiaMART, TradeIndia, Facebook, Instagram, YouTube). Never add ones that don't exist | Blocked |
| S7 | Schema | Product pages | Offers have no availability or areaServed | `productSchema()` | L | S | **TODO(owner):** availability and export countries; until then nothing is invented ("price on request" stays implicit) | Blocked |

### Performance (Lighthouse 12 mobile, median of 3, local production build)

| Page | Perf (3 runs) | A11y | Best pr. | SEO | LCP | TBT | CLS | LCP element |
|---|---|---|---|---|---|---|---|---|
| `/` | 82 (88/82/82) | 100 | 100 | 100 | 3.5 s | 350 ms | 0.033 | Hero paragraph |
| `/products` | 81 (90/80/81) | 100 | 100 | 100 | 4.7 s | 110 ms | 0 | Page intro text |
| `/products/metals` | 86 (87/86/79) | 100 | 100 | 100 | 3.8 s | 150 ms | 0 | First product card image (lazy-loaded) |
| `/products/metals/nickel-spent-catalyst` | 91 | 100 | 100 | 69* | 3.3 s | 90 ms | 0 | Hero image (800w) |
| `/request-a-quote` | 92 | 100 | 100 | 100 | 3.2 s | 90 ms | 0 | **Cookie-banner text** |
| `/products/aromatic-chemicals/benzyl-alcohol` | 93 (93/87/93) | 100 | 100 | 100 | 3.1 s | 40 ms | 0.004 | Hero image (800w) |

\* The draft is noindex on purpose (`is-crawlable` fails); it scores 100 once published.

Scores move by up to 10 points between runs on this machine, mostly through TBT, so before/after comparisons use the median of three. Real-user Core Web Vitals (Search Console / CrUX) should be the final judge once there is enough traffic.

| ID | Area | Page(s) | Problem | Evidence | Impact | Effort | Fix | Status |
|---|---|---|---|---|---|---|---|---|
| P2 | Performance | All six pages tested | Mobile lab LCP is 3.1–4.7 s (target < 2.5 s) | Table above | H | M | (a) Render the cookie banner in the server HTML and hide it before first paint when a choice is stored, so it never becomes a late LCP element. (b) Load the first category-card images eagerly with high priority. (c) Show the text block first on mobile product pages (U1), so the LCP is text that paints at FCP. (d) Measure the home and `/products` hero text after a–c; check font loading if still slow | 🟡 Partly: `4178908` (a), `19163a4` (b, c). LCP is now 3.0–3.9 s; `/products` 4.7 → 3.4 s. Font loading is in the docs/reports/REPORT.md backlog |

### Checked and not a problem (no change)

| Report | Finding |
|---|---|
| "No Meta Pixel, GA4 or analytics of any kind" | Partly true. GA4 (`G-Y9H1FPN5JL`) and Microsoft Clarity are installed, but load only after the visitor accepts cookies, so a crawler without consent sees no tags. The Meta Pixel really is missing (T1). |
| "Cookie settings in the footer is plain text" | Not reproduced. It's a `<button>`: reachable by keyboard, it reopens the banner, and no tracker loads after Decline. |
| `/image-credits` not in the sitemap | Intentional: the page is noindex. |
| Empty `next-size-adjust` meta tag | A normal Next.js font artefact. |
| 5 external links return 403 | RSC, doi.org→RSC, UNECE, IUPAC and ECHA block automated requests; the links work in a browser. |
| Redirects | `http://` → `https://` → `www` (two hops, kept for HSTS preload); trailing slash → none; `/quote` → `/request-a-quote`. |

## Meta Ads: what to advertise first (owner decision, 13 Dec 2026)

Nickel Spent Catalyst stays out of paid social and isn't set up as an ad landing page. In line with the growth plan (non-hazardous lines, domestic SME buyers), the three best first products are:

1. **Sodium Benzoate**: preservative for beverage, sauce, pickle and pharma-syrup makers. A large SME buyer base in the target clusters.
2. **Potassium Sorbate**: preservative for bakery, dairy, beverage and personal-care makers.
3. **Calcium Propionate**: mould inhibitor for bakeries; a clear, single use that makes a simple ad.

All three are not dangerous goods for transport, need no health claims, and already have the most complete pages in the catalogue: 4 FAQs each, forms, and hand-written titles and descriptions. Sorbitol 70% Solution is the alternate.

**TODO(owner), before the campaign starts:** confirm these are supplied and in which grades (open question 8 in the growth plan). Phase 3 makes these three pages work as ad landing pages: the H1, key facts and CTAs above the fold on mobile, the short form and product-specific WhatsApp.
