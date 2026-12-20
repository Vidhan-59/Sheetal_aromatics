# Report: Nickel Spent Catalyst, full-site audit and Meta Ads readiness

**13 Dec 2026** · Branch `feat/nickel-spent-catalyst-and-audit`, merged into `main` · Details per finding: [`docs/reports/AUDIT.md`](AUDIT.md) · Tracking set-up and testing: [`docs/TRACKING.md`](../TRACKING.md)

## 1. What changed

| Commit | What |
|---|---|
| `59a1f2d` | ESLint 9 + Next.js rules, so `npm run lint` actually runs (it was never installed). Now 0 problems. |
| `b68d120` | **Nickel Spent Catalyst** page (`/products/metals/nickel-spent-catalyst`): owner-supplied analysis (Ni 27.331%, ZnO 35.032%, SO₃ 20.835%, Al₂O₃ 10.427%), "not applicable (mixture)" instead of a CAS number, HS 2620 99 00 as commonly declared, Basel B1120 (A2030 if hazardous) and HOWM Rules 2016 buyer guidance, 7 H2 sections, 7 FAQs, captioned key-facts table, structured data as ItemPage + ChemicalSubstance (composition as text) + Offer with no price. Adds a draft mechanism for unpublished products. |
| `2005c48` | `docs/reports/AUDIT.md`: 30 findings from a crawl of all 125 URLs, browser checks at 7 widths, Lighthouse and live checks. |
| `4649777` | Nickel page **published** on the owner's go-ahead; photo of a real nickel catalyst (CC BY-SA, captioned as representative); Metals category copy and `docs/BUSINESS.md` updated. |
| `4178908` | **Meta Ads tracking**: consent choice Accept all / Analytics only / Decline; Meta Pixel (PageView, ViewContent, Contact, Lead) only after "Accept all"; Conversions API with shared event IDs (browser + server deduplicated; Lead sent by the server only after the enquiry email is delivered, with hashed email/phone/name); GA4 `view_item` and `contact`; UTM / fbclid / gclid on every enquiry email; `/thank-you` conversion page; Meta domain verification; CSP updated; cookie and privacy policies updated; compact form mode and 16 px inputs on phones; banner rendered with the page (no late pop-in). |
| `19163a4` | **Product pages as ad landing pages**: on phones the name, key facts and Quote / WhatsApp buttons come before the photo; trust points (since 2005, GST, IEC, COA/SDS); compact form; product-aware WhatsApp sticky bar; hazard lines for Sodium Metal, Selenium and Iodine (ECHA via PubChem); one Incoterms wording (EXW, FOB, CFR or CIF) everywhere. |
| `08dc28e` | **SEO / content / accessibility**: titles over 60 characters 31 → 0; descriptions outside 120–160 characters 15 → 0; "How quoting works" block and answer-first sections on thin pages (quote 131 → 301 words, contact 163 → 322, industries 141 → 414, Metals 209 → 456, guides 301 → 399); "How to request a quote" in llms.txt; Selenium alt text; 404 heading order; category link text; 24 px link targets; lint clean. |
| final commit | Header search 16 px on phones, nickel photo alt wording, `docs/reports/AUDIT.md` status column, this report, growth-plan status board. |

## 2. Before and after

### Crawl (125 → 126 sitemap URLs)

| Check | Before | After |
|---|---|---|
| Titles over 60 characters | 31 | 0 |
| Meta descriptions outside 120–160 | 15 | 0 |
| Pages under 300 words of main content | 8 | 0 |
| Broken internal links | 0 | 0 |
| Pages deeper than 3 clicks | 0 | 0 |
| JSON-LD blocks that fail to parse | 0 | 0 |
| Heading-order skips | 1 (404) | 0 |
| Pages without one H1 / self-canonical / OG tags | 0 | 0 |
| Lint problems | ESLint not installed | 0 |

