import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { CheckCircle2, MessageCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Container, Section } from "@/components/layout/layout-primitives"
import { EnquiryReference } from "@/components/forms/enquiry-reference"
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
  ["We check your requirement", "The partners read every enquiry and confirm the grade, quantity and documents you asked for."],
  ["You receive a quotation", "We reply by email, or on WhatsApp if you gave a number, with availability and a price on the terms you asked for."],
  ["Documents on request", "A certificate of analysis and safety data sheet can be shared for the grade being quoted."],
]

export default function ThankYouPage() {
  return (
    <Section tone="paper">
      <Container size="narrow">
        <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-primary" />
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Thank you, your enquiry has been received</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Your enquiry has reached our team. Any confirmation email we send you quotes the same reference number.
        </p>
        <Suspense fallback={null}>
          <EnquiryReference />
        </Suspense>

        <h2 className="mt-10 text-xl font-semibold tracking-tight">What happens next</h2>
        <ol className="mt-4 space-y-4">
          {nextSteps.map(([title, body], i) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary">
                {i + 1}
              </span>
              <div>
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="outline">
            <a href={whatsappLink("Hello, I have just sent an enquiry from your website.")} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              Follow up on WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link href="/products">Browse more products</Link>
          </Button>
        </div>
      </Container>
    </Section>
  )
}
