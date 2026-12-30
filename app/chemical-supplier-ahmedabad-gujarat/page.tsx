import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react"

import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { Button } from "@/components/ui/button"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section, SectionHeading, Steps, type Step } from "@/components/layout/layout-primitives"
import { CategoryTile } from "@/components/product/category-tile"
import { FaqList } from "@/components/sections/faq-list"
import { OfficeMap } from "@/components/sections/office-map"
import { CtaBand } from "@/components/sections/cta-band"
import { JsonLd } from "@/components/seo/json-ld"
import { faqSchema, localBusinessSchema, pageMetadata } from "@/lib/seo"
import {
  addressLines,
  addressSingleLine,
  siteConfig,
  whatsappLink,
  yearsOfExperience,
} from "@/lib/site-config"
import { productCategories, productsDatabase } from "@/lib/catalogue"

/*
  Local landing page for Ahmedabad and Gujarat buyers. Every statement comes from
  lib/site-config.ts (address, hours, registrations, export reach) or the
  catalogue; nothing about delivery times, stock or prices is claimed.
*/

const path = "/chemical-supplier-ahmedabad-gujarat"

export const metadata: Metadata = pageMetadata({
  title: "Chemical Supplier in Ahmedabad & Gujarat | Sheetal Aromatics",
  description: `Chemical supplier in Ahmedabad since ${siteConfig.establishedYear}: ${productsDatabase.length} catalogued products, GST invoicing, custom packing and despatch across Gujarat and India.`,
  path,
  keywords: [
    "chemical supplier Ahmedabad",
    "chemical supplier in Gujarat",
    "chemical trader Ahmedabad",
    "chemical dealer Ahmedabad",
    "aromatic chemicals Ahmedabad",
    "phase transfer catalyst supplier Gujarat",
  ],
})

const gstin = siteConfig.registrations.find((r) => r.label.startsWith("GST"))?.value

const reasons = [
  {
    title: "Partners answer the enquiry",
    body: `The firm is run by ${siteConfig.partners.map((p) => p.name).join(" and ")}. The people who source the material are the people you speak to.`,
  },
  {
    title: "Specification first, then the quote",
    body: "Grade, assay, packing and documents are confirmed against your requirement before a price is given, so the material matches what your process needs.",
  },
  {
    title: "GST-registered local supplier",
    body: `Domestic supplies are invoiced under our GSTIN${gstin ? ` ${gstin}` : ""}, and the IEC lets the same order route serve export buyers.`,
  },
  {
    title: "Custom packing and private label",
    body: "Pack sizes are agreed per product, and products can be supplied under your own brand.",
  },
]

const steps: Step[] = [
  { title: "Send the requirement", body: "Product name or CAS number, quantity, grade and the city or plant it is going to." },
  { title: "Specification confirmed", body: "We confirm what can be supplied against your specification, with documents on request." },
  { title: "Quotation", body: "Price, packing, despatch arrangement and lead time are quoted for that order." },
  { title: "Despatch", body: "Material is packed as agreed and despatched from Ahmedabad, or collection is arranged by discussion." },
]

const faqs = [
  {
    question: "Where is Sheetal Aromatics located in Ahmedabad?",
    answer: `Our office is at ${addressSingleLine}, near Kamod Circle on the Old Ahmedabad–Bhavnagar Highway. It is open ${siteConfig.businessHours.summary}; Sunday is closed. Call ahead before visiting so the right partner is available.`,
  },
  {
    question: "Which chemicals do you supply in Ahmedabad and Gujarat?",
    answer: `The online catalogue lists ${productsDatabase.length} products across ${productCategories.length} categories: aromatic chemicals, essential oils, Ayurvedic raw materials, metals, pharma intermediates, phase transfer catalysts, food and pharma ingredients and specialty chemicals. ${siteConfig.productPortfolio} products can be sourced on request.`,
  },
  {
    question: "Do you supply outside Gujarat?",
    answer: `Yes. We supply manufacturers and distributors across India from Ahmedabad and export to buyers in ${siteConfig.exportCountries} countries. Packing and documents are agreed for each destination with the quotation.`,
  },
  {
    question: "Do you issue GST invoices?",
    answer: `Yes. Sheetal Aromatics is GST-registered${gstin ? ` (GSTIN ${gstin})` : ""}, so domestic supplies are invoiced with GST. Share your GST details with the enquiry so the quotation and invoice are made out correctly.`,
  },
  {
    question: "How quickly do you reply to an enquiry?",
    answer: "Enquiries are answered by the partners directly during business hours. For an urgent requirement, call or WhatsApp with the product, quantity and specification so we can check availability straight away.",
  },
]

