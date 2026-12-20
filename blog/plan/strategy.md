# Blog Strategy: Sheetal Aromatics (sheetalaromatics.com/guides)

Generated 2026-12-06 with `/blog strategy "aromatic and specialty chemicals supplier and exporter, India"`.
Binding inputs: `blog/site-profile.md` (wins on any conflict), `docs/BRAND.md`, `docs/VOICE.md`, `blog/blog-log.csv`, `lib/catalogue/products/`.

> **Run notes (non-interactive choices made by Claude)**
> - Discovery questions were answered from `blog/site-profile.md` instead of asking the owner.
> - Writing capacity: 3 buyer guides a week (Mon bottom / Wed middle / Fri top or pillar), as set in `blog/README.md`.
> - Visual budget: free only (tables and simple SVG charts from cited data; no paid image generation).
> - Competitive AI-citation checks (ChatGPT, Perplexity, AI Overviews) were **not run**: this session has no direct access to those platforms. The map below is marked "not checked" and becomes a month-1 task.
> - **Keyword demand:** no keyword tool or Search Console data was used. Every "demand" label in this plan is a **relative SERP indicator** (High / Medium / Low). It is Claude's judgment from a small live SERP sample taken on 2026-12-06 and from how broad the topic is. It is **not** a measured search volume. Validate it in Google Search Console after 8–12 weeks.

---

## 1. Executive summary

Commercial searches for Sheetal Aromatics' products return almost nothing but thin marketplace listings (IndiaMART, TradeIndia, ExportersIndia, ChemicalBook, Dial4Trade). These listings carry self-reported purity, mixed "manufacturer/trader" labels and few documents. The opening is a library of **specification-first buyer guides**: one per priority product, plus the documentation and dangerous-goods explainers that overseas importers need before a first order. Every guide links to the matching catalogue page and to the quotation form. The plan leads with the four owner-approved priority products and the export buyer's journey (verify → specify → document → ship), then broadens into aroma chemicals.

## 2. Audience

### Segment A: Overseas importer / distributor (primary, EXPORT FIRST)
- **Role:** owner or buyer at a chemical distributor or trading house in the target markets (UAE/GCC, East and West Africa, Indonesia/Malaysia, USA). This is a strategy target, not a list of countries already served.
- **Pain points:** knowing whether an Indian supplier is genuine; comparable quotations; the right documents for their own customs; shipping dangerous goods correctly; first-order risk.
- **Search behaviour:** "<product> supplier India", "<product> exporter", "CAS <number> supplier", "how to import <product> from India".
- **AI behaviour:** asks assistants "who supplies <product> from India", "what documents do I need to import <chemical>", "is <chemical> dangerous goods".
- **Content preferences:** short answer first, tables, document checklists, plain English (often not a native speaker).
- **Buying stage:** consideration → decision.

### Segment B: R&D or process chemist (secondary)
- **Role:** chemist at a pharma, fine-chemical, fragrance or flavour company choosing a grade, catalyst or reagent.
- **Pain points:** grade and assay comparability (GC vs HPLC vs titration), impurity limits, water content, choosing between similar reagents.
- **Search behaviour:** "X vs Y", "<reagent> uses", "<product> grade 99.9 vs 99.5".
- **AI behaviour:** asks for comparisons and selection criteria.
- **Buying stage:** awareness → consideration (they specify and procurement buys).

### Segment C: Indian B2B buyer (domestic second)
- **Role:** procurement at an Indian formulator or manufacturer.
- **Pain points:** a responsive supplier, consistent quality, GST invoice.
- **Search behaviour:** "<product> supplier Ahmedabad / Gujarat / India".
- **Buying stage:** decision. Served by the same product-supplier guides plus `/chemical-supplier-ahmedabad-gujarat`.

## 3. Content pillars and cluster architecture

There are five pillars, mapped from the five content pillars in the site profile. Three already have a hub among the four published guides. These are **reused as hubs, not rewritten**: this plan does not edit `content/`. Adding hub-to-spoke links to them is a later owner task (see §8).

