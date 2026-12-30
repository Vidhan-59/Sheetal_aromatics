import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, MapPin, TriangleAlert } from "lucide-react"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { HexIcon } from "@/components/brand/hex-icon"
import { Container, DataRow, Section, SectionHeading, Steps, type Step } from "@/components/layout/layout-primitives"
import { CtaBand } from "@/components/sections/cta-band"
import { PhotoHero } from "@/components/sections/photo-hero"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/seo/json-ld"
import { exportServiceSchema, faqSchema, pageMetadata } from "@/lib/seo"
import { siteConfig, yearsOfExperience, iecNumber } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "Chemical Exporter from India",
  description:
    "Exporting to buyers in 5+ countries from Ahmedabad: specification, packing, documentation and shipment coordination for B2B importers. IEC 0805014608.",
  path: "/export",
  keywords: [
    "chemical exporter India",
    "chemical exporter Ahmedabad",
    "export aromatic chemicals",
    "essential oil exporter India",
    "Ayurvedic products exporter India",
    "B2B chemical export supplier",
  ],
})

const stages: Step[] = [
  {
    title: "Enquiry & specification",
    body: "You send the product, quantity, the specification or grade you work to, your required packing and the destination. We confirm what can be supplied against those requirements before quoting.",
  },
  {
    title: "Commercial discussion",
    body: "Pricing, incoterms, payment terms and lead time are discussed openly. If something in your requirement is going to be a problem, you hear it at this stage rather than later.",
  },
  {
    title: "Packing & labelling",
    body: "Packing is agreed for the product, the quantity and the transport mode. Tell us if your side or your destination requires a particular pack size, marking or labelling standard.",
  },
  {
    title: "Documentation",
    body: "Documentation is prepared according to the product, the destination and the agreed terms. Confirm what your importer, bank or customs broker needs and we will work to that list.",
  },
  {
    title: "Shipment coordination",
    body: "Despatch is coordinated with your forwarder or ours, and tracked through to delivery. Communication continues after despatch, not just up to it.",
  },
]

const iec = iecNumber ?? ""

/** One answer-first sentence: who we are, what we export, from where, on which terms. */
const exportSummary = `Sheetal Aromatics supplies aromatic chemicals, phase transfer catalysts, pharma intermediates, essential oils, Ayurvedic raw materials and food & pharma ingredients from Ahmedabad, India to B2B buyers in ${siteConfig.exportCountries} countries, shipping from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms.`

/** Shipping terms, as set out in the company's own export process (BUSINESS-README §9). */
const shippingTerms = [
  ["EXW Ahmedabad", "You or your forwarder collect from our premises in Ahmedabad, Gujarat."],
  ["FOB Indian port", "We deliver the goods, cleared for export, on board at the Indian port of loading."],
  ["CFR / CIF your port", "We arrange sea freight to your named port; CIF adds cargo insurance."],
]

const ports = ["Mundra", "Kandla (Deendayal)", "Hazira", "Nhava Sheva (JNPT)"]

const exportDocuments = [
  ["Certificate of analysis (COA)", "Batch test results against the agreed specification."],
  ["Safety data sheet (SDS / MSDS)", "16-section GHS format, for handling, storage and transport."],
  ["Method of analysis", "On request, where your QC team needs to reproduce a test."],
  ["Certificate of origin", "For customs and any preferential-duty claim at destination."],
  ["Commercial invoice & packing list", "Prepared to the agreed Incoterm, with weights per package."],
  ["Bill of lading / air waybill", "The transport document for sea or air shipments."],
  ["Dangerous-goods declaration", "For hazardous items such as sodium metal, with UN-certified packaging."],
]

