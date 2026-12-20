/**
 * Product catalogue: the one entry point the rest of the site imports.
 *
 *   types.ts          field definitions and accuracy rules
 *   categories.ts     the categories, in site order
 *   products/*.ts     the products, one file per section — add a product there
 *   content/*.ts      long-form product copy, by slug
 *   images.ts         product photos and structure drawings, by slug
 *
 * Routes, sitemap, search, filters, breadcrumbs and metadata all derive from here.
 */

import { matchScore, searchTerms } from "@/lib/catalogue/search"
import { productCategories } from "@/lib/catalogue/categories"
import type { CategorySlug, Product, ProductCategory, VisualForm } from "@/lib/catalogue/types"
import { aromaticChemicals } from "@/lib/catalogue/products/aromatic-chemicals"
import { essentialOils } from "@/lib/catalogue/products/essential-oils"
import { ayurvedicHerbs } from "@/lib/catalogue/products/ayurvedic-herbs"
import { ayurvedicPowders } from "@/lib/catalogue/products/ayurvedic-powders"
import { metals } from "@/lib/catalogue/products/metals"
import { pharmaIntermediates } from "@/lib/catalogue/products/pharma-intermediates"
import { phaseTransferCatalysts } from "@/lib/catalogue/products/phase-transfer-catalysts"
import { foodPharmaIngredients } from "@/lib/catalogue/products/food-pharma-ingredients"
import { specialtyChemicals } from "@/lib/catalogue/products/specialty-chemicals"

export type * from "@/lib/catalogue/types"
export { productCategories }

/** Order here is the order on the site. */
const catalogue: Product[] = [
  ...aromaticChemicals,
  ...essentialOils,
  ...ayurvedicHerbs,
  ...ayurvedicPowders,
  ...metals,
  ...pharmaIntermediates,
  ...phaseTransferCatalysts,
  ...foodPharmaIngredients,
  ...specialtyChemicals,
]

/** Every product page that is built, drafts included. Only the product route and its share card read this. */
export const allProducts: Product[] = catalogue

/**
 * Published products: every listing, count, search, the sitemap, llms.txt and
 * the quote form's suggestions. Drafts never appear here.
 */
export const productsDatabase: Product[] = catalogue.filter((p) => !p.draft)

/* ------------------------------------------------------------------------ */
/* Derived helpers                                                           */
/* ------------------------------------------------------------------------ */

export const categoriesBySlug = new Map(productCategories.map((c) => [c.slug, c]))

export function getCategory(slug: string): ProductCategory | undefined {
  return categoriesBySlug.get(slug as CategorySlug)
}

export function getProductsByCategory(slug: string): Product[] {
  return productsDatabase.filter((p) => p.category === slug)
}

/** Resolves a product page, drafts included (they build, but stay unlisted and noindex). */
export function getProduct(categorySlug: string, productSlug: string): Product | undefined {
  return allProducts.find((p) => p.category === categorySlug && p.slug === productSlug)
}

export function getProductBySlug(slug: string): Product | undefined {
  return productsDatabase.find((p) => p.slug === slug)
}

export function productHref(product: Product): string {
  return `/products/${product.category}/${product.slug}`
}

export function categoryHref(slug: CategorySlug | string): string {
  return `/products/${slug}`
}

export function categoryName(slug: string): string {
  return getCategory(slug)?.name ?? slug
}

/** The product whose image stands for the category on tiles and cards. */
export function categoryCover(slug: string): Product | undefined {
  const cover = getCategory(slug)?.cover
  return (cover && getProductBySlug(cover)) || productsDatabase.find((p) => p.category === slug)
}

export function countByCategory(slug: string): number {
  return getProductsByCategory(slug).length
}

/** Related products: same category (and sub-group where present) first. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameGroup = productsDatabase.filter(
    (p) => p.slug !== product.slug && p.category === product.category && p.group === product.group,
  )
  const sameCategory = productsDatabase.filter(
    (p) => p.slug !== product.slug && p.category === product.category && !sameGroup.includes(p),
  )
  return [...sameGroup, ...sameCategory].slice(0, limit)
}

/** Maps a product to the visual treatment used by <ProductVisual />. */
export function visualFormFor(product: Product): VisualForm {
  if (product.visual) return product.visual
  if (product.category === "essential-oils") return "oil"
  if (product.category === "metals") return "metal"
  if (product.category === "ayurvedic-products") return product.group === "Powders" ? "powder" : "botanical"
  if (product.category === "pharma-intermediates") return "crystal"
  if (product.category === "phase-transfer-catalysts") return "crystal"

  const form = (product.physicalForm ?? "").toLowerCase()
  if (form.includes("crystal")) return "crystal"
  if (form.includes("powder")) return "powder"
  if (form.includes("liquid")) return "liquid"
  return "solid"
}

/* ------------------------------ Search ---------------------------------- */


function haystack(product: Product): string {
  return [
    product.name,
    product.slug.replace(/-/g, " "),
    categoryName(product.category),
    product.group ?? "",
    product.summary,
    product.overview ?? "",
    product.casNumber ?? "",
    product.molecularFormula ?? "",
    product.physicalForm ?? "",
    product.typicalGrade ?? "",
    ...(product.synonyms ?? []),
    ...product.applications,
    ...product.keywords,
  ]
    .join(" ")
    .toLowerCase()
}

