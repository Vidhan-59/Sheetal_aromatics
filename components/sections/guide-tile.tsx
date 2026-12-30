import Link from "next/link"

import { CasText } from "@/components/product/cas-text"
import { categoryName } from "@/lib/catalogue"
import type { Guide } from "@/lib/content/guides"

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" })

/** The product group a guide belongs to; guides about buying in general share one name. */
export function guideTopic(guide: Guide): string {
  const [category] = guide.relatedCategories ?? []
  return category ? categoryName(category) : "Buying & export"
}

/** A buyer guide as a card: used on the guides page and the category pages. */
export function GuideTile({ guide, as: Heading = "h3", summary = false }: { guide: Guide; as?: "h2" | "h3"; summary?: boolean }) {
  return (
    <article className="tile flex h-full flex-col p-5 sm:p-6">
      <p className="flex items-center justify-between gap-4 text-caption text-muted-foreground">
        <span className="font-medium text-accent">{guideTopic(guide)}</span>
        <span className="shrink-0">{guide.readingMinutes} min read</span>
      </p>
      <Heading className="tile-title mt-3 text-item font-semibold leading-snug">
        <Link href={`/guides/${guide.slug}`} className="cover-link">
          <CasText>{guide.title}</CasText>
        </Link>
      </Heading>
      {summary && (
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
          <CasText>{guide.description}</CasText>
        </p>
      )}
      <p className="mt-auto flex items-center justify-between pt-5 text-caption text-muted-foreground">
        <span>
          Updated <time dateTime={guide.dateModified}>{dateFormat.format(new Date(guide.dateModified))}</time>
        </span>
        <span aria-hidden="true" className="arrow text-primary" />
      </p>
    </article>
  )
}