/** Buyer questions answered from the company's published process. Also emitted as FAQPage. */
const exportFaqs = [
  {
    question: "Does Sheetal Aromatics export chemicals from India?",
    answer: `Yes. Sheetal Aromatics is a B2B supplier in Ahmedabad, Gujarat, holding Importer Exporter Code ${iec}, and supplies buyers in ${siteConfig.exportCountries} countries. The range covers aromatic chemicals, phase transfer catalysts, pharma intermediates, essential oils, Ayurvedic raw materials, metals and food & pharma ingredients, quoted against the buyer's own specification.`,
  },
  {
    question: "Which Indian ports do you ship from?",
    answer:
      "Export shipments leave from Mundra, Kandla (Deendayal), Hazira or Nhava Sheva (JNPT) on India's west coast. The port is chosen for each order to suit the destination, the cargo and the agreed terms, and you can name a preferred port of loading with your enquiry.",
  },
  {
    question: "Which Incoterms do you quote?",
    answer:
      "We quote EXW Ahmedabad, FOB Indian port, or CFR / CIF to your named port. State the Incoterm and destination port in your enquiry so the quotation includes the right freight, insurance and documents. If you use your own forwarder, EXW or FOB is usually simplest.",
  },
  {
    question: "What documents come with an export shipment?",
    answer:
      "A certificate of analysis, a safety data sheet (GHS, 16 sections), the commercial invoice, packing list, certificate of origin and the bill of lading or air waybill. A method of analysis is available on request, and hazardous goods also carry a dangerous-goods declaration. Tell us any extra document your importer, bank or broker needs.",
  },
  {
    question: "Can I order a sample before a full shipment?",
    answer:
      "Yes. New buyers usually move from a sample to a trial lot and then to regular orders. Sample terms are confirmed against a specific enquiry, so include the product, the specification you are testing against and the delivery address when you ask for one.",
  },
  {
    question: "How are export shipments packed?",
    answer:
      "Packing is confirmed per order. Typical export packs are HDPE or MS drums or IBCs for liquids, and lined bags or fibre drums for powders, palletised and stretch-wrapped. Dangerous goods travel in UN-certified packaging. Custom pack sizes, labelling and private labelling are available on request.",
  },
  {
    question: "Can you export dangerous goods such as sodium metal?",
    answer:
      "Sodium metal (UN 1428, Class 4.3) and other hazardous items are handled one enquiry at a time. Packing, labelling, the dangerous-goods declaration and the route are agreed before despatch, and some destinations or transport modes may not be possible. We say so plainly at enquiry stage.",
  },
  {
    question: "Who handles my export enquiry, and when?",
    answer: `Enquiries are answered directly by the two partners, ${siteConfig.partners.map((p) => p.name).join(" and ")}, by email, phone or WhatsApp, Monday to Saturday, 9:00 to 18:00 India Standard Time (UTC+5:30). The same people stay on your account from quotation to delivery.`,
  },
]

const checklist = [
  ["Product name", "The exact product, and any synonym or CAS number you use internally."],
  ["Quantity", "Trial quantity or regular volume — both are useful to know."],
  ["Specification", "The grade, assay or marker you work to, plus any impurity limits."],
  ["Packing", "Required pack size, material and any labelling standard on your side."],
  ["Destination", "Port or city, plus your preferred incoterms if you have them."],
  ["End use", "Helps us confirm suitability and any handling or regulatory constraints."],
]

