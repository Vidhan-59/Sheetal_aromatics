# Handover: sheetalaromatics.com

**As of 13 Dec 2026** · `main` at `5036a81`, live on Vercel · working tree clean

This note is for whoever picks up the website next, person or AI session, without the conversation that produced it. Read it first, then `docs/BUSINESS.md` (business facts), `docs/reports/REPORT.md` (what changed and why) and `docs/reports/AUDIT.md` (every finding and its fixing commit).

---

## 1. Where things stand

- **Live and deployed.** Every push to `main` on GitHub (`Vidhan-59/Sheetal_aromatics`) triggers a Vercel production deploy (about 3–5 minutes). GitHub Actions (`.github/workflows/blog-check.yml`) runs `npm run blog:check` and `npm run build` on every push.
- **Just shipped** (commits `59a1f2d` → `5036a81`):
  - Nickel Spent Catalyst product page, using the owner's own photo.
  - A full-site audit (`docs/reports/AUDIT.md`).
  - Meta Pixel + Conversions API behind an advertising-consent option.
  - Product pages reworked as ad landing pages.
  - SEO, content and accessibility fixes.
  - `docs/reports/REPORT.md` and `docs/TRACKING.md`.
- **The Meta tracking code is live but switched off.** It switches on only when the owner adds the env vars in §6 and redeploys. Until then, GA4 and Microsoft Clarity work as before, behind the cookie banner.
- The working branch `feat/nickel-spent-catalyst-and-audit` exists locally only. It was fast-forward merged into `main` and is safe to delete.

## 2. Open item when this was written

The owner wrote: **"form is pellets, packing in 25 kg jumbo bags"** for Nickel Spent Catalyst.

- **Nothing was changed.** The page still shows form and packing as "On enquiry".
- "Jumbo bag" (FIBC) normally means 500–1,000 kg, so "25 kg jumbo bags" is ambiguous. A clarifying question was raised, and the owner stopped the session at that point.
- **Next step:** confirm the exact packing wording with the owner before editing. The form ("Pellets") is clear and matches the photo.
- **Where it goes:** in `lib/catalogue/products/`, entry `nickel-spent-catalyst`:
  - set `physicalForm` (e.g. `"Pellets"`);
  - set `packaging: [{ form: "Pellets", sizes: [...] }]`;
  - remove those two items from the `TODO(owner)` comment above the entry.

  The key-facts table and the Forms & packaging block render these automatically. Then build, commit and push.

## 3. Project basics

| | |
|---|---|
| Stack | Next.js 15.5 (App Router), React 19, Tailwind v4, shadcn/ui, TypeScript |
| Hosting | Vercel (Mumbai region). Static except `/api/enquiry`, `/api/meta-capi`, `/api/log-visit` |
| Repo root | `apps/website` (a git repo of its own, inside a OneDrive folder) |
| Node | 20.13 locally; CI uses Node 20 |
| Shell | Windows, Git Bash and PowerShell |

```bash
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm run lint         # eslint . (flat config, eslint.config.mjs) — currently 0 problems
npm run blog:check   # guide quality gate (also runs in CI)
npm run build        # must pass before every push (CI runs it too)
npx next start -p 3100   # serve a production build locally
```

## 4. Where things live

