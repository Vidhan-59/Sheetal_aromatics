/**
 * Guide authors. Authors are the firm's partners (lib/site-config.ts), so the
 * byline, the About page and the Person structured data all describe the same
 * people. Bios use only verified facts; add credentials here only once the
 * person confirms them.
 */

import { siteConfig } from "@/lib/site-config"

export type AuthorSlug = (typeof siteConfig.partners)[number]["slug"]

export interface Author {
  slug: AuthorSlug
  name: string
  role: string
  /** One or two sentences shown in the author box under each guide. */
  bio: string
  /** Profile anchor on the About page. */
  path: string
}

const bios: Record<AuthorSlug, string> = {
  "vidhan-shah": `Vidhan Shah is a Partner at ${siteConfig.name}, a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, established in ${siteConfig.establishedYear}. The partners handle buyer enquiries themselves.`,
  "shailesh-shah": `Shailesh Shah is a Partner at ${siteConfig.name}, a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, established in ${siteConfig.establishedYear}. The partners handle buyer enquiries themselves.`,
}

export const authors: Author[] = siteConfig.partners.map((p) => ({
  slug: p.slug,
  name: p.name,
  role: p.role,
  bio: bios[p.slug],
  path: `/about#${p.slug}`,
}))

/** Author used when a guide does not name one. */
export const DEFAULT_AUTHOR: AuthorSlug = "vidhan-shah"

export function getAuthor(slug: AuthorSlug | undefined = DEFAULT_AUTHOR): Author {
  return authors.find((a) => a.slug === slug) ?? authors.find((a) => a.slug === DEFAULT_AUTHOR)!
}
