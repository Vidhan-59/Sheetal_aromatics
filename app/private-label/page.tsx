import type { Metadata } from "next"
import Link from "next/link"
import { Boxes, FileCheck2, Globe2, Package, PackageCheck, Search, Ship, Tag, Tags } from "lucide-react"

import { HexIcon } from "@/components/brand/hex-icon"
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Button } from "@/components/ui/button"
import { Container, DataRow, Section, SectionHeading, Steps, type Step } from "@/components/layout/layout-primitives"
import { Reveal } from "@/components/layout/reveal"
import { CtaBand } from "@/components/sections/cta-band"
import { FaqList } from "@/components/sections/faq-list"
import { PhotoHero } from "@/components/sections/photo-hero"
import { JsonLd } from "@/components/seo/json-ld"
import { QuoteForm } from "@/components/forms/quote-form"
import { BASE_URL, faqSchema, pageMetadata } from "@/lib/seo"
import { siteConfig, whatsappLink } from "@/lib/site-config"
import { countByCategory, productCategories, productsDatabase } from "@/lib/catalogue"
import { pluralize } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "Private Label Chemical Supplier in India",
  description:
    "Source chemicals under your own brand: product sourcing, custom pack sizes, customer-specific labels and export packing from Ahmedabad, India, since 2005.",
  path: "/private-label",
  keywords: [
    "private label chemical supplier",
    "chemical private labelling India",
    "custom chemical packaging",
    "own brand chemical products",
    "chemical product branding",
    "private label chemical exporter",
    "bulk chemical packaging supplier",
  ],
})

const services = [
  { icon: Tag, title: "Private labelling", body: "Products packed under your brand name instead of ours." },
  { icon: Tags, title: "Custom product branding", body: "Your logo, product names and brand colours on the pack." },
  { icon: FileCheck2, title: "Customer-specific labels", body: "Label content to your artwork, languages and market rules." },
  { icon: Package, title: "Custom pack sizes", body: "Pack sizes agreed per product, from small packs to drums." },
  { icon: Search, title: "Product sourcing", body: "We find and supply the material against your specification." },
  { icon: Boxes, title: "Bulk chemical packaging", body: "Bulk quantities packed for your own filling or resale." },
  { icon: Ship, title: "Export-oriented packing", body: "Packing and marking for international shipment, where available." },
  { icon: PackageCheck, title: "Packaging to your requirements", body: "Pack material and format agreed with you before packing." },
]

const steps: Step[] = [
  {
    title: "Share your product requirements",
    body: "Tell us the product, grade or specification, estimated quantity, target market and how you want it branded.",
  },
  {
    title: "Confirm sourcing and specifications",
    body: "We confirm what can be supplied against your specification, and the documents available for it.",
  },
  {
    title: "Finalise packaging and branding",
    body: "Pack sizes, pack material, label content and artwork are agreed. You approve the final label before packing.",
  },
  {
    title: "Review samples and approvals",
    body: "Where available, samples and any approvals your market needs are reviewed before the first order.",
  },
  {
    title: "Proceed with the agreed supply",
    body: "Orders are packed, labelled and despatched as agreed, for repeat supply under your brand.",
  },
]

const labelOptions = [
  ["Brand", "Your brand name, logo and colours"],
  ["Product details", "Product name, description, grade and net quantity"],
  ["Traceability", "Batch number, manufacturing and expiry or retest dates"],
  ["Safety & regulatory text", "Hazard, handling and labelling text your market requires"],
  ["Languages", "Label text in the languages your market needs"],
  ["Codes", "Barcodes or your own product codes"],
]

