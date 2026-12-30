import type { Metadata } from "next"
import { Fragment } from "react"
import { Navigation } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section } from "@/components/layout/layout-primitives"
import { QuoteForm } from "@/components/forms/quote-form"
import { ContactChannels } from "@/components/sections/contact-channels"
import { CtaBand } from "@/components/sections/cta-band"
import { HowWeQuote } from "@/components/sections/how-we-quote"
import { OfficeMap } from "@/components/sections/office-map"
import { localBusinessSchema, pageMetadata, webPageSchema } from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { addressLines, directionsLink, mapsLink, siteConfig } from "@/lib/site-config"

export const metadata: Metadata = pageMetadata({
  title: "Contact Sheetal Aromatics, Ahmedabad, India",
  description: `Contact us in Ahmedabad, Gujarat — ${siteConfig.contact.email}, ${siteConfig.contact.phonePrimary.display}. Send a product enquiry or start an export discussion.`,
  path: "/contact",
  keywords: [
    "Sheetal Aromatics contact",
    "chemical supplier Ahmedabad contact",
    "chemical exporter Gujarat contact",
  ],
})

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema("ContactPage", {
            name: "Contact Sheetal Aromatics",
            description: `Address, phone, WhatsApp, email and hours for ${siteConfig.name}, Ahmedabad, Gujarat.`,
            path: "/contact",
          }),
          localBusinessSchema(),
        ]}
      />
      <Breadcrumbs trail={[{ name: "Contact", href: "/contact" }]} />

      <PageHeader
        eyebrow="Get in touch"
        title="Contact Sheetal Aromatics"
        description="Enquiries are answered by the partners directly. For a quotation, the form below captures everything we need to reply properly the first time."
      />

      <Section tone="muted" spacing="tight">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="space-y-9">
              <div>
                <h2 className="text-subheading font-semibold">Talk to us directly</h2>
                <ContactChannels
                  names
                  message="Hello, I would like to enquire about a product supplied by Sheetal Aromatics."
                  className="mt-4 border-y border-border"
                />
              </div>

              <div>
                <h2 className="text-subheading font-semibold">Office address</h2>
                <address className="mt-3 text-body not-italic text-muted-foreground">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button asChild variant="outline" size="sm">
                    <a href={directionsLink} target="_blank" rel="noopener noreferrer">
                      <Navigation aria-hidden="true" />
                      Get directions
                    </a>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <a href={mapsLink} target="_blank" rel="noopener noreferrer">
                      Open in Google Maps
                    </a>
                  </Button>
                </div>
              </div>

              <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-[1fr_auto] xl:gap-6">
                <div>
                  <h2 className="text-subheading font-semibold">Business hours</h2>
                  <p className="mt-3 text-body text-muted-foreground">
                    {siteConfig.businessHours.summary}
                    <span className="block">{siteConfig.businessHours.closed}</span>
                  </p>
                </div>
                <div>
                  <h2 className="text-subheading font-semibold">Registration</h2>
                  <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                    <dt className="text-muted-foreground">Constitution</dt>
                    <dd className="font-medium">{siteConfig.legalForm}</dd>
                    {siteConfig.registrations.map((reg) => (
                      <Fragment key={reg.label}>
                        <dt className="text-muted-foreground">{reg.label}</dt>
                        <dd className="ident font-medium">{reg.value}</dd>
                      </Fragment>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-subheading font-semibold">Send an enquiry</h2>
              <p className="mt-2 text-body text-muted-foreground">
                Anything you can add beyond the required fields helps us answer more precisely.
              </p>
              <QuoteForm className="mt-5" kind="general" />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper" spacing="tight">
        <Container>
          <OfficeMap note="Map loaded from Google Maps. Please confirm the exact approach and gate before visiting." />
        </Container>
      </Section>

      <HowWeQuote tone="muted" />

      <CtaBand
        title="Need a quotation rather than a conversation?"
        description="The quotation form asks for the six details we need to price your requirement accurately."
        primary={{ label: "Request a Quote", href: "/request-a-quote" }}
        secondary={{ label: "Browse Products", href: "/products" }}
      />
    </>
  )
}