| # | Pillar | Hub page | Site-profile pillar(s) | Demand (relative SERP indicator) | AI-citation potential |
|---|---|---|---|---|---|
| 1 | Sourcing and importing from India | **Existing:** `importing-chemicals-from-india` (+ companion `chemical-quotation-checklist`) | 2 Buying & sourcing | Medium | High: process questions, few authoritative answers |
| 2 | Documents, compliance and dangerous goods | **New pillar:** dangerous-goods shipping guide (Fri 11 Dec 2026) | 4 Regulatory & documentation | Medium | High: definitional, table-friendly |
| 3 | Priority products: phase transfer catalysts and pharma intermediates | **Existing:** `phase-transfer-catalysts-selection-guide`; category pages `/products/phase-transfer-catalysts`, `/products/pharma-intermediates` | 1 Product guides, 3 Comparisons | Low–Medium (niche, commercial) | Medium |
| 4 | Metals and specialty chemicals (Selenium-led) | **New hub:** Selenium Metal Powder explainer (Fri 22 Jan 2027); category pages `/products/metals`, `/products/specialty-chemicals` | 1 Product guides | Low–Medium | Medium |
| 5 | Aroma chemicals, essential oils and food ingredients | **New pillar:** aroma-chemicals buyer guide (Fri 15 Jan 2027); food sub-hub **existing** `food-preservatives-guide` | 1, 3, 4 (IFRA) | Medium | Medium–High |

Market and trade-flow explainers (site-profile pillar 5) are **deferred**. They need sourced, dated trade data, and none was gathered in this run. They can be added next quarter once a primary source (for example DGCI&S or UN Comtrade) has been pulled for a specific HS code.

### Cluster architecture (all pillars)

```
                 ┌──────────────────────────────┐
                 │  /request-a-quote  (CTA)     │
                 └──────────────▲───────────────┘
                                │ every guide
 ┌──────────────────────┐  ┌────┴─────────────────┐  ┌──────────────────────┐
 │ P1 Sourcing (hub:    │◄─►│ P2 Documents & DG    │◄─►│ P3/P4/P5 Product     │
 │ importing-chemicals- │  │ (new DG pillar)      │  │ hubs + catalogue     │
 │ from-india)          │  └────▲─────────────────┘  │ pages /products/...  │
 └──────────▲───────────┘       │                     └──────────▲───────────┘
            │      spokes link up to their hub and across to   │
            └──────── the document/DG spokes they rely on ─────┘
```

### Cluster build plans

The template names are claude-blog's 12 templates. Word counts are optional estimates. The house minimum is 600 words (`npm run blog:check`).

**Pillar 1: Sourcing and importing from India** (detailed SERP-checked plan in `blog/plan/cluster/`)

| # | Spoke | Template | Target keyword | Est. words | Internal links |
|---|---|---|---|---|---|
| H | *How to import chemicals from India* (existing) | pillar-page | import chemicals from India | – | all P1 spokes (to add) |
| 1 | How to verify an Indian chemical supplier: GSTIN, IEC and address checks | how-to-guide | verify Indian chemical supplier | 1,400 | H, 2, quotation checklist |
| 2 | Trader or manufacturer: which Indian chemical supplier should you buy from? | comparison | chemical trader vs manufacturer | 1,300 | H, 1, 6 |
| 3 | CFR or CIF? Choosing Incoterms for chemical shipments from India | comparison | CFR vs CIF chemicals | 1,400 | H, P2 pillar, 5 |
| 4 | How to ship chemical samples internationally from India | how-to-guide | ship chemical samples internationally | 1,300 | H, P2 pillar, quotation checklist |
| 5 | How to specify export packaging for chemicals: drums, bags, liners and UN marks | how-to-guide | chemical export packaging | 1,400 | H, P2 pillar, 3 |
| 6 | Private label and custom packaging for chemicals from India | how-to-guide | private label chemicals India | 1,100 | H, 2, 5, `/private-label` |

**Pillar 2: Documents, compliance and dangerous goods**

| # | Spoke | Template | Target keyword | Est. words | Internal links |
|---|---|---|---|---|---|
| P | Shipping dangerous-goods chemicals from India by sea: IMDG classes, UN numbers and documents | pillar-page | ship dangerous goods chemicals from India | 2,200 | all P2 spokes, P1 hub |
| 1 | How to read a certificate of analysis (COA) for a chemical | how-to-guide | how to read a certificate of analysis | 1,500 | P, 2, 3 |
| 2 | Safety data sheet explained: the 16 sections an importer should check | faq-knowledge | safety data sheet sections explained | 1,500 | P, 1, 4 |
| 3 | GC, HPLC or titration? Why assay results for the same chemical differ | comparison | GC vs HPLC vs titration assay | 1,300 | 1, quotation checklist |
| 4 | HS codes for aromatic and specialty chemicals: how classification works | faq-knowledge | HS code for aromatic chemicals | 1,400 | P, P1 hub |
| 5 | Certificate of origin for chemical shipments from India | faq-knowledge | certificate of origin India chemicals | 1,200 | P, P1 hub, 4 |
| 6 | TSCA for US importers buying chemicals from India | faq-knowledge | TSCA importer requirements | 1,500 | P1 hub, P |
| 7 | IFRA Standards explained for fragrance raw-material buyers | faq-knowledge | IFRA standards explained | 1,400 | P5 pillar, 2 |