| Area | File(s) |
|---|---|
| Company facts (NAP, GST, IEC, partners, `incoterms`, `contentUpdated`) | `lib/site-config.ts` (the single source of truth) |
| Product catalogue and types | `lib/catalogue/` (products in `products/*.ts`, helpers in `index.ts`). `productsDatabase` = published; `allProducts` = including drafts (`draft: true` builds a noindex, unlisted page) |
| Long-form product copy (overview, FAQs, H2 sections) | `lib/catalogue/content/*.ts` |
| Product images (kinds: `photo` = Wikimedia credited, `generated` = AI illustrative, `own` = company photo, `structure` = SVG) | `lib/catalogue/images.ts`, files in `public/images/products/` |
| Product page template | `app/products/[category]/[slug]/page.tsx` (+ `opengraph-image.tsx`) |
| Metadata and JSON-LD (ItemPage + ChemicalSubstance + Offer without price; never `Product`) | `lib/seo/index.ts` |
| Sitemap / llms.txt | `app/sitemap.ts`, `lib/seo/llms.ts` (generated from the catalogue; counts update themselves) |
| Consent, GA4, Clarity, Meta Pixel, event helpers | `lib/tracking/analytics.ts`, `components/analytics/analytics.tsx` |
| Conversions API | `lib/tracking/meta-capi.ts`, `app/api/meta-capi/route.ts`, Lead sent from `app/api/enquiry/route.ts` |
| Campaign attribution (utm, fbclid, gclid) | `lib/tracking/attribution.ts` → shown as "Source" rows in the team email |
| Enquiry form and API | `components/forms/quote-form-client.tsx` (`compact` mode), `app/api/enquiry/route.ts`, `lib/server/request-guard.ts` |
| Thank-you (conversion URL, noindex) | `app/thank-you/page.tsx` |
| Shared blocks | `components/sections/how-we-quote.tsx`, `components/sections/trust-points.tsx`, `components/analytics/track-view-item.tsx` |
| Guides | `content/guides/*.ts`, registered in `lib/content/guides.ts` |
| Security headers / CSP (report-only), redirects | `next.config.mjs` |
| Growth plan and its status board | `.claude/skills/sheetal-growth-plan/SKILL.md` (+ `references/`) |

## 5. Decisions already made (don't reopen without the owner)

- **Business model:** trading + custom manufacturing. Never call the firm the manufacturer of the whole range; `madeInHouse` is unset for every product.
- **Export reach:** "5+ countries", never "worldwide". Address: Tal. Daskroi.
- **Nickel Spent Catalyst:**
  - Sheetal Aromatics is the supplier (owner, 13 Dec 2026). The page is published.
  - The analysis is owner-supplied: Ni 27.331%, ZnO 35.032%, SO₃ 20.835%, Al₂O₃ 10.427%, balance ≈6.4% by difference.
  - HS 2620 99 00 "as commonly declared"; no CAS number (mixture).
  - The Basel B1120/A2030 and HOWM Rules 2016 text is buyer guidance, not legal advice.
- **Meta ads:** never for hazardous or regulated products (Nickel Spent Catalyst, Sodium Metal, Selenium, Iodine). The first campaign uses Sodium Benzoate, Potassium Sorbate and Calcium Propionate (Sorbitol 70% as alternate), pending the owner's confirmation of grades.
- **GA env var** stays `NEXT_PUBLIC_GA_MEASUREMENT_ID` (default stream `G-Y9H1FPN5JL`).
- **Structured data** stays ChemicalSubstance, not Product. See commit `31c7361`: Product needs a price, and the site never invents one.
- **Incoterms:** always `siteConfig.incoterms` ("EXW, FOB, CFR or CIF").
- **Images:** only real photos of the company's own material are captioned as photos. Wikimedia images are "representative" and AI images are "illustrative". Never take images from Google Images (copyright).

## 6. Waiting on the owner

- [ ] **Meta:** `NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN` and `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` added in Vercel, then a redeploy. Then the Test events check, putting Lead first in event priority, and a custom conversion on `/thank-you`. All steps are in `docs/TRACKING.md`.
- [ ] **Nickel:** the packing wording (§2), lot size, availability, origin process, moisture/LOI, sample policy, and the UN number/class from the SDS.
- [ ] **Ad products:** confirm Sodium Benzoate, Potassium Sorbate and Calcium Propionate are supplied, and in which grades.
- [ ] **`sameAs` profiles:** real profile URLs only (Google Business Profile, IndiaMART, TradeIndia, Facebook, Instagram, YouTube).
- [ ] **Optional:** named export countries, a response-time promise, real testimonials. None is stated or invented today.
- [x] **Search Console:** the owner requested indexing of `/products/metals/nickel-spent-catalyst` and `/products/metals` on 13 Dec 2026. Around 20 Dec, re-inspect the page in URL Inspection; it should say "URL is on Google". IndexNow (Bing) was submitted on 13 Dec 2026, 200 OK for both URLs. The live page checked out that day: 200, `index, follow`, self-canonical, in the sitemap, linked from `/products/metals`.

