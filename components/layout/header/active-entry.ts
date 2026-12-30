import type { NavEntry } from "@/lib/navigation"

/**
 * The one top-level entry to mark as current. The longest matching address wins,
 * so /products/metals belongs to Products. A page that is both a plain link and
 * listed in a menu (Contact is also under Company) marks the link only.
 */
export function activeEntryId(entries: NavEntry[], pathname: string): string | null {
  let id: string | null = null
  let best = 0
  for (const entry of entries) {
    const pages =
      entry.kind === "link"
        ? [entry.href]
        : [entry.href, ...entry.primary.items.map((item) => item.href), ...(entry.alsoMatches ?? [])]
    for (const href of pages) {
      if (pathname !== href && !pathname.startsWith(`${href}/`)) continue
      const score = href.length + (entry.kind === "link" ? 0.5 : 0)
      if (score > best) {
        best = score
        id = entry.id
      }
    }
  }
  return id
}