### Lighthouse 12, mobile, median of three runs (local production build)

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 82 → 80 | 100 → 100 | 100 | 100 | 3.5 → 3.6 s | 350 → 380 ms | 0.033 |
| `/products` | 81 → **90** | 100 → 100 | 100 | 100 | 4.7 → **3.4 s** | 110 → 130 ms | 0 |
| `/products/metals` | 86 → 85 | 100 → 100 | 100 | 100 | 3.8 → **3.3 s** | 150 → 290 ms | 0 |
| `/products/metals/nickel-spent-catalyst` | 91 → 91 | 100 → 100 | 100 | 69* → **100** | 3.3 → 3.3 s | 90 → 70 ms | 0 |
| `/request-a-quote` | 92 → **94** | 100 → 100 | 100 | 100 | 3.2 → 3.0 s | 90 → 60 ms | 0 |
| `/products/aromatic-chemicals/benzyl-alcohol` | 93 → 87 | 100 → 100 | 100 | 100 | 3.1 → 3.9 s | 40 → 80 ms | 0.004 → 0.02 |
| Ad page: Sodium Benzoate | 87 | 100 | 100 | 100 | 3.9 s | 70 ms | 0.001 |
| Ad page: Potassium Sorbate | 92 | 100 | 100 | 100 | 3.2 s | 100 ms | 0 |
| Ad page: Calcium Propionate | 93 | 100 | 100 | 100 | 3.2 s | 70 ms | 0.001 |

\* Draft (noindex) at the time of the first run.

**What this says, plainly.** Accessibility, best practices and SEO are 100 everywhere. Performance moved within this machine's run-to-run noise (up to ±10 points) except `/products` (+9, LCP −1.3 s) and the quote page, where the cookie banner is no longer a late LCP element. **Lab LCP is still 3.0–3.9 s on mobile, above the 2.5 s target.** On product pages the text-first mobile layout (chosen so the buttons are above the fold) made the intro paragraph the LCP element, and Lighthouse times it after the web fonts load; on Benzyl Alcohol that reads as 3.1 → 3.9 s. Real visitors see the text at once in a fallback font, so the field value should be better than the lab one. Judge it in Search Console → Core Web Vitals once there is traffic. A font-loading change (fewer font files, or `display: "optional"`) is in the backlog to try next.

### Tracking (local end-to-end test with a fake Pixel ID, stubbed third-party scripts, Conversions API dry-run and an SMTP sink)

| Step | Result |
|---|---|
| Before consent | No Meta, GA or Clarity script loaded; banner offers Accept all / Analytics only / Decline |
| Accept all on an ad landing (`?utm_source=meta&…&fbclid=…`) | Pixel `init`, `PageView` and `ViewContent` in the browser, each mirrored to `/api/meta-capi` with the **same event ID**; GA4 `view_item` |
| WhatsApp click | Pixel `Contact` (method whatsapp) + server twin with the same ID; GA4 `contact` + `whatsapp_click` |
| Quote form (compact) | Redirect to `/thank-you?ref=SA-…` (noindex); Pixel `Lead` with ID `lead-01a9…`; server `Lead` with **the same ID**, SHA-256 email/phone/name matching an independent hash, `fbc` built from the fbclid; GA4 `generate_lead` |
| Team email | Shows "Source (first visit)" and "Source (this visit)": `meta / paid_social / preservatives_test · click id: fbclid · landed on …` |
| Decline | Zero tracker requests; banner stays hidden on reload |
| Email failure | No Lead sent (only delivered enquiries count) |

### Security

`.env.example` is the only env file in git; no tokens, keys or passwords in any commit on the branch; the live Resend key appears nowhere in git.

## 3. Owner checklist: everything still needed from you

- [ ] **Meta**: Pixel / dataset ID, Conversions API access token and domain-verification value → Vercel env vars → redeploy (steps in `docs/TRACKING.md`).
- [x] **Nickel Spent Catalyst photo**: your photo of the lot is live (13 Dec 2026). More angles, or one in a jumbo bag, are welcome.
- [ ] **Nickel Spent Catalyst facts**: physical form (the photo shows extruded pellets; confirm before we state it); packing; lot size; availability; origin process; moisture / loss on ignition (the 6.4% balance is by difference); sample policy; UN number and transport class from the SDS.
- [ ] **First Meta products**: confirm Sodium Benzoate, Potassium Sorbate and Calcium Propionate are supplied, and in which grades.
- [ ] **Profiles for `sameAs`**: URLs of real profiles only (Google Business Profile, IndiaMART, TradeIndia, Facebook, Instagram, YouTube).
- [ ] **Offers**: availability and named export countries, if you want them in structured data and on `/export`.
- [ ] **Response time**: if you want a reply-time promise next to the buttons (e.g. "within one working day"), confirm the figure; none is stated today.
- [ ] **Testimonials**: real customer quotes with permission, if any; none are invented.