**Pillar 3: Priority products, phase transfer catalysts and pharma intermediates**

| # | Spoke | Template | Target keyword | Est. words | Internal links |
|---|---|---|---|---|---|
| H | *PTC selection: TEBAC, TBAB and phosphonium salts* (existing) | pillar-page | TEBAC vs TBAB | – | 1–4 (to add) |
| 1 | Benzyl Triethyl Ammonium Chloride (TEBAC) supplier from India | product-review* | TEBAC supplier India | 1,100 | H, 2, P2 pillar |
| 2 | What is TEBAC? Benzyl Triethyl Ammonium Chloride, CAS 56-37-1 | faq-knowledge | benzyl triethyl ammonium chloride uses | 1,300 | H, 1 |
| 3 | Tetrabutyl Ammonium Bromide (TBAB) exporter in India: grades, packing, documents | product-review* | TBAB exporter India | 1,100 | H, 1, P2 COA spoke |
| 4 | Phosphonium salts as Wittig reagents: a buyer's guide | faq-knowledge | Wittig reagent phosphonium salt | 1,400 | H, 5 |
| 5 | Methyl Triphenyl Phosphonium Bromide supplier from India | product-review* | methyl triphenyl phosphonium bromide supplier | 1,000 | 4, H |
| 6 | Diphenyl Acetonitrile (CAS 86-29-3) supplier from India | product-review* | diphenyl acetonitrile supplier India | 1,100 | 7, P2 COA spoke |
| 7 | What is Diphenyl Acetonitrile? Properties, handling and documentation | faq-knowledge | diphenyl acetonitrile CAS 86-29-3 | 1,300 | 6, P2 SDS spoke |
| 8 | 2-Mercapto-5-Methoxybenzimidazole supplier from India | product-review* | 2-mercapto-5-methoxybenzimidazole supplier | 1,000 | `/products/pharma-intermediates`, P2 COA spoke |

\* "product-review" is used here as a **supplier/product brief** (specification table, packing, documents, how to enquire). It is not a review. These pages never claim stock, prices, lead times or manufacture.

**Pillar 4: Metals and specialty chemicals**

| # | Spoke | Template | Target keyword | Est. words | Internal links |
|---|---|---|---|---|---|
| H | What is Selenium Metal Powder used for? Grades, forms and handling | pillar-page | selenium metal powder uses | 1,800 | 1, 2, P2 pillar |
| 1 | Selenium Metal Powder supplier from India (99.9%, CAS 7782-49-2) | product-review* | selenium metal powder supplier India | 1,200 | H, 2, P2 pillar |
| 2 | Selenium powder purity: how to choose between 99.5%, 99.9% and higher grades | comparison | selenium powder purity grades | 1,300 | H, 1, P2 assay spoke |
| 3 | Activated Carbon supplier from India: forms, specifications and packing | product-review* | activated carbon exporter India | 1,100 | 4, P1 packaging spoke |
| 4 | Powdered or granular activated carbon: how to choose | comparison | powdered vs granular activated carbon | 1,400 | 3 |
| 5 | Denatonium Benzoate supplier from India | product-review* | denatonium benzoate supplier India | 1,000 | 6 |
| 6 | What is denatonium benzoate? Uses, grades and handling | faq-knowledge | what is denatonium benzoate | 1,300 | 5 |

**Pillar 5: Aroma chemicals, essential oils and food ingredients**

| # | Spoke | Template | Target keyword | Est. words | Internal links |
|---|---|---|---|---|---|
| P | Aroma chemicals from India: a buyer's guide to grades, specifications and documents | pillar-page | aroma chemicals buyer guide | 2,000 | all P5 spokes, P2 IFRA spoke |
| 1 | Menthol crystals exporter in India: grades, packing and documents | product-review* | menthol crystals exporter India | 1,100 | P, 2 |
| 2 | Natural or synthetic menthol: what buyers should know | comparison | natural vs synthetic menthol | 1,400 | P, 1 |
| 3 | Benzyl alcohol or benzyl benzoate? Choosing a solvent and fixative | comparison | benzyl alcohol vs benzyl benzoate | 1,400 | P, 4 |
| 4 | Benzyl Acetate supplier from India: perfumery grade, specs and documents | product-review* | benzyl acetate exporter India | 1,100 | P, 3 |
| 5 | Eugenol or clove oil: which should you buy? | comparison | eugenol vs clove oil | 1,300 | P, P2 IFRA spoke |
| 6 | Sodium Benzoate supplier from India: food grade, packing and documents | product-review* | sodium benzoate supplier India | 1,100 | `food-preservatives-guide`, P2 COA spoke |