const faqs = [
  {
    question: "What is private labelling for chemicals?",
    answer:
      "Private labelling means a chemical product is sourced and packed for you, then sold under your brand name instead of the supplier's. Sheetal Aromatics handles the sourcing and packing to your requirements; you sell the product as your own.",
  },
  {
    question: "Who is private labelling suitable for?",
    answer:
      "It suits distributors, wholesalers and importers who want their own branded range, and new chemical brands that do not want to set up sourcing and packing themselves.",
  },
  {
    question: "Which products can be private-labelled?",
    answer:
      "Many products in our catalogue, across aromatic chemicals, specialty chemicals, food and pharma ingredients, essential oils and more. Availability for private labelling is confirmed per product, and hazardous materials carry extra packing and labelling requirements.",
  },
  {
    question: "What pack sizes are available?",
    answer:
      "Pack sizes are agreed per product and order. For example, denatonium benzoate powder is packed in 1 kg, 5 kg, 10 kg and 25 kg sizes, and its solutions in 25 L to 200 L. Tell us the sizes you need and we will confirm what is possible.",
  },
  {
    question: "Can you put our logo and label on the product?",
    answer:
      "Yes. Labels are prepared to your brand, artwork and content requirements, and you approve the final label before anything is packed. Regulatory text must meet the rules of the market where you sell.",
  },
  {
    question: "Is there a minimum order quantity for private label?",
    answer:
      "Minimum quantities depend on the product, the pack size and the label format, so they are confirmed with each quotation rather than fixed in advance.",
  },
  {
    question: "Can I see samples before the first order?",
    answer:
      "Samples and any approvals your market needs are discussed before the first order, where available for the product. Ask for them in your enquiry.",
  },
  {
    question: "Do you export private-label products?",
    answer: `Yes. We supply buyers across India and export to ${siteConfig.exportCountries} countries. Packing, marking and documents are agreed for your destination.`,
  },
  {
    question: "Is Sheetal Aromatics the manufacturer of private-label products?",
    answer:
      "Sheetal Aromatics is a chemical trading and custom-manufacturing firm. For most private-label products we source the material and pack it to your requirements; the documents available for each product are confirmed with the quotation.",
  },
]

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${BASE_URL}/private-label#service`,
  name: "Private labelling and custom chemical packaging",
  serviceType: "Private label chemical supply",
  description:
    "Chemical product sourcing, custom pack sizes, customer-specific labels and private labelling under the buyer's brand, from Ahmedabad, India.",
  url: `${BASE_URL}/private-label`,
  provider: { "@id": `${BASE_URL}/#organization` },
}

