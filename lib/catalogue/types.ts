/**
 * Product catalogue types. Products themselves live in products/*.ts.
 *
 * Data-driven so new products can be added by appending one object — routes,
 * sitemap entries, search, filters, breadcrumbs and metadata all derive from
 * the catalogue.
 *
 * Accuracy rules applied throughout:
 *  - `casNumber`, `molecularFormula` and `molecularWeight` are public,
 *    verifiable chemical identifiers, not company claims.
 *  - `typicalGrade` carries forward the grade wording the business already
 *    published. It is rendered as indicative, with final specification
 *    confirmed per order.
 *  - No price, MOQ, stock, packaging, certification or origin is asserted
 *    anywhere. Those fields exist in the UI as "confirmed on enquiry".
 *  - `technicalNote` is general, published chemistry/industry context about
 *    the substance — it is labelled as such in the UI and is never presented
 *    as a statement about Sheetal Aromatics' own material.
 */

export type CategorySlug =
  | "aromatic-chemicals"
  | "essential-oils"
  | "ayurvedic-products"
  | "metals"
  | "pharma-intermediates"
  | "phase-transfer-catalysts"
  | "food-pharma-ingredients"
  | "specialty-chemicals"

export type VisualForm =
  | "liquid"
  | "crystal"
  | "powder"
  | "solid"
  | "oil"
  | "metal"
  /* Botanical raw-material forms — chosen to match the part of the plant
     actually traded, so a root does not get drawn as a leaf. */
  | "root"
  | "fruit"
  | "spiky-fruit"
  | "seed"
  | "leaf"
  | "rhizome"
  | "pod"
  | "resin"
  | "botanical"

export interface ProductCategory {
  slug: CategorySlug
  name: string
  /** One-line positioning used on cards and in the mega menu. */
  tagline: string
  /** Card / meta description length. */
  description: string
  /** Full intro paragraph on the category page. */
  intro: string
  /** Optional sub-grouping shown as filter chips on the category page. */
  groups?: string[]
  /** Buyer-guide paragraphs shown below the product grid, each under its own H2. Facts only. */
  buyerNotes?: { heading: string; paragraphs: string[] }[]
  /** Category-level buyer questions, rendered on the category page with FAQPage schema. Facts only. */
  faqs?: { question: string; answer: string }[]
  /** Slug of the product whose image represents the category on tiles. Defaults to the first product. */
  cover?: string
  seo: { title: string; description: string }
}

export interface Product {
  slug: string
  name: string
  category: CategorySlug
  /** Sub-group within a category (currently used by Ayurvedic Products). */
  group?: string
  /** Short line used on cards and in search results. */
  summary: string
  /** Longer overview paragraph on the product page. */
  overview?: string

  casNumber?: string
  /** Accepted botanical (Latin) name of a plant raw material: the botanical counterpart of a CAS number. */
  botanicalName?: string
  /** Plant part traded under this listing, e.g. "Root", "Fruit", "Leaf". */
  plantPart?: string
  molecularFormula?: string
  molecularWeight?: string
  typicalGrade?: string
  physicalForm?: string

  appearance?: string
  odor?: string
  boilingPoint?: string
  meltingPoint?: string
  density?: string
  solubility?: string
  storage?: string

  /** Overrides the motif inferred from category and physical form. */
  visual?: VisualForm
  /** Material colour used by the product illustration, where it is characteristic. */
  tone?: string

  synonyms?: string[]
  applications: string[]
  keywords: string[]
  /** Forms the product is supplied in, as confirmed by the company, e.g. powder, granules, solution. */
  forms?: string[]
  /** Standard pack sizes per form, as confirmed by the company. */
  packaging?: { form: string; sizes: string[] }[]
  /** Carrier bases a solution form is supplied in. */
  solutionBases?: string[]
  /** Buyer questions answered on the product page (and in its FAQPage schema). Facts only. */
  faqs?: { question: string; answer: string }[]
  /** General published context about the substance, clearly labelled in the UI. */
  technicalNote?: string
  /** Overrides the generated meta description when a hand-written one reads better. */
  seo?: { title?: string; description?: string }
  /**
   * True only for products the firm manufactures itself (custom manufacturing).
   * Traded products leave this unset, so structured data never claims manufacture.
   */
  madeInHouse?: boolean
  /** PubChem compound ID, for products without a structure drawing (e.g. elements). */
  pubchemCid?: number
  /**
   * Harmonised System code used on the company's own shipping bills. Owner-supplied
   * only — never guessed. Shown on the page, in llms-full.txt and in structured data.
   */
  hsCode?: string
  /** UN dangerous-goods number, where the product is classed as dangerous for transport. */
  unNumber?: string
  /**
   * One-line hazard summary for cards and the product page, from verified data
   * only: the ECHA classification (via PubChem) and the UN number on record.
   */
  hazard?: string
  /** Further registry identifiers (alternative CAS, EC number), shown in structured data. */
  altIdentifiers?: { propertyID: string; value: string }[]
  /** Verified entity pages for the substance (Wikidata, Wikipedia), for structured data. */
  sameAs?: string[]
  /** Qualitative comparison tables on the product page (general facts, never grade figures). */
  comparisons?: { caption: string; columns: string[]; rows: string[][] }[]

  /**
   * Unpublished. The page builds and can be reviewed at its URL, but it is
   * noindex and left out of every listing, count, search, the sitemap and
   * llms.txt. Delete the flag to publish.
   */
  draft?: boolean
  /** Date (YYYY-MM-DD) the page last changed materially: sitemap lastmod and ItemPage dateModified. */
  updated?: string
  /** A mixture or waste stream with no single CAS number; shown as "Not applicable (mixture)". */
  mixture?: boolean
  /** Owner-supplied typical analysis, shown as a table and in structured data. */
  composition?: { component: string; value: string; note?: string }[]
  /** Headline facts shown under the product name instead of CAS / formula (e.g. metal content). */
  highlights?: { label: string; value: string }[]
  /** Qualifies `hsCode`, e.g. "commonly declared; final classification confirmed per shipment". */
  hsCodeNote?: string
  /** Regulatory classifications listed with the key facts, e.g. the Basel Convention entry. */
  regulatory?: { label: string; value: string }[]
  /** Documents offered, where they differ from the standard "COA and SDS on request". */
  documents?: string
  /** WhatsApp and form wording, where a product-specific message works better than the standard one. */
  enquiryMessage?: string
  /**
   * A regulated secondary raw material (spent catalyst, residue) sold only to
   * authorised recyclers. Swaps out the generic export-terms line, the
   * private-label box and the "can you export it?" answer, none of which hold
   * unconditionally for a waste stream.
   */
  wasteStream?: boolean
}
