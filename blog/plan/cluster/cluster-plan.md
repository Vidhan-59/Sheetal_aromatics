# Cluster plan: sourcing aromatic and specialty chemicals from India

Generated 2026-12-06 with `/blog cluster plan "sourcing aromatic and specialty chemicals from India"`.
**PLAN ONLY.** `cluster execute` was not run and no posts were written. Each guide is drafted on its calendar date with `/blog-post`, which runs the house checks (`npm run blog:check`) and the partner review.

Files in this folder:
- `cluster-plan.json`: machine-readable plan (claude-blog schema, plus `slug`, `funnel_stage`, `calendar_date`, `catalogue_links`, `existing_guide_links`, `cta`)
- `cluster-map.html`: static hub-and-spoke map (pure SVG and CSS, no scripts)
- `cluster-plan.md`: this summary

> **Choices made without asking (non-interactive run)**
> 1. **Output folder:** `blog/plan/cluster/` (as instructed), instead of the skill's default `<cwd>/cluster-<seed>/`.
> 2. **Pillar = the existing guide** `/guides/importing-chemicals-from-india`. A new "sourcing chemicals from India" pillar would compete with it for the same intent. The hub is reused, and this plan does not edit it.
> 3. **Size:** 16 new spokes in 4 clusters. That is one more than the skill's advisory 5–15, kept so that all four priority products sit in the sourcing cluster. Word counts are optional estimates (house minimum 600).
> 4. **SERP research was bounded** (13 live queries on 2026-12-06), not the full 30–50-phrase expansion with pairwise top-10 comparisons. This follows the owner's preference for capped research time. The overlap checks below cover the riskiest keyword pairs.
> 5. **Volume labels** (`high`/`medium`/`low`) are **relative SERP indicators**: Claude's judgment from the SERP sample and how broad each topic is. They are not measured search volumes. Validate them in Google Search Console, or with a keyword tool if one is added later.

## SERP overlap validation (bounded)

Rule: 4 or more shared top-10 results means the same intent, so the topics should be merged. No pair reached the threshold, so no merges were needed.

| Keyword pair tested | What ranks (sample) | Shared results | Verdict |
|---|---|---|---|
| verify Indian chemical supplier (A1) vs import chemicals from India (P) | A1: GST and IEC lookup pages (Tally, ClearTax, IndiaFilings, Amazon Global Selling). P: trade.gov, GTAI, consultancies, TaxTMI | 0 | Separate. A1 goes deeper than P's "Verify the supplier" section |
| CFR vs CIF chemicals (C2) vs P | C2: ICC Academy, SeaRates, DHL, freight-forwarder blogs (generic, nothing chemical-specific) | 0 | Separate. The chemical angle (DG surcharge, cargo-insurance cover for chemicals) is a gap |
| how to read a certificate of analysis (B1) vs GC vs HPLC vs titration (B3) | B1: Alliance Chemical, LGC, WHO model COA, Lab Manager. B3: IUPAC/De Gruyter, NIST, Thermo Fisher, ChromForum | 0 | Separate |
| ship chemical samples internationally (C3) vs ship dangerous goods from India (C1) | C3: DHL, FedEx and university EHS pages. C1: DHL India, Shiprocket, iContainers, TaxTMI | 1 (DHL domain, different pages) | Separate |
| ship dangerous goods from India (C1) vs P | Shared: TaxTMI, Professional Utilities | 2 | Separate. C1 links to P |
| chemical trader vs manufacturer (A2) | Elchemy, PC Tech Mag, Ecolink, Alliance Chemical (mostly seller-written) | n/a | Room for an honest, trader-written view |
| certificate of origin India chemicals (B5) | Indian Chemical Council, CHEMEXCIL, DGFT Appendix 2E, EIC | n/a | Primary sources exist to cite |
| selenium / diphenyl acetonitrile / TBAB / benzyl acetate supplier queries | IndiaMART, TradeIndia, ChemicalBook, ExportersIndia, Dial4Trade; Muby Chemicals on diphenylacetonitrile | n/a | Marketplace-dominated. A spec-first supplier guide is the gap |

Observation: the SERP for "how to import chemicals from India" mixes in pages about importing *into* India, which is out of scope per docs/BRAND.md. The existing pillar's overseas-buyer angle is correct, so keep it.

## Architecture

