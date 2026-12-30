/**
 * Site navigation, built from the catalogue so menus stay in step with the
 * data: a new category, industry or guide appears in the header automatically.
 * Used by the desktop menus, the mobile menu and the header search.
 */

import { countByCategory, getProductBySlug, productCategories, productHref, productsDatabase } from "@/lib/catalogue"
import { industries, industryHref } from "@/lib/content/industries"
import { guides } from "@/lib/content/guides"
import { pluralize } from "@/lib/utils"

export interface NavItem {
  label: string
  href: string
  description?: string
  /** Short detail, e.g. a product count or CAS number. */
  meta?: string
  /** Small picture (176×132), shown in the Products menu. */
  image?: string
}

export interface NavSection {
  title: string
  items: NavItem[]
}

/** A top-level entry that opens a panel. */
export interface NavMenu {
  kind: "menu"
  id: string
  label: string
  /** Overview page for the whole menu. */
  href: string
  overview: { label: string; description: string }
  primary: NavSection
  /** Optional narrow side column. */
  secondary?: NavSection
  /** Show the company's phone, email and hours in the side column. */
  showContact?: boolean
  /** Pages that belong to this menu without being listed in its main column. */
  alsoMatches?: string[]
}

/** A plain top-level link. */
export interface NavLink {
  kind: "link"
  id: string
  label: string
  href: string
  /** Left out of the bar below 1280 px, where there is no room. The page must also be in a menu. */
  wideOnly?: boolean
}

export type NavEntry = NavMenu | NavLink

/** Frequently requested products, featured in the Products menu and the header search. */
const popularProducts = [
  "benzyl-alcohol",
  "sodium-benzoate",
  "denatonium-benzoate",
  "activated-carbon",
  "benzyl-triethyl-ammonium-chloride",
  "tetrabutyl-ammonium-bromide",
  "sorbitol-70-solution",
  "menthol",
]

/** The menu shows the newest guides only; the full list is one click away and would not fit on a laptop screen. */
const GUIDES_IN_MENU = 6

export const navEntries: NavEntry[] = [
  {
    kind: "menu",
    id: "products",
    label: "Products",
    href: "/products",
    overview: {
      label: `All ${productsDatabase.length} products`,
      description: "Search by product name, CAS number or application.",
    },
    primary: {
      title: "Product categories",
      items: productCategories.map((category) => ({
        label: category.name,
        href: `/products/${category.slug}`,
        description: category.tagline,
        meta: String(countByCategory(category.slug)),
        image: `/images/categories/${category.slug}.webp`,
      })),
    },
    secondary: {
      title: "Popular products",
      items: popularProducts
        .map(getProductBySlug)
        .filter((p) => p !== undefined)
        .map((product) => ({
          label: product.name,
          href: productHref(product),
          meta: product.casNumber,
        })),
    },
  },
  {
    kind: "menu",
    id: "industries",
    label: "Industries",
    href: "/industries",
    overview: {
      label: "All industries",
      description: "Materials grouped by the industries that use them.",
    },
    primary: {
      title: "Industries we supply",
      items: industries.map((industry) => ({
        label: industry.name,
        href: industryHref(industry),
        description: industry.summary,
      })),
    },
  },
  { kind: "link", id: "export", label: "Export", href: "/export" },
  { kind: "link", id: "private-label", label: "Private Label", href: "/private-label", wideOnly: true },
  {
    kind: "menu",
    id: "resources",
    label: "Resources",
    href: "/guides",
    alsoMatches: ["/faq"],
    overview: {
      label: `All ${pluralize(guides.length, "buyer guide")}`,
      description: "Practical reading for procurement and technical teams.",
    },
    primary: {
      title: "Latest buyer guides",
      items: guides.slice(0, GUIDES_IN_MENU).map((guide) => ({
        label: guide.title,
        href: `/guides/${guide.slug}`,
        meta: `${guide.readingMinutes} min read`,
      })),
    },
    secondary: {
      title: "Help",
      items: [
        { label: "Buyer FAQs", href: "/faq", description: "Grades, documents, packing and export" },
        { label: "Request a Quote", href: "/request-a-quote", description: "Send your specification" },
      ],
    },
  },
  {
    kind: "menu",
    id: "company",
    label: "Company",
    href: "/about",
    alsoMatches: ["/chemical-supplier-ahmedabad-gujarat"],
    showContact: true,
    overview: {
      label: "About Sheetal Aromatics",
      description: "A partnership firm in Ahmedabad, established 2005.",
    },
    primary: {
      title: "Company",
      items: [
        { label: "About Us", href: "/about", description: "Our history, principles and partners" },
        { label: "Global Supply & Export", href: "/export", description: "How we handle international orders" },
        { label: "Private Labelling", href: "/private-label", description: "Your brand, custom packs and labels" },
        { label: "Contact & Location", href: "/contact", description: "Office, phone, WhatsApp and map" },
      ],
    },
  },
  { kind: "link", id: "contact", label: "Contact", href: "/contact" },
]
