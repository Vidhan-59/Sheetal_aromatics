import { FileCheck2 } from "lucide-react"

import { Container, Section, Steps } from "@/components/layout/layout-primitives"
import { siteConfig } from "@/lib/site-config"

/**
 * How an enquiry turns into a quotation, and the documents that come with an
 * order. Shared by the quote, contact, category and industries pages. Every
 * statement repeats something the site already commits to (no response-time,
 * price or MOQ promises).
 */
const steps = [
  {
    title: "Send your requirement",
    body: "The product name, a synonym or CAS number; the quantity (trial and regular); the grade, assay or pharmacopoeia you buy to; packing; and the delivery city or port. Use the quote form, WhatsApp or email.",
  },
  {
    title: "We confirm the specification",
    body: "The partners check what can be supplied against your specification and the documents you need, and ask if anything is unclear before quoting.",
  },
  {
    title: "You receive a quotation",
    body: `Availability, price and packing: on ${siteConfig.incoterms} terms for export, or delivered within India with a GST invoice.`,
  },
  {
    title: "Documents and samples",
    body: "The certificate of analysis and safety data sheet for the grade quoted, and a sample where one is available, before a regular order.",
  },
]

const documents = [
  "Certificate of analysis (COA)",
  "Safety data sheet (SDS)",
  "GST tax invoice for orders within India",
  "Commercial invoice, packing list and certificate of origin for export",
  "Dangerous-goods declaration and UN-specification packing where a product needs them",
]

export function HowWeQuote({ tone = "paper" }: { tone?: "paper" | "muted" }) {
  return (
    <Section tone={tone} spacing="tight">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <h2 className="text-heading font-semibold">How quoting works</h2>
            <Steps steps={steps} className="mt-8" />
          </div>
          <div className="surface self-start p-6 sm:p-7">
            <h3 className="flex items-center gap-2.5 text-item font-semibold">
              <FileCheck2 aria-hidden="true" className="size-5 text-accent" />
              Documents we provide
            </h3>
            <ul className="mt-4 divide-y divide-border text-body text-muted-foreground">
              {documents.map((doc) => (
                <li key={doc} className="py-2.5">
                  {doc}
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-border pt-4 text-caption text-muted-foreground">
              Price, minimum order quantity, packing and lead time are confirmed per enquiry; there is no public price
              list.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