```
                          ┌───────────────────────────────────────────┐
                          │ PILLAR (existing)                          │
                          │ /guides/importing-chemicals-from-india     │
                          │ kw: import chemicals from India            │
                          └───────┬──────────┬──────────┬─────────────┘
          ┌───────────────────────┘          │          └───────────────────────┐
 ┌────────▼─────────┐   ┌────────────────────▼─┐   ┌──────────────────────┐  ┌───▼──────────────────┐
 │ A Supplier       │   │ B Documents &        │   │ C Shipping &         │  │ D Priority products  │
 │ selection (3)    │   │ quality evidence (5) │   │ logistics (4)        │  │ from India (4)       │
 │ A1 A2 A3         │   │ B1 B2 B3 B4 B5       │   │ C1* C2 C3 C4         │  │ D1 D2 D3 D4          │
 └──────────────────┘   └──────────────────────┘   └──────────────────────┘  └──────────────────────┘
  * C1 is also the Pillar-2 hub in strategy.md (documents, compliance and dangerous goods)
  Companion existing guides used as link targets: Q = chemical-quotation-checklist, PTC = phase-transfer-catalysts-selection-guide
```

## Posts

| ID | Calendar date | Funnel | Title (working) | Primary keyword | Template | Rel. SERP indicator | Links to | Linked from |
|---|---|---|---|---|---|---|---|---|
| P | (published) | – | How to import chemicals from India: a checklist for overseas buyers | import chemicals from India | pillar-page | medium | all spokes (owner patch) | all spokes |
| A1 | Wed 2026-12-09 | middle | How to verify an Indian chemical supplier: GSTIN, IEC and address checks | verify Indian chemical supplier | how-to-guide | low | P, A2, B1, Q | P, A2 |
| A2 | Wed 2027-02-10 | middle | Trader or manufacturer: which Indian chemical supplier should you buy from? | chemical trader vs manufacturer | comparison | low | P, A1, A3, D1 | P, A1, A3 |
| A3 | Mon 2027-02-22 | bottom | Private label and custom packaging for chemicals from India | private label chemicals India | how-to-guide | low | P, A2, C4 | P, A2, C4 |
| B1 | Wed 2026-12-30 | middle | How to read a certificate of analysis (COA) for a chemical | how to read a certificate of analysis | how-to-guide | medium | P, B2, B3, D2 | P, A1, B2, B3, D1, D2, D3 |
| B2 | Fri 2026-12-25 | top | Safety data sheet explained: the 16 sections an importer should check | safety data sheet sections explained | faq-knowledge | medium | P, B1, C1 | P, B1, C1, D2 |
| B3 | Wed 2027-01-06 | middle | GC, HPLC or titration? Why assay results for the same chemical differ | GC vs HPLC vs titration assay | comparison | low | P, B1, Q | P, B1, D4 |
| B4 | Fri 2027-01-01 | top | HS codes for aromatic and specialty chemicals: how classification works | HS code for aromatic chemicals | faq-knowledge | medium | P, B5, C1 | P, B5 |
| B5 | Fri 2027-01-29 | top | Certificate of origin for chemical shipments from India | certificate of origin India chemicals | faq-knowledge | medium | P, B4, C2 | P, B4, C2 |
| C1 | Fri 2026-12-11 | top (pillar) | Shipping dangerous-goods chemicals from India by sea: IMDG classes, UN numbers and documents | ship dangerous goods chemicals from India | pillar-page | medium | P, C2, C3, C4, B2 | P, B2, B4, C2, C3, C4, D1 |
| C2 | Wed 2026-12-16 | middle | CFR or CIF? Choosing Incoterms for chemical shipments from India | CFR vs CIF chemicals | comparison | medium | P, C1, B5 | P, C1, B5 |
| C3 | Wed 2027-01-13 | middle | How to ship chemical samples internationally from India | ship chemical samples internationally | how-to-guide | low | P, C1, C4 | P, C1, C4 |
| C4 | Wed 2027-02-24 | middle | How to specify export packaging for chemicals: drums, bags, liners and UN marks | chemical export packaging | how-to-guide | low | P, C1, C3, A3 | P, A3, C1, C3 |
| D1 | Mon 2026-12-07 | bottom | Selenium Metal Powder supplier from India: 99.9%, CAS 7782-49-2, packing and export documents | selenium metal powder supplier India | product-review† | low | P, D2, B1, C1 | P, A2, D2 |
| D2 | Mon 2026-12-14 | bottom | Diphenyl Acetonitrile (CAS 86-29-3) supplier from India: grade, COA and documents | diphenyl acetonitrile supplier India | product-review† | low | P, D1, B1, B2 | P, B1, D1 |
| D3 | Mon 2026-12-21 | bottom | Benzyl Triethyl Ammonium Chloride (TEBAC) supplier from India: grades, packing and documents | TEBAC supplier India | product-review† | low | P, D4, B1, PTC | P, D4 |
| D4 | Mon 2026-12-28 | bottom | Tetrabutyl Ammonium Bromide (TBAB) exporter in India: grades, packing and documents | TBAB exporter India | product-review† | low | P, D3, B3, PTC | P, D3 |

