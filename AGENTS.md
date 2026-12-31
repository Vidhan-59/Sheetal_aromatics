# AGENTS.md

Map of this repo for coding agents. Read this first, then open only the files
the task needs. Next.js 15 App Router, React 19, Tailwind CSS v4, TypeScript.
Import alias `@/` = repo root.

## Commands

```bash
npm run dev           # http://localhost:3000
npm run typecheck     # run after every change
npm run lint
npm run build         # full check before committing
npm run blog:check    # validates guides in content/guides/
```

## Where to change what

| Task | Edit |
| --- | --- |
| Add / edit a product | `lib/catalogue/products/<section>.ts` (field rules: `lib/catalogue/types.ts`) |
| Long-form product copy | `lib/catalogue/content/<section>.ts`, keyed by slug |
| Product image or credit | `lib/catalogue/images.ts` (+ files in `public/images/products/`; then run `scripts/product-thumbs.mts`) |
| Add a category | `lib/catalogue/categories.ts`, new `products/<section>.ts` listed in `lib/catalogue/index.ts`, palette in `components/product/product-visual.tsx`; then make its menu picture with `scripts/category-thumbs.mts` |
| Company facts (address, phone, GST, IEC) | `lib/site-config.ts` — the only place they live |
| Header / footer menus | `lib/navigation.ts` (entries), `components/layout/header/` (header, menus, search, phone bar) |
| FAQs, industries, authors | `lib/content/faqs.ts`, `lib/content/industries.ts`, `lib/content/authors.ts` |
| Buyer guides (blog) | `content/guides/<slug>.ts`; workflow in `blog/README.md` |
| Page titles, meta, JSON-LD | `lib/seo/index.ts`; `/llms.txt` text in `lib/seo/llms.ts` |
| Product SEO title / description | `productSeoTitle` / `productSeoDescription` in `lib/catalogue/index.ts`, or `seo` on the product |
| Enquiry form | UI `components/forms/`, handler `app/api/enquiry/route.ts`, rules both share `lib/enquiry-rules.ts` |
| Analytics, consent, Meta Pixel | `lib/tracking/`, `components/analytics/`; see `docs/TRACKING.md` |
| Any visual change | read `docs/DESIGN-SYSTEM.md` first; styles and tokens in `app/globals.css`, fonts in `app/layout.tsx` |

## Layout

```
app/                    routes (one folder per URL), api/ handlers, sitemap/robots
components/
  layout/               header, footer, breadcrumbs, page primitives, motion
  product/              product cards, images, explorer, search
  forms/                quote form, enquiry buttons
  sections/             reusable page sections (photo hero, CTA band, FAQ list, trust points)
  analytics/            consent banner, tag loaders, view tracking
  seo/                  JSON-LD
  brand/ ui/            logo; shadcn primitives
lib/
  catalogue/            products, categories, images, product copy, search
  content/              FAQs, industries, authors, guide types
  seo/                  metadata, structured data, llms.txt
  tracking/             analytics events, attribution, Meta CAPI
  server/               logger, request guard (server only)
  site-config.ts navigation.ts utils.ts
content/guides/         published buyer guides
blog/                   blog drafts, plan and log (not served)
scripts/                product-image, category-picture, structure-drawing and blog tooling
docs/                   design system, business, brand, voice, tracking docs; reports/ is history
public/                 images, logos, icons
```

## Rules

- **Never invent facts.** No price, MOQ, stock, lead time, certifications,
  capacity, customer names or countries served. Only verified values go in
  product fields; leave a field out rather than guess. Details in `README.md`
  ("Content accuracy rules") and `lib/catalogue/types.ts`.
- Brand and writing style: `docs/BRAND.md`, `docs/VOICE.md`.
- Don't edit `logs/` (buyer enquiries) or `.env*` files.
- Business context, only when a task needs it: `docs/BUSINESS.md` (large).
