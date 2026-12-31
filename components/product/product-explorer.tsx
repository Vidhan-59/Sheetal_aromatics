"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { X } from "lucide-react"

import { FilterChip, FilterInput } from "@/components/product/filter-controls"
import { Button } from "@/components/ui/button"
import { afterPaint, applyListFilter, CATALOGUE_QUERY_EVENT } from "@/lib/catalogue/list-filter"

/**
 * Catalogue browser: free-text search plus a category filter over a
 * server-rendered product grid (passed as children). Filtering shows and hides
 * those cards in place, so the page ships no catalogue JavaScript and the full
 * grid is in the initial HTML. The query is mirrored into the URL with
 * replaceState, so a result set can be shared without a navigation per keystroke.
 */
export function ProductExplorer({
  categories,
  total,
  children,
}: {
  categories: { slug: string; name: string; count: number }[]
  total: number
  children: ReactNode
}) {
  const listRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("")
  const [shown, setShown] = useState(total)
  const [ready, setReady] = useState(false)

  // Read ?q= and ?category= after mount instead of via useSearchParams, which would
  // render this whole section on the client and drop the grid from the static HTML.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    // Anything typed before this script arrived comes first.
    setQuery((typed) => typed || (params.get("q") ?? ""))
    setCategory(params.get("category") ?? "")
    setReady(true)
    const onQuery = (event: Event) => {
      setQuery((event as CustomEvent<string>).detail)
      setCategory("")
    }
    window.addEventListener(CATALOGUE_QUERY_EVENT, onQuery)
    return () => window.removeEventListener(CATALOGUE_QUERY_EVENT, onQuery)
  }, [])

  useEffect(() => {
    if (!ready) return
    return afterPaint(() => {
      if (listRef.current) setShown(applyListFilter(listRef.current, { query, attr: "category", value: category }))
      // This runs a moment after the tap; the visitor may have opened another page by then.
      if (window.location.pathname !== "/products") return
      // Start from the current query string so campaign parameters (utm_*, gclid) survive for GA's page_location.
      const params = new URLSearchParams(window.location.search)
      if (query.trim()) params.set("q", query.trim())
      else params.delete("q")
      if (category) params.set("category", category)
      else params.delete("category")
      const qs = params.toString()
      window.history.replaceState(window.history.state, "", qs ? `/products?${qs}` : "/products")
    })
  }, [query, category, ready])

  const filtering = Boolean(query.trim() || category)
  const clear = () => {
    setQuery("")
    setCategory("")
  }

  return (
    <div className="lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-x-10">
      {/* A side column that stays in view on wide screens; a search box and one scrolling row of filters above the list on small ones. */}
      <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
        <FilterInput
          id="catalogue-search"
          label="Search products"
          placeholder="Name, CAS or use"
          value={query}
          onChange={setQuery}
        />
        <div className="chip-row filter-list mt-4" role="group" aria-label="Filter by category">
          <FilterChip active={category === ""} onClick={() => setCategory("")} count={total}>
            All categories
          </FilterChip>
          {categories.map((c) => (
            <FilterChip key={c.slug} active={category === c.slug} onClick={() => setCategory(c.slug)} count={c.count}>
              {c.name}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="mt-5 lg:mt-0">
        <div className="flex min-h-12 items-center justify-between gap-4 text-sm text-muted-foreground">
          <p aria-live="polite">
            {shown} of {total} products
          </p>
          {filtering && (
            <Button variant="ghost" size="sm" onClick={clear}>
              <X aria-hidden="true" />
              Clear filters
            </Button>
          )}
        </div>

        <div ref={listRef} className="mt-2">
          {children}
        </div>

        {shown === 0 && (
          <div className="rounded-lg border border-dashed border-line-strong bg-card px-6 py-14 text-center">
            <h3 className="text-subheading font-semibold">No products match “{query.trim()}”</h3>
            <p className="mx-auto mt-3 max-w-md text-body text-muted-foreground">
              Our catalogue lists what we supply most often. If you need a product that is not listed, send us the
              specification and we will tell you what can be arranged.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href={`/request-a-quote?product=${encodeURIComponent(query.trim())}`}>Send a specification</Link>
              </Button>
              <Button variant="outline" onClick={clear}>
                Clear filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
