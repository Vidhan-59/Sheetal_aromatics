import type { Metadata } from "next"
import Link from "next/link"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section } from "@/components/layout/layout-primitives"
import { CtaBand } from "@/components/sections/cta-band"
import { HowWeQuote } from "@/components/sections/how-we-quote"
import { JsonLd } from "@/components/seo/json-ld"
import { Button } from "@/components/ui/button"
import { collectionSchema, pageMetadata } from "@/lib/seo"
import { industries, industryHref, productsForIndustry } from "@/lib/content/industries"
import { pluralize } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "Industries Served | Chemical Supply",
  description:
    "Raw materials for pharmaceutical, food & beverage, fragrance, cosmetics, Ayurvedic, chemical synthesis and industrial manufacturers. Ahmedabad, India.",
  path: "/industries",
})

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={collectionSchema(
          "Industries served",
          "Raw materials supplied by Sheetal Aromatics, grouped by the industries that use them.",
          "/industries",
          industries.map((i) => ({ name: i.name, href: industryHref(i) })),
        )}
      />
      <Breadcrumbs trail={[{ name: "Industries", href: "/industries" }]} />

      <PageHeader
        eyebrow="Industries served"
        title="Raw materials for the industries our buyers work in"
        description="Each industry has its own grades, documents and questions. Choose yours to see the materials it typically sources from us and the details worth including in an enquiry."
      />

      <Section tone="muted" spacing="tight">
        <Container>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <article className="tile flex h-full flex-col p-6">
                  <h2 className="tile-title text-item font-semibold">
                    <Link href={industryHref(industry)} className="cover-link">
                      {industry.name}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{industry.summary}</p>
                  <p className="mt-5 flex items-center justify-between border-t border-border pt-3 text-caption text-muted-foreground">
                    {pluralize(productsForIndustry(industry).length, "product")}
                    <span aria-hidden="true" className="arrow text-primary" />
                  </p>
                </article>
              </li>
            ))}
            <li>
              <div className="on-dark flex h-full flex-col rounded-lg bg-forest-800 p-6 text-white">
                <h2 className="text-item font-semibold">Not sure which one fits?</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-100/85">
                  Tell us the end use and the standard you buy to, and we will confirm the right grade.
                </p>
                <Button asChild size="sm" variant="brass" className="mt-5 self-start">
                  <Link href="/request-a-quote">Send your requirement</Link>
                </Button>
              </div>
            </li>
          </ul>
        </Container>
      </Section>

      <Section spacing="tight">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="text-heading font-semibold">One product, several industries</h2>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Sheetal Aromatics supplies raw materials to seven industries from Ahmedabad, India. Many of them serve
                more than one: benzyl alcohol is a solvent for inks and coatings and a preservative in personal-care
                products, and sodium benzoate preserves foods and beverages and also works as a corrosion inhibitor. The
                grade, documents and packing differ with the end use, which is why each industry page lists what to
                specify.
              </p>
              <p>
                When you enquire, name the end use and the standard you buy to (a pharmacopoeia such as IP, BP, USP or
                EP, a food standard, or a technical grade), with the quantity and destination. That lets us confirm the
                right grade and documents before we quote.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <HowWeQuote tone="muted" />

      <CtaBand
        title="Sourcing for a specific application?"
        description="Tell us the product, grade, quantity and destination and we will confirm what can be supplied."
      />
    </>
  )
}
