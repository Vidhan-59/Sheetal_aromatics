# Site profile — Sheetal Aromatics (sheetalaromatics.com)

Feed this file to `/blog brand init`. Every `/blog-post` run reads it.
Every fact below is taken from `lib/site-config.ts` and `docs/BUSINESS.md` (verified by the owner).
Lines marked **[OWNER TO FILL]** are not confirmed yet. Leave them out of posts until they are filled in. (None left as of 2026-12-06.)

```
Company: Sheetal Aromatics, a partnership firm in Ahmedabad, Gujarat, India. Established 2005.
Website: https://www.sheetalaromatics.com

What we do: MAINLY A TRADER, SUPPLIER AND EXPORTER of aromatic and specialty chemicals.
We source and supply the catalogue. Custom manufacturing is offered only as a
to-specification service for a buyer's own product. Custom packaging and private
labelling are also offered.
NEVER describe Sheetal Aromatics as the manufacturer of its product range.

Catalogue: 8 categories — Aromatic Chemicals, Essential Oils, Ayurvedic Products, Metals,
Pharma Intermediates, Phase Transfer Catalysts, Food & Pharma Ingredients, Specialty
Chemicals. 88 products have their own page (source of truth for names, CAS numbers,
grades and slugs: lib/catalogue/products/). About 500+ products are sourced on request
(always say "sourced on request", never "in stock").
Priority products (owner-approved 2026-12-06; proven sales or a niche where competitors are weak):
 - Selenium Metal Powder, CAS 7782-49-2, 99.9%, powder (metals)          [proven export sale]
 - Diphenyl Acetonitrile, CAS 86-29-3, 98%+, solid (pharma intermediates) [proven sale, COA on file]
 - Benzyl Triethyl Ammonium Chloride (TEBAC), CAS 56-37-1 (phase transfer catalysts)
 - Tetrabutyl Ammonium Bromide (TBAB), CAS 1643-19-2, 99%+ (phase transfer catalysts)
 Beyond these, pick from the catalogue by search opportunity, export first.

Priority: EXPORT FIRST, domestic India second.

Audience: procurement managers, R&D chemists and importers at fragrance, flavour,
cosmetics, personal-care, pharma, food and chemical-synthesis companies, mainly
overseas importers and distributors, then Indian buyers. They care about
consistent purity and specs, COA and SDS, documentation for import, MOQ, packaging,
Incoterms, transit time from India and a supplier who answers clearly.
Target export markets (strategy, NOT a list of countries we already serve):
UAE/GCC, East and West Africa (Kenya, Tanzania, Nigeria), Indonesia/Malaysia, USA.

Proof points (use ONLY these):
- Established 2005 (say "since 2005", or work out the years from the current year)
- Partnership firm; GST No. 24ABEFS0254K1Z9; IEC No. 0805014608
- Exports to 5+ countries (use exactly "5+ countries", never "worldwide" or a bigger number).
  Named export country: Iran only (owner-approved 2026-12-06). Name no other country.
  Name Iran only where it is genuinely relevant, never as a headline claim.
- 500+ products sourced on request; 88 catalogue product pages (count in lib/catalogue/products/)
- Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or
  CIF terms, with COA, SDS, certificate of origin and shipping documents
- Samples: terms are confirmed for each specific enquiry (never promise "free samples")
- Custom manufacturing to buyer specification, custom packaging, private labelling
CERTIFICATIONS: NONE. Never claim ISO, GMP, FSSAI, Halal, Kosher, REACH registration or
any other certification, accreditation or audit.

BUSINESS ANCHOR RULE (every guide, no exceptions):
Every guide must revolve around what Sheetal Aromatics actually supplies or does. It must be
anchored to at least one of:
 (a) a catalogue product or category: the guide helps a buyer choose, specify, buy, document,
     ship or use that product; or
 (b) one of our services: export from India, custom manufacturing to buyer specification,
     custom packaging, private labelling; or
 (c) a step of buying from us: enquiry, sample, quotation, documents (COA, SDS, certificate of
     origin), payment, packing, shipping and Incoterms.
Generic chemistry, industry news or trends with no link to our catalogue or services are OUT.
Every guide must:
 - link 3–5 catalogue products or categories (relatedProducts / relatedCategories), or be a
   general buyer guide (appliesToAllProducts) about buying from India;
 - include one factual section titled like "Sourcing <product> from Sheetal Aromatics" (or
   "Buying <topic> from Sheetal Aromatics"). Use only verified facts: the catalogue grade, form
   and CAS from lib/catalogue/products/; documents (COA, SDS, certificate of origin); ports and
   Incoterms; custom packaging and private labelling; sample terms confirmed per enquiry; and
   the CTA. No prices, stock, lead times or certifications;
 - name the buyer it is for (which industry or role, export first).
Topic order: blog/plan/backbone.md first (the agreed growth-plan topics), then the plugin calendar.

Content pillars:
 1. Product guides (what X is, grades, specs, applications, storage, handling)
 2. Buying and sourcing guides ("how to source X from India", supplier checklists)
 3. Comparisons ("X vs Y in fragrance formulations", "natural vs synthetic X")
 4. Regulatory and documentation explainers (COA, SDS, REACH, IFRA, HS codes, Incoterms, DG shipping)
 5. Market and trade-flow explainers (sourced, dated data only)

Author: Vidhan Shah, Partner, Sheetal Aromatics.

CTA: "Request a quote, COA or sample" → https://www.sheetalaromatics.com/request-a-quote
or info@sheetalaromatics.com or WhatsApp +91 98241 69906.

Extra rules:
- Chemical properties, safety data and hazard classes must come from authoritative
  sources (PubChem, ECHA, IFRA, a supplier SDS) and be cited inline.
- House rule (same as the existing guides): do not state regulatory limits, prices or
  lead times. Name the regulation and link to the regulator's own text instead.
- Ayurvedic and botanical products: no health claims, ever.
- Product names, CAS numbers and slugs must match lib/catalogue/products/ exactly.
- Extra schema: Product (product guides only), and only through the site's own
  components; do not paste hand-written JSON-LD.
```
