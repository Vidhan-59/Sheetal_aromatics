"use client"

import type { ReactNode } from "react"
import { Search, X } from "lucide-react"

import { cn } from "@/lib/utils"

/** Search box used by the catalogue and category filters. */
export function FilterInput({
  id,
  label,
  placeholder,
  value,
  onChange,
  className,
}: {
  id: string
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        className="field pl-10 pr-11 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onChange("")
            document.getElementById(id)?.focus()
          }}
          className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  )
}

/** One choice in a row of filters. Exactly one is pressed at a time. */
export function FilterChip({
  active,
  onClick,
  count,
  className,
  children,
}: {
  active: boolean
  onClick: () => void
  count?: number
  className?: string
  children: ReactNode
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={cn("chip", className)}>
      {children}
      {count !== undefined && <span className="chip-count">{count}</span>}
    </button>
  )
}