**Reserve topics** (use one if a slot fails review or a topic proves duplicative):
- Sodium Metal (UN 1428): how a water-reactive dangerous good is packed and shipped (P2/P4)
- Sorbitol 70% Solution: grades, uses and what to specify (P5 food)
- Lemongrass Oil from India: buyer's guide to grades and documents (P5)

## 4. Competitive positioning

### What the SERP sample shows (5 live queries, 2026-12-06)

| Query sampled | What ranks | Gap |
|---|---|---|
| selenium metal powder 99.9% supplier exporter India | IndiaMART, TradeIndia, ExportersIndia, ChemicalBook, Dial4Trade listings; one overseas producer page (Aurubis) | No Indian page explains grade, impurity profile, packing and export documents together |
| diphenyl acetonitrile CAS 86-29-3 supplier India | ChemicalBook, TradeIndia, IndiaMART, PharmaCompass, **Muby Chemicals** (SDS page) | Muby is the only non-marketplace result. No buyer guide covers documentation or end-use declarations |
| TBAB exporter India buyer guide | TradeIndia, IndiaMART, ChemicalBook, Seair export data | No buyer guide exists. Listings mix trader and manufacturer claims |
| how to ship hazardous chemicals from India documents | DHL, Shiprocket, iContainers, logistics firms, TaxTMI | Carrier and forwarder views only. No supplier-side guide written for the overseas buyer |
| benzyl acetate grades fragrance supplier India | Marketplace listings, ChemicalBook | No grade explainer at all |

### Differentiation signals Sheetal Aromatics can genuinely use
| Signal | How we use it (within the house rules) |
|---|---|
| Specification-first (BRAND POV) | Every product guide carries a spec table (CAS, grade, form from `lib/catalogue/products/`) and a "what to put in your enquiry" block |
| Verifiable identity | GSTIN 24ABEFS0254K1Z9 and IEC 0805014608, partnership firm since 2005. The supplier-verification guide shows how to check these, using us as the worked example |
| Honest trade model | "Trader or manufacturer?" guide states plainly that we are mainly a trader, supplier and exporter. Few competitors say this |
| Export practice | Ports (Mundra, Kandla, Hazira, Nhava Sheva), Incoterms (EXW, FOB, CFR, CIF) and documents (COA, SDS, certificate of origin, shipping documents) from the site profile |
| Named author | Vidhan Shah, Partner, on every guide (`lib/content/authors.ts`) |
| No borrowed authority | No certifications, prices, lead times or client names. Cite PubChem, ECHA, IMO, ICC, DGFT, CBIC, US EPA and IFRA instead |

What we cannot use, so it is not planned: case studies with client results, original survey data, testimonials and certification badges.

### Competitive AI citation map
| Query | ChatGPT cites | Perplexity cites | AI Overview cites | Gap? |
|---|---|---|---|---|
| selenium metal powder supplier India | not checked | not checked | not checked | to check |
| diphenyl acetonitrile supplier India | not checked | not checked | not checked | to check |
| TBAB exporter India | not checked | not checked | not checked | to check |
| how to import chemicals from India | not checked | not checked | not checked | to check |
| how to read a certificate of analysis chemical | not checked | not checked | not checked | to check |

Competitor AI visibility scores: **not assessed** (no direct platform access in this run). Fill this in during month 1 with the "10 key buyer questions" check in `blog/README.md`.

## 5. AI citation surface strategy

**On-site (every guide):** quick answer of 40–60 words first, "Key takeaways" first, tables for specs and documents, 4–6 real FAQs, consistent entity names (the exact product names and CAS numbers from `lib/catalogue/products/`), named author, Article/BreadcrumbList schema through the site's own components, and Product schema only on product guides via the site components. No hand-written JSON-LD.

**Off-site:** LinkedIn company page (the only sameAs profile): one post per pillar guide, written for buyers. Marketplace profiles (IndiaMART, TradeIndia) can link to the matching guide as "specification and documents". The `sheetal-growth-plan` skill owns that work. No Reddit or Wikipedia activity is planned: there is no independent notability, and promotional posting would break community rules.

**Platform tactics:** consistent brand and entity naming (ChatGPT); inline cited sources (Perplexity); complete cluster coverage plus valid Article schema, with appearances tracked in Search Console (AI Overviews / AI Mode). After each deploy run `npm run blog:indexnow`, because Bing feeds ChatGPT search and Copilot.

## 6. Content quality standards