export default function LocalSupplierPage() {
  return (
    <>
      <JsonLd data={[localBusinessSchema(), faqSchema(faqs)]} />
      <Breadcrumbs trail={[{ name: "Chemical supplier in Ahmedabad", href: path }]} />

      <PageHeader
        eyebrow={`Ahmedabad, Gujarat · since ${siteConfig.establishedYear}`}
        title="Chemical supplier in Ahmedabad, serving Gujarat and India"
        description={
          <p>
            {siteConfig.name} is a {siteConfig.legalForm.toLowerCase()} on the Old Ahmedabad–Bhavnagar Highway at Paldi
            Kankaj, Tal. Daskroi. For {yearsOfExperience}+ years we have supplied aromatic chemicals, essential oils,
            Ayurvedic raw materials, metals, pharma intermediates, phase transfer catalysts, food &amp; pharma ingredients
            and specialty chemicals to manufacturers, formulators and distributors in Ahmedabad, across Gujarat and
            throughout India.
          </p>
        }
        aside={
          <div className="surface p-6 text-body sm:p-7 lg:w-[22rem]">
            <h2 className="text-item font-semibold">Office</h2>
            <address className="mt-3 flex gap-3 not-italic">
              <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
              <span>
                <span className="block font-medium">{siteConfig.name}</span>
                {addressLines.map((line) => (
                  <span key={line} className="block text-muted-foreground">
                    {line}
                  </span>
                ))}
              </span>
            </address>
            <p className="mt-3 flex gap-3 text-muted-foreground">
              <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
              <span>
                {siteConfig.businessHours.summary}
                <span className="block">{siteConfig.businessHours.closed}</span>
              </span>
            </p>
            <ul className="mt-2">
              {[siteConfig.contact.phonePrimary, siteConfig.contact.phoneSecondary].map((phone) => (
                <li key={phone.e164} className="flex gap-3">
                  <Phone aria-hidden="true" className="mt-2 size-4 shrink-0 text-accent" />
                  <a href={`tel:${phone.e164}`} className="py-1 transition-colors hover:text-primary">
                    {phone.display} <span className="text-muted-foreground">({phone.contactName})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          Every order starts from your specification. Tell us the product, grade, quantity and where it needs to go, and
          we confirm what can be supplied before quoting.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/request-a-quote">
              Request a quote
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a
              href={whatsappLink("Hello, I am looking for a chemical supplier in Ahmedabad. My requirement is:")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </Button>
        </div>
      </PageHeader>

      <Section tone="muted" spacing="tight">
        <Container>
          <SectionHeading
            eyebrow="Product range"
            title="What we supply from Ahmedabad"
            description={`${productsDatabase.length} products are listed online; ${siteConfig.productPortfolio} can be sourced on request. Each category page lists the products with CAS numbers and typical grades.`}
          />
          <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {productCategories.map((category) => (
              <li key={category.slug}>
                <CategoryTile category={category} text={category.tagline} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="tight">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-heading font-semibold">Why Gujarat buyers work with us</h2>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {reasons.map((reason) => (
                  <li key={reason.title} className="py-5">
                    <h3 className="text-item font-semibold">{reason.title}</h3>
                    <p className="mt-1.5 text-body text-muted-foreground">{reason.body}</p>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2">
                {[
                  { href: "/private-label", label: "Private labelling" },
                  { href: "/export", label: "Export from Gujarat" },
                  { href: "/industries", label: "Industries we supply" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="tag">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-heading font-semibold">How a local order works</h2>
              <Steps steps={steps} className="mt-8" />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="muted" spacing="tight">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              title="Questions from local buyers"
              description="Anything specific to your order is confirmed with the quotation."
            />
            <FaqList items={faqs} />
          </div>
        </Container>
      </Section>

      <Section spacing="tight">
        <Container>
          <OfficeMap />
        </Container>
      </Section>

      <CtaBand
        title="Send your requirement"
        description="Product, quantity, specification and delivery location are all we need to start."
      />
    </>
  )
}
