import { FileCheck2 } from "lucide-react"

import { Container, Section } from "@/components/layout/layout-primitives"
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
            <h2 className="text-2xl font-semibold tracking-tight">How quoting works</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="self-start rounded-lg border border-border bg-card p-6">
            <h3 className="flex items-center gap-2 font-semibold">
              <FileCheck2 aria-hidden="true" className="h-4 w-4 text-accent" />
              Documents we provide
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {documents.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {doc}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Price, minimum order quantity, packing and lead time are confirmed per enquiry; there is no public price
              list.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