| Metric | Target | Measured by |
|---|---|---|
| New-guide quality | 90+ to deliver (`/blog analyze`); must pass `npm run blog:check` | blog-analyze, blog:check |
| Existing guides | 80+ planning goal | `/blog analyze content/guides/` monthly |
| House rules | Zero violations (no certifications, manufacture, "worldwide", stock, prices, lead times, free samples or health claims) | blog:check (errors) + partner review |
| Facts | Every property, hazard and regulatory point cited to PubChem, ECHA, a regulator or an SDS. Regulatory limits are never stated; link to the regulator's text | Partner review |
| Internal links | Every spoke → hub + catalogue product page + `/request-a-quote`; hub → spokes | Delivery note + link audit |
| Readability | Sentences ≤ 25 words, paragraphs ≤ 80 words, Flesch grade 10–12 | docs/VOICE.md |

**Velocity:** 3 guides a week (36 this quarter). Per `blog/README.md`, drop to 2 a week if quality slips. Refresh existing guides only when facts change; no date-only bumps.

## 7. 90-day roadmap (Dec 2026 – Feb 2027)

- **Month 1, Foundation (December):** priority-product supplier guides (Selenium, Diphenyl Acetonitrile, TEBAC, TBAB), the P2 dangerous-goods pillar, the COA/SDS spokes and the first P1 spokes. Run the AI-citation baseline (10 buyer questions). Confirm Search Console and Bing Webmaster verification.
- **Month 2, Expansion (January):** P5 aroma pillar and its first spokes, the Selenium hub, the activated-carbon pair and the HS-code and certificate-of-origin explainers. Owner adds hub-to-spoke links in the four existing guides.
- **Month 3, Optimisation (February):** Wittig and phosphonium spokes, IFRA, TSCA, denatonium, the remaining aroma spokes. Run `/blog audit` and `/blog cannibalization`, rewrite the lowest scorers and review GSC queries to replace weak Q2 topics.

Full dated schedule: `blog/plan/editorial-calendar-2026-12_2027-02.md`.

## 8. Measurement

- **SEO:** GSC impressions, clicks and average position per guide and per primary keyword. Indexed-guide count. Internal links per guide.
- **AI citation:** monthly manual check of 10 buyer questions in ChatGPT, Perplexity and Google (logged per platform). AI referrals in analytics (sources chatgpt, perplexity, claude, copilot).
- **Quality:** `/blog analyze` score per guide. Share of tier 1–3 sources.
- **Business:** quote-form submissions, info@ emails and WhatsApp enquiries that cite a guide (ask "which page brought you here?" in replies).

**Owner tasks this plan depends on (not done here: this run may write only in `blog/plan/`):**
1. Add links from `importing-chemicals-from-india`, `phase-transfer-catalysts-selection-guide`, `food-preservatives-guide` and `chemical-quotation-checklist` to new spokes as they publish.
2. Before the Diphenyl Acetonitrile guides (14 and 18 Dec), confirm the product's status on national and international precursor-control lists from primary sources. The guides must not describe synthesis routes to controlled substances.

## 9. References and next steps

- claude-blog references: `internal-linking.md`, `distribution-playbook.md`, `geo-optimization.md`, `content-templates.md`.
- SERP sample sources (2026-12-06): [IndiaMART selenium](https://m.indiamart.com/impcat/selenium-metal.html), [ChemicalBook selenium India](https://chemicalbook.com/Manufacturers-india/selenium.htm), [Aurubis metal powder](https://www.aurubis.com/en/retorte/products/metal-powder), [ChemicalBook diphenylacetonitrile India](https://chemicalbook.com/Manufacturers-india/diphenylacetonitrile.htm), [Muby Chemicals diphenylacetonitrile](https://mubychem.com/diphenylacetonitrilemanufacturers.html), [PharmaCompass CAS 86-29-3](https://www.pharmacompass.com/pharmaceutical-intermediate/cas-86-29-3), [ChemicalBook TBAB India](https://chemicalbook.com/Manufacturers-india/tetrabutylammonium-bromide.htm), [DHL export documentation India](https://www.dhl.com/discover/en-in/e-commerce-advice/shipping-guides-by-country/export-documentation-shipping-from-india), [iContainers India guide](https://www.icontainers.com/shipping-from-india-guide-documents-restrictions/), [TradeIndia benzyl acetate](https://www.tradeindia.com/manufacturers/benzyl-acetate.html). These were used only to judge what ranks. Nothing was copied, and none of them is a citation source for guides.
- Next: `blog/plan/cluster/` (cluster plan) → `blog/plan/editorial-calendar-2026-12_2027-02.md` → `/blog-post` on each slot date.
