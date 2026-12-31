"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ArrowRight, Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn, pluralize } from "@/lib/utils"
import { CATALOGUE_QUERY_EVENT } from "@/lib/catalogue/list-filter"
import type * as Catalogue from "@/lib/catalogue"
import type { NavSection } from "@/lib/navigation"

const SHOWN = 8

/**
 * Product search, one tap away on every page and at every screen size. The
 * catalogue is small enough to filter in the browser, so results appear while
 * the buyer types. Enter opens the highlighted product, or the full results page.
 *
 * The catalogue is loaded when the pointer nears the button or the panel opens,
 * not with the page: the header is on every page, and importing it statically
 * would put the whole product database into every page's first JavaScript.
 */
export function HeaderSearch({ popular }: { popular?: NavSection }) {
  const router = useRouter()
  const pathname = usePathname()
  const listId = useId()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(-1)
  const [catalogue, setCatalogue] = useState<typeof Catalogue | null>(null)
  const listRef = useRef<HTMLUListElement>(null)

  function loadCatalogue() {
    if (!catalogue) import("@/lib/catalogue").then((mod) => setCatalogue(mod))
  }

  useEffect(() => setOpen(false), [pathname])

  // Keep the highlighted row in view while moving through a long list with the arrow keys.
  useEffect(() => {
    if (active >= 0) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" })
  }, [active])

  const term = query.trim()
  const matches = useMemo(() => (catalogue && term ? catalogue.searchProducts(term) : []), [catalogue, term])
  const results = matches.slice(0, SHOWN)
  const noMatch = Boolean(catalogue && term && matches.length === 0)

  function onOpenChange(next: boolean) {
    setOpen(next)
    if (next) loadCatalogue()
    else {
      setQuery("")
      setActive(-1)
    }
  }

  function showAll() {
    if (!term) return
    // Already on /products: the mounted explorer picks the query up from this event.
    if (window.location.pathname === "/products") {
      window.dispatchEvent(new CustomEvent(CATALOGUE_QUERY_EVENT, { detail: term }))
    }
    router.push(`/products?q=${encodeURIComponent(term)}`)
    onOpenChange(false)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!results.length) return
      event.preventDefault()
      setActive((i) =>
        event.key === "ArrowDown" ? Math.min(i + 1, results.length - 1) : Math.max(i - 1, -1),
      )
    } else if (event.key === "Enter") {
      event.preventDefault()
      const chosen = results[active]
      if (chosen && catalogue) {
        router.push(catalogue.productHref(chosen))
        onOpenChange(false)
      } else {
        showAll()
      }
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        aria-label="Search products"
        onPointerEnter={loadCatalogue}
        onFocus={loadCatalogue}
        // From 1280 px a field-like button. When a visitor sets wider text spacing (WCAG 1.4.12) it shrinks
        // back to its icon so the bar still fits: the word then wraps to a second, hidden line.
        className="btn btn-ghost btn-icon xl:w-32 xl:min-w-11 xl:shrink xl:flex-wrap xl:content-start xl:justify-start xl:overflow-hidden xl:border-line-strong xl:bg-card xl:px-3.5 xl:text-sm xl:font-normal xl:text-muted-foreground"
      >
        <Search aria-hidden="true" className="xl:h-full xl:w-4" />
        <span aria-hidden="true" className="hidden xl:inline">
          Search
        </span>
      </SheetTrigger>

      <SheetContent
        side="top"
        aria-describedby={undefined}
        className="max-h-dvh"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) onOpenChange(false)
        }}
      >
        <SheetTitle className="sr-only">Search products</SheetTitle>

        <form
          role="search"
          className="border-b border-border"
          onSubmit={(event) => {
            event.preventDefault()
            showAll()
          }}
        >
          <div className="mx-auto flex h-18 max-w-4xl items-center gap-3 px-4 sm:px-6 lg:h-22">
            <Search aria-hidden="true" className="size-5 shrink-0 text-accent" />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(-1)
              }}
              onKeyDown={onKeyDown}
              placeholder="Name or CAS number"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="search"
              aria-label="Product name, synonym or CAS number"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
              // The dialog's border and caret show where typing goes, so the field itself draws no second ring.
              className="h-full min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-500 lg:text-subheading [&::-webkit-search-cancel-button]:hidden"
            />
            <SheetClose asChild>
              <Button variant="ghost" size="icon" aria-label="Close search" className="-mr-2.5">
                <X aria-hidden="true" className="size-6" />
              </Button>
            </SheetClose>
          </div>
        </form>

        <div data-lenis-prevent="" className="overflow-y-auto overscroll-contain">
          <div className="mx-auto max-w-4xl px-4 pb-8 pt-5 sm:px-6">
            <p aria-live="polite" className="label px-3">
              {!term
                ? popular?.title
                : !catalogue
                  ? "Loading the catalogue…"
                  : noMatch
                    ? `No product matches “${term}”`
                    : `${pluralize(matches.length, "product")} for “${term}”`}
            </p>

            {!term && popular && (
              <ul className="mt-2 grid sm:grid-cols-2 sm:gap-x-4">
                {popular.items.map((item) => (
                  <li key={item.href} className="border-b border-border">
                    <Link href={item.href} className={rowClass}>
                      <span className="tile-title font-medium">{item.label}</span>
                      {item.meta && <span className="ident shrink-0 text-xs text-muted-foreground">{item.meta}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {/* The listbox stays in the page so aria-controls always points at it. Focus stays in the
                field (aria-activedescendant), so the links are kept out of the tab order. */}
            <ul ref={listRef} id={listId} role="listbox" aria-label="Matching products" className="mt-2">
              {catalogue &&
                results.map((product, i) => (
                  <li
                    key={product.slug}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    className="border-b border-border"
                  >
                    <Link
                      href={catalogue.productHref(product)}
                      tabIndex={-1}
                      onPointerMove={() => setActive(i)}
                      className={cn(rowClass, i === active && "bg-forest-50")}
                    >
                      <span className="min-w-0">
                        <span className="tile-title block font-medium">{product.name}</span>
                        <span className="block text-caption text-muted-foreground">
                          {catalogue.categoryName(product.category)}
                        </span>
                      </span>
                      {product.casNumber && (
                        <span className="ident shrink-0 text-caption text-muted-foreground">CAS {product.casNumber}</span>
                      )}
                    </Link>
                  </li>
                ))}
            </ul>

            {term && matches.length > 0 && (
              <Button variant="outline" className="mt-5" onClick={showAll}>
                See all results on the products page
                <ArrowRight aria-hidden="true" />
              </Button>
            )}

            {noMatch && (
              <div className="mt-3 px-3">
                <p className="max-w-xl text-body text-muted-foreground">
                  Check the spelling, or try the CAS number. Our catalogue lists what we supply most often, so if the
                  product is not here, ask us and we will tell you what can be arranged.
                </p>
                <Button asChild className="mt-5">
                  <Link href={`/request-a-quote?product=${encodeURIComponent(term)}`}>
                    Ask for “{term.length > 24 ? `${term.slice(0, 24)}…` : term}”
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

const rowClass = "tile-row flex min-h-12 items-center justify-between gap-4 rounded-sm px-3 py-2.5 text-body leading-snug"
