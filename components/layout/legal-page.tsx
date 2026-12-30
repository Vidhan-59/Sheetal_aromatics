import type React from "react"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section } from "@/components/layout/layout-primitives"

/**
 * Shared shell for policy pages. Content is intentionally plain and factual —
 * these are drafted for review by the company's own legal adviser before
 * publication, not as legal advice.
 */
export function LegalPage({
  title,
  intro,
  path,
  updated,
  children,
}: {
  title: string
  intro: string
  path: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <>
      <Breadcrumbs trail={[{ name: title, href: path }]} />

      <PageHeader eyebrow={`Last updated ${updated}`} title={title} description={intro} />

      <Section spacing="tight">
        <Container>
          <div className="prose-site max-w-3xl space-y-10 [&_h2]:text-subheading [&_p]:mt-3 [&_ul]:mt-3">{children}</div>

          <p className="mt-14 max-w-3xl border-t border-border pt-6 text-caption leading-relaxed text-muted-foreground">
            This page is provided for information about how this website operates. It is not legal advice, and it does
            not replace the terms agreed in a specific purchase order, sales contract or proforma invoice. Where this
            page and an agreed contract differ, the contract governs.
          </p>
        </Container>
      </Section>
    </>
  )
}