## 7. Backlog

From `docs/reports/REPORT.md` §5:
- Mobile lab LCP is 3.0–3.9 s (target 2.5 s). Try lighter font loading, then re-measure with the median of 3 runs.
- A persistent lead store, so enquiries survive an email outage (owner to choose).
- `/products` page weight (689 KB HTML, 62 KB gzipped). It's kept server-rendered so every product link is crawlable.
- Larger tap targets for the filter chips.
- The zod and Next/postcss advisories.
- Stale parts of `docs/BUSINESS.md`: 4 guides, 118 URLs, the old Shilajit pages.

## 8. How-tos and traps (learned the hard way)

**Safety with secrets and email**
- `.env` and `.env.local` contain a **live Resend API key**, so submitting the form locally sends real email. For form tests, start the server with `RESEND_API_KEY=` (empty, which Next will not override) plus SMTP settings pointing at a local SMTP sink. Never print the env files.
- Testing Meta locally: build with a fake `NEXT_PUBLIC_META_PIXEL_ID=1234567890`, run with `META_CAPI_DRY_RUN=1 META_CAPI_ACCESS_TOKEN=dummy` (payloads are logged, not sent), and stub `connect.facebook.net`, Google and Clarity in the browser.

**Windows and Git Bash**
- Git Bash rewrites `/products/...` script arguments into Windows paths. Prefix commands with `MSYS_NO_PATHCONV=1`.
- Very long one-line commands are refused on Windows. Write the script to a file, then run it.
- Some files use CRLF line endings, so exact-string replacements in scripts can miss. Use the Edit tool, or normalise `\r\n` first.
- Stopping a background `npx next start` can leave the Node child holding the port. Free it with PowerShell: `Get-NetTCPConnection -LocalPort 3100 -State Listen` → `Stop-Process`.

**Images**
- **sharp:** `resize()` always runs before `extend()` whatever the call order. Extend into a buffer first, then resize in a second pipeline.
- **Renditions:** each product image needs `<slug>.webp` (1200×900), `<slug>-800.webp`, `<slug>-600.webp`, `<slug>-400.webp` (made by `scripts/product-thumbs.mts`) and `og/<slug>.jpg` (600×450), kept under about 120 KB.

**Lighthouse on Node 20**
- Lighthouse 13 needs Node 22 (`URL.parse`); its SEO score comes back null. Use `lighthouse@12` from a temporary folder (not the repo).
- Scores move ±10 points between runs on this machine, so compare medians of 3.

**Deploy check**
- Commit status: `https://api.github.com/repos/Vidhan-59/Sheetal_aromatics/commits/<sha>/status`; the "Vercel" context goes pending → success.
- `/images/*` is cached for 30 days, so a replaced image at the same path may need a hard refresh in browsers that already loaded it.

## 9. Before every push

1. `npm run typecheck && npm run lint && npm run blog:check && npm run build`: all must pass.
2. `git fetch` and confirm `main` hasn't moved (fast-forward only; there have been no conflicts so far).
3. No secrets in the diff. `.env.example` is the only env file tracked.
4. After the deploy, check the live page (status 200, the changed content). New or changed URLs → IndexNow + Search Console.

## 10. Rules that always apply

- **Never invent facts:** no prices, MOQ, stock, lead times, specs, certifications, customers, reviews, ratings or countries.
- **Missing facts:** render "On enquiry" and leave a `TODO(owner)`.
- **Ayurvedic products:** no health claims.
- **Dangerous goods:** never in paid social.
- **Structured data:** no fake data (no `aggregateRating`, `review` or price).
- **URL slugs:** don't change them. If one ever must change, add a 301/308 redirect in `next.config.mjs`.
- **Push and deploy:** commit, push or deploy only when the owner asks.
