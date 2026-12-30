import type { Metadata } from "next"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section } from "@/components/layout/layout-primitives"
import { ContactChannels } from "@/components/sections/contact-channels"
import { FaqList } from "@/components/sections/faq-list"
import { CtaBand } from "@/components/sections/cta-band"
import { JsonLd } from "@/components/seo/json-ld"
import { faqSchema, pageMetadata } from "@/lib/seo"
import { faqs } from "@/lib/content/faqs"

export const metadata: Metadata = pageMetadata({
  title: "Buyer FAQs | Enquiries, Specs & Export",
  description:
    "Buyer FAQs for Sheetal Aromatics: what we supply, how to request a quotation, what to include in an enquiry, documents, and how export orders are handled.",
  path: "/faq",
  keywords: ["chemical supplier FAQ", "chemical RFQ questions", "export enquiry India FAQ"],
})

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs trail={[{ name: "Buyer FAQs", href: "/faq" }]} />

      <PageHeader
        eyebrow="Buyer FAQs"
        title="Questions we are asked most"
        description="If your question is not answered here, ask us directly — we would rather give you a specific answer than a generic one."
      />

      <Section spacing="tight">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-start lg:gap-16">
            <FaqList items={faqs} />
            <aside className="surface p-6 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <h2 className="text-item font-semibold">Ask us directly</h2>
              <ContactChannels message="Hello, I have a question about your products." className="mt-2" />
            </aside>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Still have a question?"
        description="Send it with your requirement and we will answer both together."
      />
    </>
  )
}
