import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, Section, SectionHeading } from "@/components/layout/layout-primitives"
import { CtaBand } from "@/components/sections/cta-band"
import { HowWeQuote } from "@/components/sections/how-we-quote"
import { JsonLd } from "@/components/seo/json-ld"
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

      <Section tone="paper" spacing="tight" className="hex-drift">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Industries served"
            title="Raw materials for the industries our buyers work in"
            description="Each industry has its own grades, documents and questions. Choose yours to see the materials it typically sources from us and the details worth including in an enquiry."
          />

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <li key={industry.slug} className="h-full">
                <article className="tile group flex h-full flex-col p-6">
                  <h2 className="text-lg font-semibold">
                    <Link href={industryHref(industry)} className="after:absolute after:inset-0 hover:text-primary">
                      {industry.name}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{industry.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    {pluralize(productsForIndustry(industry).length, "product")}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="muted" spacing="tight">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight">One product, several industries</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Sheetal Aromatics supplies raw materials to seven industries from Ahmedabad, India. Many of them serve
              more than one: benzyl alcohol is a solvent for inks and coatings and a preservative in personal-care
              products, and sodium benzoate preserves foods and beverages and also works as a corrosion inhibitor. The
              grade, documents and packing differ with the end use, which is why each industry page lists what to
              specify.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              When you enquire, name the end use and the standard you buy to (a pharmacopoeia such as IP, BP, USP or
              EP, a food standard, or a technical grade), with the quantity and destination. That lets us confirm the
              right grade and documents before we quote.
            </p>
          </div>
        </Container>
      </Section>

      <HowWeQuote tone="paper" />

      <CtaBand
        title="Sourcing for a specific application?"
        description="Tell us the product, grade, quantity and destination and we will confirm what can be supplied."
      />
    </>
  )
}
