"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

import { FilterChip, FilterInput } from "@/components/product/filter-controls"
import { Button } from "@/components/ui/button"
import { afterPaint, applyListFilter } from "@/lib/catalogue/list-filter"
import { pluralize } from "@/lib/utils"

/**
 * An optional group filter plus a text filter over the server-rendered list
 * passed as children (the products of a category, or the guides). Kept local to
 * the page — it does not rewrite the URL, so the page stays canonical and never
 * generates crawlable filter permutations.
 */
export function CategoryGrid({
  id,
  noun = "product",
  label = "Filter products in this category",
  placeholder = "Filter by name or CAS number",
  groups,
  total,
  children,
}: {
  id: string
  /** What the list holds, in the singular. */
  noun?: string
  label?: string
  placeholder?: string
  groups?: { name: string; count: number }[]
  total: number
  children: ReactNode
}) {
  const listRef = useRef<HTMLDivElement>(null)
  const [group, setGroup] = useState("")
  const [query, setQuery] = useState("")
  const [shown, setShown] = useState(total)

  useEffect(
    () =>
      afterPaint(() => {
        if (listRef.current) setShown(applyListFilter(listRef.current, { query, attr: "group", value: group }))
      }),
    [query, group],
  )

  const hasGroups = (groups?.length ?? 0) > 0
  const filtering = Boolean(query.trim() || group)

  return (
    <div>
      {(hasGroups || total > 8) && (
        <div className="mb-8 flex flex-col gap-x-8 gap-y-4 border-b border-border pb-6 md:flex-row md:items-center md:justify-between">
          {hasGroups ? (
            <div className="chip-row" role="group" aria-label="Filter by type">
              <FilterChip active={group === ""} onClick={() => setGroup("")} count={total}>
                All
              </FilterChip>
              {groups?.map((g) => (
                <FilterChip key={g.name} active={group === g.name} onClick={() => setGroup(g.name)} count={g.count}>
                  {g.name}
                </FilterChip>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{pluralize(shown, noun)}</p>
          )}
          <FilterInput
            id={`filter-${id}`}
            label={label}
            placeholder={placeholder}
            value={query}
            onChange={setQuery}
            className="w-full shrink-0 md:w-72 lg:w-80"
          />
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {filtering ? `${pluralize(shown, noun)} shown` : ""}
      </p>

      <div ref={listRef}>{children}</div>

      {shown === 0 && (
        <div className="rounded-lg border border-dashed border-line-strong bg-card px-6 py-12 text-center">
          <p className="text-body text-muted-foreground">No {noun}s match that filter.</p>
          <Button
            variant="outline"
            className="mt-5"
            onClick={() => {
              setQuery("")
              setGroup("")
            }}
          >
            Clear filter
          </Button>
        </div>
      )}
    </div>
  )
}
