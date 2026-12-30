import Link from "next/link"

import { industries, industryHref } from "@/lib/content/industries"

/** The industries we supply, as a two-column list of links. */
export function IndustryList() {
  return (
    <ul className="grid gap-x-10 border-t border-border sm:grid-cols-2">
      {industries.map((industry) => (
        <li key={industry.slug} className="border-b border-border">
          <Link href={industryHref(industry)} className="tile-row group flex h-full items-start gap-4 py-4 pr-3">
            <span className="flex-1">
              <span className="tile-title block font-semibold">{industry.name}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{industry.summary}</span>
            </span>
            <span aria-hidden="true" className="arrow mt-1 text-primary" />
          </Link>
        </li>
      ))}
      <li className="border-b border-border">
        <Link href="/industries" className="tile-row flex h-full items-start gap-4 py-4 pr-3">
          <span className="flex-1">
            <span className="tile-title block font-semibold">All industries</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
              Compare what each industry buys, and which products it uses.
            </span>
          </span>
          <span aria-hidden="true" className="arrow mt-1 text-primary" />
        </Link>
      </li>
    </ul>
  )
}
