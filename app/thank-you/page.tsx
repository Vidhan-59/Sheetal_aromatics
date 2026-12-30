import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { Check } from "lucide-react"

import { HexIcon } from "@/components/brand/hex-icon"
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { Button } from "@/components/ui/button"
import { Container, Section, Steps } from "@/components/layout/layout-primitives"
import { EnquiryReference, EnquiryReferencePlaceholder } from "@/components/forms/enquiry-reference"
import { pageMetadata } from "@/lib/seo"
import { siteConfig, whatsappLink } from "@/lib/site-config"

/**
 * Shown after an enquiry is delivered. It is the conversion URL for Meta
 * custom conversions and GA4 (URL contains /thank-you), so it is noindex and
 * not in the sitemap. The reference number comes from ?ref= in the browser.
 */
export const metadata: Metadata = pageMetadata({
  title: "Enquiry received",
  description: `Thank you for your enquiry to ${siteConfig.name}. Your reference number and what happens next.`,
  path: "/thank-you",
  index: false,
})

const nextSteps = [
  {
    title: "We check your requirement",
    body: "The partners read every enquiry and confirm the grade, quantity and documents you asked for.",
  },
  {
    title: "You receive a quotation",
    body: "We reply by email, or on WhatsApp if you gave a number, with availability and a price on the terms you asked for.",
  },
  {
    title: "Documents on request",
    body: "A certificate of analysis and safety data sheet can be shared for the grade being quoted.",
  },
]

export default function ThankYouPage() {
  return (
    <div className="hex-field">
      <Section spacing="tight">
        <Container size="narrow">
          <HexIcon icon={Check} />
          <h1 className="mt-5 text-title font-semibold">Thank you, your enquiry has been received</h1>
          <p className="mt-4 text-lead text-muted-foreground">
            Your enquiry has reached our team. Any confirmation email we send you quotes the same reference number.
          </p>
          <Suspense fallback={<EnquiryReferencePlaceholder />}>
            <EnquiryReference />
          </Suspense>

          <h2 className="mt-12 text-subheading font-semibold">What happens next</h2>
          <Steps steps={nextSteps} className="mt-6" />

          <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-8">
            <Button asChild size="lg" variant="outline">
              <a href={whatsappLink("Hello, I have just sent an enquiry from your website.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Follow up on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link href="/products">Browse more products</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  )
}
