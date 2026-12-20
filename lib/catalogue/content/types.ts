/**
 * Long-form product copy, kept out of lib/catalogue/products/ so the catalogue
 * module (which the header quick search loads in the browser) stays small.
 * Only server components read these files.
 *
 * Accuracy rules (same as the catalogue):
 *  - Facts about the substance only: identity, published chemistry, documented
 *    industrial uses, general handling guidance.
 *  - No price, MOQ, stock, origin, certification or specification is asserted
 *    beyond what lib/catalogue/products/ already states.
 *  - No health, medicinal or therapeutic claims, especially for Ayurvedic
 *    raw materials.
 */
/** A long-form section on the product page, rendered under its own H2. */
export interface ProductSection {
  heading: string
  paragraphs: string[]
  list?: string[]
  /** Internal links shown after the section's text. */
  links?: { label: string; href: string }[]
}

export interface ProductContent {
  /** Product page overview paragraph. Only used when the catalogue entry has none. */
  overview?: string
  /** Buyer questions for the product page and its FAQPage schema. Only used when the catalogue entry has none. */
  faqs?: { question: string; answer: string }[]
  /** Long-form sections (composition, buyers, process, regulation, handling, quoting). */
  sections?: ProductSection[]
}

export type ProductContentMap = Record<string, ProductContent>