† Used as a **supplier/product brief**: spec table from `lib/catalogue/products/`, packing, documents and how to enquire. It is not a review, and it never states stock, prices, lead times or manufacture.

**Totals:** 16 new posts · 70 planned internal links between cluster pages (54 spoke links + 16 pillar-to-spoke patches) · about 21,500 words estimated. All primary keywords are unique and none repeats a `blog/blog-log.csv` keyword. Every spoke has at least 2 incoming links once the pillar patch is applied.

**Links outside the cluster (every post):** `/request-a-quote` (CTA). The catalogue page for each product guide: D1 `/products/metals/selenium-metal-powder`, D2 `/products/pharma-intermediates/diphenyl-acetonitrile`, D3 `/products/phase-transfer-catalysts/benzyl-triethyl-ammonium-chloride`, D4 `/products/phase-transfer-catalysts/tetrabutyl-ammonium-bromide`, and C1 `/products/metals/sodium-metal` as the worked UN 1428 example. `/export` from A1, C1 and C2. `/private-label` from A3.

## Link order and patches (publishing reality)

The calendar publishes in date order, so an early post cannot link to a guide that does not exist yet. Follow the `/blog-post` routine instead:
1. A new post links only to guides that are already live (and to the existing P, Q and PTC).
2. Its delivery note lists the back-links that earlier guides should receive. The owner adds them when publishing (README step 6).

**Owner patches to existing guides** (not made here; this run may only write in `blog/plan/`):

| Existing guide | Add a link to | Where (section) |
|---|---|---|
| importing-chemicals-from-india | A1 | "Verify the supplier" |
| importing-chemicals-from-india | C2 | "Ports and Incoterms" (keep the FOB vs CIF FAQ short and point to C2) |
| importing-chemicals-from-india | B1, B2, B4, B5 | "Export documents" / "Agree the product classification" |
| importing-chemicals-from-india | C1, C4 | "Packing and dangerous goods" |
| importing-chemicals-from-india | C3 | "Samples, then a trial lot" |
| importing-chemicals-from-india | A2, A3, D1–D4 | intro or "What to put in the enquiry" |
| chemical-quotation-checklist | B1, B3 | "Documents your quality team needs" / "State the grade and specification" |
| phase-transfer-catalysts-selection-guide | D3, D4 | "What to specify when you buy" |

## Cannibalisation guard

- C2 (CFR vs CIF) and the pillar FAQ "What is the difference between FOB and CIF when buying from India?" overlap in part. C2's primary keyword is the CFR/CIF chemical angle. Shorten the pillar FAQ answer and link to C2 rather than expanding it.
- D3/D4 must stay supplier-intent pages (grades, packing, documents). Selection between catalysts already lives in `phase-transfer-catalysts-selection-guide`, so link to it and don't repeat it.
- Run `/blog cannibalization` monthly (README).

## Topic-specific cautions for the writer

- **D2 Diphenyl Acetonitrile:** before drafting, confirm from primary sources whether CAS 86-29-3 appears on any national or international precursor-control list (for example the INCB lists and India's NDPS framework). Do not describe synthesis routes to any controlled substance. Focus on grade, COA, SDS, documents and end-use declarations.
- **D1 Selenium / C1 dangerous goods:** take hazard class, UN number and packing group only from an SDS or the IMDG Code, cited. The site profile states no UN number for selenium.
- **C2, B4, B5:** cite ICC (Incoterms 2020), the WCO / CBIC tariff, and DGFT / Indian Chemical Council / CHEMEXCIL / EIC respectively. State no duty rates or limits (house rule).
- **All posts:** no certifications, "worldwide", stock, prices, lead times or free samples. Name Iran only where it is genuinely relevant.

## Next step

Use the dated schedule in `blog/plan/editorial-calendar-2026-12_2027-02.md`. Do **not** run `/blog cluster execute`: the site publishes through `/blog-post` → partner review → `npm run blog:publish`.