## 4. Your next steps, in order

1. **Meta Business**: create or confirm the Business portfolio, the ad account and a Pixel / dataset; generate the Conversions API token; add `NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN` and `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` in Vercel and redeploy.
2. **Verify the domain** in Business Settings → Brand safety → Domains. If asked to configure web events, put **Lead** first.
3. **Test**: set `META_CAPI_TEST_EVENT_CODE`, redeploy, accept "Accept all" on the site, view a product, click WhatsApp, send a test enquiry; in Events Manager → Test events you should see PageView, ViewContent, Contact and Lead from Browser and Server, deduplicated. Remove the test code and redeploy.
4. **Custom conversion**: URL contains `/thank-you` → Lead (or optimise on the standard Lead event). In GA4 mark `generate_lead` (and `contact`) as key events.
5. **Search engines**: in Search Console submit `https://www.sheetalaromatics.com/sitemap.xml` and request indexing for `/products/metals/nickel-spent-catalyst`, `/products/metals` and the three ad products; Bing Webmaster Tools: import from Search Console. After deploy run `MSYS_NO_PATHCONV=1 npm run blog:indexnow -- /products/metals/nickel-spent-catalyst /products/metals`.
6. **Google Business Profile**: complete it, post weekly, add products, and send the profile URL for `sameAs`.
7. **Send the nickel facts and photo** from the checklist above.
8. **First Meta campaign** (B2B, non-hazardous lines only, per the growth plan):
   - Products: Sodium Benzoate, Potassium Sorbate, Calcium Propionate. Never Nickel Spent Catalyst, Sodium Metal, Selenium or Iodine.
   - Start with **Click-to-WhatsApp** (₹100/day, the plan's test) to domestic SME buyers in Ahmedabad, Vadodara, Ankleshwar/Bharuch, Surat, Vapi, Mumbai/Thane and Hyderabad (+25 km); age 25–60; Advantage+ audience with food processing, bakery, beverage, cosmetics and pharmaceutical interests.
   - A/B test a **website-conversion** ad set to the product page (optimising on Lead) against a **Lead form (instant form)** ad set once the Pixel has a few Leads.
   - 3–5 creatives: a real photo of packed drums or bags; a simple card per product (name, E-number, "Supplier since 2005 · GST registered"); a 15–20 s phone video. No health claims.
   - Tag every link: `?utm_source=meta&utm_medium=paid_social&utm_campaign=<name>&utm_content=<creative>`.
   - Retarget site visitors and WhatsApp clickers (Custom audiences) after two to four weeks of traffic.
9. **First 14 days**: don't edit the ad set for the first 7 days (learning phase). Watch cost per lead (WhatsApp conversations and form Leads), lead quality (real buyers, right products and quantities, logged in the CRM sheet), landing-page bounce and form completion (Clarity heatmaps). After 7 days pause creatives with no conversations; after 14 days keep the product with the lowest cost per qualified lead; stop after 60 days if there are no quotes (the plan's rule).

## 5. Backlog (not done here)

| Item | Why it waited | Effort |
|---|---|---|
| Mobile lab LCP 3.0–3.9 s (target 2.5 s): try fewer font files or `display: "optional"` for body fonts, then re-measure (median of three) | Needs a careful A/B on fonts; field data first | M |
| Persistent lead store (Vercel KV / Google Sheet), so an enquiry survives an email outage | Owner choice of store | M |
| `/products` page weight (689 KB HTML, 62 KB gzipped): lighter card markup | Keeps every product link crawlable, as the growth plan wants | M |
| Larger tap targets on filter chips and in-text links | Low impact | S |
| `zod` ≥ 4.6.6 and Next.js / postcss advisories | Breaking upgrade; the enquiry schema has no collections, so exposure is low | M |
| `docs/BUSINESS.md` refresh (still says 4 guides, 118 URLs, three Shilajit pages, 1 specialty product) | Outside this task; Metals section was updated | S |
| Real-user Core Web Vitals in Search Console once there is traffic | Needs data | S |
| Hazard lines for other products, once their SDS data is on record | Needs the SDSs | S |