export function searchProducts(query: string, category?: string): Product[] {
  const pool = category ? getProductsByCategory(category) : productsDatabase
  if (!query.trim()) return pool
  const terms = searchTerms(query)

  return pool
    .map((product) => ({ product, score: matchScore(product.name.toLowerCase(), haystack(product), terms) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
    .map((r) => r.product)
}

/**
 * Compact search text for the in-page filters: identifiers, synonyms,
 * applications and keywords, without the long overview prose, so it can sit in
 * the page markup cheaply.
 */
export function productSearchText(product: Product): string {
  return [
    product.name,
    categoryName(product.category),
    product.group ?? "",
    product.summary,
    product.casNumber ?? "",
    product.molecularFormula ?? "",
    product.physicalForm ?? "",
    ...(product.synonyms ?? []),
    ...product.applications,
    ...product.keywords,
  ]
    .join(" ")
    .toLowerCase()
}

/* ------------------------------ SEO copy -------------------------------- */

/**
 * Kept short enough that the brand suffix added by the layout template still
 * fits inside a search result. The CAS number is only worth the characters
 * when the product name itself is short.
 */
/** Longest title shown in full on most search results. */
const TITLE_LIMIT = 60
const BRAND_SUFFIX = " | Sheetal Aromatics"

/**
 * Complete <title> for a product page (rendered as an absolute title). Adds the
 * brand only when it fits within TITLE_LIMIT, so long chemical names are never
 * cut off mid-word in search results.
 */
export function productSeoTitle(product: Product): string {
  if (product.seo?.title) {
    const branded = `${product.seo.title}${BRAND_SUFFIX}`
    return branded.length <= TITLE_LIMIT ? branded : product.seo.title
  }

  // Buyers search by CAS number and abbreviation (README §12), and export is the
  // first market, so those win the characters before the brand suffix does.
  const { name, casNumber: cas } = product
  const abbr = product.synonyms?.find((s) => /^[A-Z][A-Z0-9-]{1,7}$/.test(s) && !name.includes(s))
  const names = abbr ? [`${name} (${abbr})`, name] : [name]

  const candidates = [
    ...(cas
      ? names.flatMap((n) => [
          `${n} CAS ${cas} Supplier & Exporter${BRAND_SUFFIX}`,
          `${n} CAS ${cas} Supplier & Exporter, India`,
          `${n} CAS ${cas} Supplier, India`,
          `${n} CAS ${cas} Supplier`,
        ])
      : []),
    ...names.flatMap((n) => [
      `${n} Supplier & Exporter, India${BRAND_SUFFIX}`,
      `${n} Supplier & Exporter, India`,
      `${n} Exporter from India`,
      `${n} Supplier, India`,
    ]),
    cas ? `${name} | CAS ${cas}` : `${name} Supplier`,
  ]
  return candidates.find((t) => t.length <= TITLE_LIMIT) ?? candidates[candidates.length - 1]
}

/** Kept at or under 158 characters so search results are not truncated. */
export function productSeoDescription(product: Product): string {
  if (product.seo?.description) return product.seo.description

  // Lead with product facts (identity, grade, form, uses); the brand line is short and varies.
  const identity = product.casNumber ? ` (CAS ${product.casNumber})` : ""
  const grade = product.typicalGrade
  const form = product.physicalForm?.toLowerCase()
  const facts = !grade
    ? ""
    : /^\d/.test(grade) && !/oil|solution/i.test(grade)
      ? `${grade} ${form ?? "grade"}`
      : grade.charAt(0).toLowerCase() + grade.slice(1)
  const lead = facts ? `${product.name}${identity}, ${facts},` : `${product.name}${identity}`
  const tails = [
    "Quotes from Sheetal Aromatics, Ahmedabad.",
    "Bulk supply from Ahmedabad, India.",
    "Request a quote.",
  ]
  // Pick the tail by name so neighbouring products don't all end the same way.
  const start = [...product.slug].reduce((n, ch) => n + ch.charCodeAt(0), 0) % 2
  const ordered = [tails[start], tails[1 - start], tails[2]]

  // Short results get one more true line, so snippets use the space search results give them (120–158).
  const extras = ["COA and SDS on request.", "Supplied in India and for export."]
  let fallback: string | undefined
  for (const tail of ordered) {
    for (const count of [3, 2, 1]) {
      const uses = product.applications.slice(0, count).join(", ").toLowerCase()
      const candidate = `${lead} for ${uses}. ${tail}`
      if (candidate.length > 158) continue
      if (candidate.length >= 120) return candidate
      const longer = extras.map((extra) => `${candidate} ${extra}`).find((c) => c.length <= 158)
      if (longer && longer.length >= 120) return longer
      fallback ??= longer ?? candidate
    }
  }
  if (fallback) return fallback
  return `${product.name}${identity} for ${product.applications[0]?.toLowerCase() ?? "industrial use"}. Request a quote.`.slice(0, 158)
}
