/**
 * Buyer guides — practical articles for procurement and technical buyers.
 *
 * Content is general, published chemistry and trade practice. Guides do not
 * state regulatory limits, prices or lead times, and make no claims about
 * Sheetal Aromatics beyond the verified facts in lib/site-config.ts.
 */

import { publishedGuides } from "@/content/guides"
import type { AuthorSlug } from "@/lib/content/authors"
import type { CategorySlug, Product } from "@/lib/catalogue"

export interface GuideTable {
  caption: string
  columns: string[]
  rows: string[][]
}

export interface GuideSection {
  heading: string
  paragraphs: string[]
  list?: string[]
  /** Comparison or reference table shown after the paragraphs and list. */
  table?: GuideTable
}

export interface Guide {
  slug: string
  title: string
  /** Meta description and card summary (≤ 158 characters). */
  description: string
  seoTitle: string
  datePublished: string
  dateModified: string
  /** Byline and Article author (a partner, see lib/content/authors.ts). Defaults to DEFAULT_AUTHOR. */
  author?: AuthorSlug
  readingMinutes: number
  sections: GuideSection[]
  /** Product slugs linked at the end of the guide. */
  relatedProducts: string[]
  /** Slugs of other published guides linked under "Related guides". */
  relatedGuides?: string[]
  /** Industry slugs linked at the end of the guide. */
  relatedIndustries: string[]
  /** Who the guide is written for, shown under the title. */
  audience?: string
  /** Product categories whose pages link to this guide. */
  relatedCategories?: CategorySlug[]
  /** True for buyer guides relevant to every product (quotation, export). */
  appliesToAllProducts?: boolean
  /** Primary sources the guide relies on (regulators, standards bodies). */
  sources?: { label: string; href: string }[]
  /** Short questions and answers at the end of the guide (also FAQPage schema). */
  faqs?: { question: string; answer: string }[]
  /**
   * The guide's headline question, answered in 40–60 words at the top of the page
   * so readers and answer engines get the answer before the detail.
   */
  quickAnswer?: { question: string; answer: string }
}

/**
 * Published guides, newest first. Each guide is one file in content/guides/;
 * content/guides/index.ts is generated (npm run blog:index). Drafts live in
 * blog/drafts/ until they are approved and published (npm run blog:publish).
 */
export const guides: Guide[] = [...publishedGuides].sort((a, b) => b.datePublished.localeCompare(a.datePublished))

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug)
}

/**
 * Guides to show on a product page: guides that name the product first, then
 * guides for its category, then the general buyer guides.
 */
export function guidesForProduct(product: Product, limit = 3): Guide[] {
  const named = guides.filter((g) => g.relatedProducts.includes(product.slug))
  const byCategory = guides.filter((g) => g.relatedCategories?.includes(product.category))
  const general = guides.filter((g) => g.appliesToAllProducts)
  return [...new Set([...named, ...byCategory, ...general])].slice(0, limit)
}

/** Guides to show on a category page: the category's own guides, then the general ones. */
export function guidesForCategory(category: CategorySlug, limit = 3): Guide[] {
  const own = guides.filter(
    (g) => g.relatedCategories?.includes(category),
  )
  const general = guides.filter((g) => g.appliesToAllProducts)
  return [...new Set([...own, ...general])].slice(0, limit)
}
