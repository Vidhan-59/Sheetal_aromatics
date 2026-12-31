/* eslint-disable @next/next/no-img-element -- pre-sized WebP renditions with a hand-written srcset; the
   Next image optimiser is disabled for this site (see next.config.mjs). */
"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

export interface ShowcaseItem {
  name: string
  href: string
  category: string
  /** Identifier rows, exactly as on the product page. */
  rows: { label: string; value: string; kind?: "ident" | "formula" | "latin" }[]
  /** 600×450 rendition; the 800 px one is derived from it. */
  image: string
  alt: string
}

/**
 * The home page's product panel: one specification sheet at a time, with the
 * products of different groups to pick from. It never moves on its own, so
 * nothing changes while a visitor is reading.
 */
export function HeroShowcase({ items }: { items: ShowcaseItem[] }) {
  const [index, setIndex] = useState(0)
  /** Pictures after the first are requested when first chosen (or pointed at). */
  const [wanted, setWanted] = useState<Record<number, true>>({ 0: true })
  const item = items[index]
  const want = (i: number) => setWanted((prev) => (prev[i] ? prev : { ...prev, [i]: true }))

  return (
    <div className="text-foreground">
      <div className="on-light overflow-hidden rounded-xl bg-card shadow-[0_40px_80px_-40px_rgb(0_0_0/0.75)]">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          {items.map((entry, i) =>
            wanted[i] ? (
              <img
                key={entry.href}
                src={entry.image}
                srcSet={`${entry.image} 600w, ${entry.image.replace(/-600\.webp$/, "-800.webp")} 800w`}
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 90vw"
                width={800}
                height={600}
                alt={i === index ? entry.alt : ""}
                aria-hidden={i === index ? undefined : true}
                decoding="async"
                className={cn(
                  "absolute inset-0 size-full object-cover transition-opacity duration-500",
                  i === index ? "opacity-100" : "opacity-0",
                )}
              />
            ) : null,
          )}
        </div>

        <div className="p-5 sm:p-6" aria-live="polite">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-caption text-accent">{item.category}</p>
              <p className="mt-0.5 font-display text-subheading font-semibold">{item.name}</p>
            </div>
            <Link href={item.href} className="link-underline mt-1 shrink-0 text-sm">
              View product
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
          {/* Always three rows, so the panel keeps its height when the product changes. */}
          <dl className="mt-4 text-sm">
            {item.rows.map((row) => (
              <div key={row.label} className="flex justify-between gap-6 border-t border-border py-2 last:pb-0">
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd
                  className={cn(
                    "text-right font-medium",
                    row.kind === "ident" && "ident",
                    row.kind === "latin" && "italic",
                  )}
                >
                  {row.kind === "formula" ? <Formula value={row.value} /> : row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div role="group" aria-label="Choose a product to preview" className="mt-3 grid grid-cols-6 gap-2">
        {items.map((entry, i) => (
          <button
            key={entry.href}
            type="button"
            aria-pressed={i === index}
            aria-label={entry.name}
            onPointerEnter={() => want(i)}
            onFocus={() => want(i)}
            onClick={() => {
              want(i)
              setIndex(i)
            }}
            className="aspect-[4/3] overflow-hidden rounded-md border-2 border-transparent opacity-70 transition-[opacity,border-color] duration-200 hover:opacity-100 aria-pressed:border-brass-400 aria-pressed:opacity-100"
          >
            <img
              src={entry.image.replace(/-600\.webp$/, "-400.webp")}
              width={400}
              height={300}
              alt=""
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-forest-100/70">
        Six of the products in our catalogue. Pictures are illustrative; grade and packing are confirmed per enquiry.
      </p>
    </div>
  )
}

function Formula({ value }: { value: string }) {
  return (
    <span className="ident">
      {(value.match(/[A-Za-z()]+|\d+/g) ?? [value]).map((part, i) =>
        /^\d+$/.test(part) ? (
          <sub key={i} className="text-[0.72em]">
            {part}
          </sub>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  )
}
