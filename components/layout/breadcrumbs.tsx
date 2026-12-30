import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { Container } from "@/components/layout/layout-primitives"
import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbSchema } from "@/lib/seo"

export interface Crumb {
  name: string
  href: string
}

/**
 * Breadcrumbs are passed explicitly rather than derived from the URL so the
 * labels read like the pages they point at ("Ayurvedic Products", not
 * "Ayurvedic-products") and so the emitted BreadcrumbList matches what is on
 * screen. Always one line: a long page title is shortened with an ellipsis (it is
 * the page's heading just below).
 */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const full: Crumb[] = [{ name: "Home", href: "/" }, ...trail]

  return (
    <>
      <JsonLd data={breadcrumbSchema(full)} />
      <nav aria-label="Breadcrumb" className="border-b border-border bg-muted/70" data-no-print="">
        <Container>
          <ol className="flex h-11 items-center overflow-hidden whitespace-nowrap text-caption">
            {full.map((crumb, i) => {
              const last = i === full.length - 1
              return (
                <li key={crumb.href} className={last ? "flex min-w-0 items-center" : "flex shrink-0 items-center"}>
                  {i > 0 && (
                    <ChevronRight aria-hidden="true" className="mx-1.5 size-3.5 shrink-0 text-muted-foreground/60" />
                  )}
                  {last ? (
                    <span aria-current="page" className="truncate font-medium text-foreground">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="inline-flex min-h-6 items-center rounded-sm text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              )
            })}
          </ol>
        </Container>
      </nav>
    </>
  )
}