export default function ExportPage() {
  return (
    <>
      <JsonLd data={[exportServiceSchema(exportSummary), faqSchema(exportFaqs)]} />
      <Breadcrumbs trail={[{ name: "Export", href: "/export" }]} />

      <PhotoHero
        image="warehouse"
        eyebrow="Global supply & export"
        title="Supplying international buyers, on their terms"
        facts={[
          { label: "Importer Exporter Code", value: siteConfig.registrations[1].value, ident: true },
          { label: "GST", value: siteConfig.registrations[0].value, ident: true },
          { label: "Export reach", value: `${siteConfig.exportCountries} countries, from Ahmedabad` },
        ]}
      >
        <p className="mt-6 text-lead text-forest-100/85">
          Export business is procurement, not retail. Buyers abroad need the specification confirmed, the packing
          agreed, the paperwork lined up and a supplier who replies. After {yearsOfExperience}+ years, and with buyers in{" "}
          {siteConfig.exportCountries} countries, that is the part of the job we have built the business around.
        </p>
        <p className="mt-4 text-body text-forest-100/80">{exportSummary}</p>
        <Button asChild size="lg" variant="brass" className="mt-8">
          <Link href="/request-a-quote">
            Send an export enquiry
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-body">
          <Link href="/products" className="link-underline">
            Browse the export catalogue
          </Link>
          <Link href="/guides/importing-chemicals-from-india" className="link-underline">
            Importer&apos;s checklist
          </Link>
        </div>
      </PhotoHero>

      {/* Process */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
              <SectionHeading
                eyebrow="How an export enquiry runs"
                title="Five stages, no surprises"
                description="Every enquiry follows the same route. It is not complicated, but doing each step properly is what keeps shipments from going wrong."
              />
            </div>
            <Steps steps={stages} />
          </div>
        </Container>
      </Section>

      {/* Terms, ports and documents */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Shipping terms & paperwork"
            title="Incoterms, ports and export documents"
            description="What a quotation from us can be based on, where shipments leave India, and the paperwork that travels with them."
          />

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="text-subheading font-semibold">Incoterms we quote</h3>
              <FactTable
                caption="Incoterms quoted by Sheetal Aromatics"
                columns={["Term", "What it covers"]}
                rows={shippingTerms}
                className="mt-4"
              />

              <h3 className="mt-10 text-subheading font-semibold">Ports of loading</h3>
              <p className="mt-2 text-body text-muted-foreground">
                Shipments leave from India&apos;s west coast, from the port that suits each order:
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {ports.map((port) => (
                  <li key={port} className="tag gap-2">
                    <MapPin aria-hidden="true" className="size-3.5 text-accent" />
                    {port}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-subheading font-semibold">Export documents</h3>
              <FactTable
                caption="Documents supplied with export shipments"
                columns={["Document", "Purpose"]}
                rows={exportDocuments}
                className="mt-4"
              />
              <p className="mt-4 text-body text-muted-foreground">
                New buyers usually move from a <strong className="font-semibold text-foreground">sample</strong> to a{" "}
                <strong className="font-semibold text-foreground">trial lot</strong> and then to regular orders. The{" "}
                <Link href="/guides/importing-chemicals-from-india" className="link-underline inline">
                  importer&apos;s checklist
                </Link>{" "}
                explains how these documents are used at customs.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Checklist and honest limits */}
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <SectionHeading
              eyebrow="Before you write"
              title="Six details that get you a real quotation"
              description="Send these with your first message and you will get availability and pricing back, rather than a round of clarifying questions."
            />
            <dl className="border-y border-border">
              {checklist.map(([term, detail]) => (
                <DataRow key={term} label={term} value={detail} />
              ))}
            </dl>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <div className="surface flex items-start gap-5 p-6 sm:p-7">
              <HexIcon icon={TriangleAlert} />
              <div>
                <h2 className="text-item font-semibold">Restricted and hazardous materials</h2>
                <p className="mt-2 text-body text-muted-foreground">
                  Some products in our range — sodium metal in particular — are reactive or classified as dangerous
                  goods for transport. These enquiries are handled individually, and handling, packing and transport
                  arrangements are confirmed before any despatch. Certain destinations and end uses may not be
                  possible; we will tell you plainly if that is the case.
                </p>
              </div>
            </div>

            <div className="surface flex items-start gap-5 p-6 sm:p-7">
              <HexIcon icon={MapPin} />
              <div>
                <h2 className="text-item font-semibold">Ask about your destination</h2>
                <p className="mt-2 text-body text-muted-foreground">
                  We currently supply buyers in {siteConfig.exportCountries} countries. Whether we can supply your
                  product to your destination depends on the material, its regulatory status there and the terms you
                  need. Tell us where you are and what you need, and you will get a direct answer.
                </p>
                <Link href="/request-a-quote" className="link-underline mt-4 text-sm">
                  Send an export enquiry
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Export FAQ: answer-first passages for buyers and answer engines */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="Export questions"
            title="Buying from India: questions overseas buyers ask"
            description="Short, direct answers about shipping, documents and samples. Anything not covered here is answered at enquiry stage."
          />
          <div className="mt-10 grid gap-x-14 md:grid-cols-2">
            {exportFaqs.map((faq) => (
              <div key={faq.question} className="border-t border-line-strong py-6">
                <h3 className="text-item font-semibold">{faq.question}</h3>
                <p className="mt-2 text-body text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Start an export enquiry"
        description="Product, quantity, specification, packing and destination — that is all we need to come back with something useful."
      />
    </>
  )
}

/** Two-column reference table: a term and what it means. */
function FactTable({
  caption,
  columns,
  rows,
  className,
}: {
  caption: string
  columns: [string, string]
  rows: string[][]
  className?: string
}) {
  return (
    <div className={cn("surface overflow-hidden", className)}>
      <table className="table-site">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([term, detail]) => (
            <tr key={term}>
              <th scope="row" className="w-[38%]">
                {term}
              </th>
              <td className="text-muted-foreground">{detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