export default function PrivateLabelPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs trail={[{ name: "Private Labelling", href: "/private-label" }]} />

      <PhotoHero
        image="plant"
        eyebrow="Private labelling & custom branding"
        title={`Build your own chemical brand with ${siteConfig.name}`}
        facts={[
          { label: "Established", value: `${siteConfig.establishedYear}, Ahmedabad` },
          {
            label: "Product portfolio",
            value: `${productsDatabase.length} listed · ${siteConfig.productPortfolio} sourced on request`,
          },
          { label: "Supply reach", value: `India & ${siteConfig.exportCountries} countries` },
        ]}
      >
        <p className="mt-6 text-lead text-forest-100/85">
          From product sourcing to custom packaging and private labelling, we help distributors, wholesalers, importers
          and new chemical brands sell products under their own name.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" variant="brass">
            <a href="#private-label-enquiry">Start a private-label enquiry</a>
          </Button>
          <Button asChild size="lg" variant="outline-inverted">
            <a
              href={whatsappLink("Hello, I'd like to discuss private labelling with Sheetal Aromatics.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              WhatsApp us
            </a>
          </Button>
        </div>
      </PhotoHero>

      {/* Positioning */}
      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <SectionHeading
              eyebrow="Your brand. Our chemical supply expertise."
              title="Your name on the pack, our sourcing behind it"
              description="Private labelling lets you build a branded range without setting up your own sourcing, filling and packing."
            />
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p>
                Whether you are an established distributor, a wholesaler, an importer or an emerging chemical brand, we
                work from your requirements: the product and specification, the pack sizes you sell, and how the label
                should look.
              </p>
              <p>
                We source the material, agree packaging and branding with you, and supply it ready for your customers.
                Everything specific to your order, including documents, minimum quantities and lead times, is confirmed
                with the quotation.
              </p>
              <ul className="dot-list grid gap-x-8 pt-1 font-medium text-foreground sm:grid-cols-2">
                {["Distributors & wholesalers", "Importers", "Private-label chemical brands", "Procurement & sourcing teams"].map(
                  (who) => (
                    <li key={who}>{who}</li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="What we arrange"
            title="Private-label services"
            description="Each service is agreed per product and order, so you get only what your range needs."
          />
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 sm:gap-y-11 lg:grid-cols-4">
            {services.map((service, i) => (
              <Reveal as="li" key={service.title} delay={(i % 4) * 60} className="flex gap-5 sm:block">
                <HexIcon icon={service.icon} />
                <div>
                  <h3 className="text-item font-semibold sm:mt-4">{service.title}</h3>
                  <p className="mt-1.5 text-body text-muted-foreground">{service.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Process */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="Five steps from requirement to repeat supply"
            description="The same route for every private-label project, so nothing is assumed along the way."
          />
          <Steps steps={steps} layout="row" className="mt-12" />
        </Container>
      </Section>

      {/* Categories + packaging + labels */}
      <Section tone="muted">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-heading font-semibold">Product categories supported</h2>
              <p className="mt-3 text-body text-muted-foreground">
                Private labelling is available across our range. Availability for a specific product is confirmed with
                your enquiry.
              </p>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {productCategories.map((category) => (
                  <li key={category.slug}>
                    <Link href={`/products/${category.slug}`} className="tile-row flex items-center gap-4 py-3.5 text-body">
                      <span className="tile-title flex-1 font-medium">{category.name}</span>{" "}
                      <span className="text-caption text-muted-foreground">
                        {pluralize(countByCategory(category.slug), "product")}
                      </span>
                      <span aria-hidden="true" className="arrow text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-12">
              <div>
                <h2 className="text-heading font-semibold">Packaging options</h2>
                <p className="mt-3 text-body text-muted-foreground">
                  Pack sizes and materials are agreed per product. As an example,{" "}
                  <Link href="/products/specialty-chemicals/denatonium-benzoate" className="link-underline inline">
                    denatonium benzoate
                  </Link>{" "}
                  is packed as:
                </p>
                <dl className="surface mt-5 px-5 py-1 sm:px-6">
                  <DataRow label="Powder" value="1 kg · 5 kg · 10 kg · 25 kg" />
                  <DataRow label="Liquid solution" value="25 L · 35 L · 50 L · 200 L" />
                  <DataRow label="Other sizes" value="On request" />
                </dl>
              </div>

              <div>
                <h2 className="text-heading font-semibold">Label &amp; branding options</h2>
                <dl className="surface mt-5 px-5 py-1 sm:px-6">
                  {labelOptions.map(([term, detail]) => (
                    <DataRow key={term} label={term} value={detail} />
                  ))}
                </dl>
                <p className="mt-3 text-caption text-muted-foreground">
                  You approve the final artwork. Regulatory text must meet the rules of the market where the product is
                  sold.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Enquiry */}
      <Section id="private-label-enquiry">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
              <SectionHeading
                eyebrow="Private-label enquiry"
                title="Tell us about your brand"
                description="Share the product, estimated quantity, packaging and branding you have in mind. We will come back with what can be supplied, the options for packing and labelling, and a quotation."
              />
              <div className="mt-7 flex items-start gap-5 border-t border-border pt-6">
                <HexIcon icon={Globe2} />
                <p className="text-body text-muted-foreground">
                  Selling abroad? Include your destination country so packing, marking and documents can be planned for
                  it.
                </p>
              </div>
            </div>
            <QuoteForm kind="private-label" />
          </div>
        </Container>
      </Section>

      {/* FAQs */}
      <Section tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="Questions"
              title="Private labelling: common questions"
              description="Straight answers on how private-label supply works with us."
            />
            <FaqList items={faqs} />
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Start your private-label range"
        description="Product, quantity, packaging and branding: send what you have and we will help with the rest."
        primary={{ label: "Send a private-label enquiry", href: "#private-label-enquiry" }}
      />
    </>
  )
}
