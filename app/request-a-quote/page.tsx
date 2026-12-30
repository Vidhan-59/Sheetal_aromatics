import type { Metadata } from "next"
import Link from "next/link"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section } from "@/components/layout/layout-primitives"
import { QuoteForm } from "@/components/forms/quote-form"
import { ContactChannels } from "@/components/sections/contact-channels"
import { HowWeQuote } from "@/components/sections/how-we-quote"
import { TrustPoints } from "@/components/sections/trust-points"
import { pageMetadata } from "@/lib/seo"
import { siteConfig } from "@/lib/site-config"
import { productCategories } from "@/lib/catalogue"

export const metadata: Metadata = pageMetadata({
  title: "Request a Quote | Product Enquiry",
  description:
    `Request a quotation for aromatic chemicals, PTCs, pharma intermediates, essential oils, Ayurvedic and food ingredients. ${siteConfig.incoterms} from India.`,
  path: "/request-a-quote",
  keywords: ["request chemical quote India", "chemical RFQ supplier", "aromatic chemicals quotation"],
})

const helps = [
  ["Product", "The exact product name, or a synonym or CAS number you use."],
  ["Quantity", "Trial quantity or regular volume — both are useful."],
  ["Specification", "Grade, assay, marker or impurity limits you work to."],
  ["Packing", "Required pack size, material and labelling."],
  ["Destination", "Port or city, and incoterms if you have a preference."],
]

export default function RequestQuotePage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Request a Quote", href: "/request-a-quote" }]} />

      <PageHeader
        eyebrow="Quotation request"
        title="Request a quote"
        description="Tell us what you need and we will respond with availability, specification confirmation and pricing. Enquiries are answered by the partners directly."
      >
        <TrustPoints layout="row" className="mt-6" />
      </PageHeader>

      <Section tone="muted" spacing="tight">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start lg:gap-12">
            {/* ?product= is read in the browser, so this page is served as static HTML. */}
            <QuoteForm prefillFromUrl />

            <aside className="space-y-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <div>
                <h2 className="text-item font-semibold">What to include</h2>
                <dl className="mt-3 divide-y divide-border border-y border-border text-sm">
                  {helps.map(([term, detail]) => (
                    <div key={term} className="py-2.5">
                      <dt className="font-medium">{term}</dt>
                      <dd className="mt-0.5 leading-relaxed text-muted-foreground">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h2 className="text-item font-semibold">Prefer another channel?</h2>
                <ContactChannels
                  message="Hello, I would like to request a quotation from Sheetal Aromatics."
                  className="mt-3 border-y border-border"
                />
              </div>
            </aside>
          </div>

          <div className="mt-12 border-t border-line-strong pt-8">
            <h2 className="text-item font-semibold">Browse first</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {productCategories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/products/${category.slug}`} className="tag">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <HowWeQuote tone="paper" />
    </>
  )
}
