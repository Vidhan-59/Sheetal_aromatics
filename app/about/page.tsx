import type { Metadata } from "next"
import Link from "next/link"
import { Phone } from "lucide-react"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import {
  Container,
  DataRow,
  PageHeader,
  Section,
  SectionHeading,
  Steps,
  type Step,
} from "@/components/layout/layout-primitives"
import { SiteImage } from "@/components/sections/site-media"
import { Reveal } from "@/components/layout/reveal"
import { CtaBand } from "@/components/sections/cta-band"
import { JsonLd } from "@/components/seo/json-ld"
import { pageMetadata, webPageSchema } from "@/lib/seo"
import { addressLines, directionsLink, siteConfig, yearsOfExperience } from "@/lib/site-config"
import { productCategories, productsDatabase } from "@/lib/catalogue"

export const metadata: Metadata = pageMetadata({
  title: "About Us | Chemical Supplier Since 2005",
  description: `A partnership firm established in ${siteConfig.establishedYear} in Ahmedabad, Gujarat, supplying chemical and natural products to B2B and export customers.`,
  path: "/about",
  keywords: [
    "Sheetal Aromatics about",
    "chemical supplier Ahmedabad",
    "chemical exporter Gujarat",
    "partnership firm chemical supplier India",
  ],
})

/*
  The timeline is deliberately written in phases rather than dated milestones.
  Only two dates are on record — the year the firm was established and today —
  so inventing a year for each step would be fabrication.
*/
const timeline: Step[] = [
  {
    label: String(siteConfig.establishedYear),
    title: "Established",
    body: "Sheetal Aromatics is founded in Ahmedabad, Gujarat, as a partnership firm trading in aromatic chemicals and related products.",
  },
  {
    label: "Early years",
    title: "Industry experience",
    body: "Steady work with fragrance compounders, flavour houses and formulators builds the product knowledge and supplier relationships the firm still runs on.",
  },
  {
    label: "Growth phase",
    title: "Product expansion",
    body: "The range widens beyond aromatic chemicals into essential oils, Ayurvedic herbs and powders, high-purity metals and pharma intermediates.",
  },
  {
    label: "Ongoing",
    title: "Export focus",
    body: `An Importer Exporter Code (${siteConfig.registrations[1].value}) supports enquiries from buyers outside India alongside continued domestic supply.`,
  },
  {
    label: `${yearsOfExperience}+ years on`,
    title: "Today",
    body: `${productsDatabase.length} products across ${productCategories.length} categories, handled directly by the partners for B2B and export customers.`,
  },
]

const principles = [
  {
    title: "Say what we can actually supply",
    body: "If a grade or quantity is not something we can deliver reliably, we say so at enquiry stage rather than after an order is placed.",
  },
  {
    title: "Work from the buyer's specification",
    body: "Procurement teams have their own standards. We quote against those rather than pushing whatever is closest to hand.",
  },
  {
    title: "Keep the same people on the account",
    body: "The partners handle enquiries themselves, so the person you speak to knows the product and the history of your orders.",
  },
  {
    title: "Treat documentation as part of the product",
    body: "For export business, the paperwork matters as much as the material. It is agreed up front, not improvised at despatch.",
  },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema("AboutPage", {
          name: "About Sheetal Aromatics",
          description: `A partnership firm established in ${siteConfig.establishedYear} in Ahmedabad, Gujarat, supplying and exporting chemical and natural products to B2B buyers, with custom manufacturing to buyer specification.`,
          path: "/about",
        })}
      />
      <Breadcrumbs trail={[{ name: "About Us", href: "/about" }]} />

      <PageHeader
        eyebrow={`Established ${siteConfig.establishedYear}`}
        title="Over two decades in chemical trading, supply and export"
        description={
          <p>
            Sheetal Aromatics is a {siteConfig.legalForm.toLowerCase()} based in Ahmedabad, Gujarat. Since{" "}
            {siteConfig.establishedYear} we have been sourcing, supplying and exporting aromatic chemicals, essential oils,
            Ayurvedic products, metals, pharma intermediates, phase transfer catalysts, food &amp; pharma ingredients and
            specialty chemicals to manufacturers, formulators, distributors and importers across India and in{" "}
            {siteConfig.exportCountries} export countries.
          </p>
        }
      />

      <Section spacing="tight">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <h2 className="text-heading font-semibold">Run directly by its partners</h2>
              <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  The firm is run directly by its partners, {siteConfig.partners.map((p) => p.name).join(" and ")}. That
                  matters more than it sounds: the people who manage sourcing and custom manufacturing are the people who
                  answer your enquiry, which is why specifications get confirmed before quoting and technical questions get
                  straight answers.
                </p>
                <p>
                  We are a trading firm, not a marketplace. The catalogue on this site reflects the materials we source and
                  supply regularly, with the COA and SDS confirmed before an order, and when a buyer needs a product made to
                  their own specification we take it up as custom manufacturing. Where we cannot help, we would rather tell
                  you than take the order.
                </p>
                <p>
                  <Link href="/products" className="link-underline inline">
                    Browse the {productsDatabase.length}-product catalogue
                  </Link>{" "}
                  or read how we handle{" "}
                  <Link href="/export" className="link-underline inline">
                    export enquiries
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-heading font-semibold">Company details</h2>
              <dl className="surface mt-5 px-5 py-1 sm:px-6">
                <DataRow label="Legal name" value={siteConfig.legalName} />
                <DataRow label="Constitution" value={siteConfig.legalForm} />
                <DataRow label="Established" value={siteConfig.establishedYear} />
                <DataRow label="Partners" value={siteConfig.partners.map((p) => p.name).join(", ")} />
                {siteConfig.registrations.map((reg) => (
                  <DataRow key={reg.label} label={reg.label} value={<span className="ident">{reg.value}</span>} />
                ))}
                <DataRow
                  label="Office"
                  value={
                    <>
                      {addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                      <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="link-underline mt-1.5 text-sm">
                        Get directions
                      </a>
                    </>
                  }
                />
              </dl>
            </div>
          </div>

          <Reveal className="reveal-image mt-14">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl lg:aspect-[21/8]">
              <SiteImage name="plant" kenBurns representative sizes="(min-width: 1280px) 1200px, 100vw" />
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Timeline */}
      <Section tone="muted">
        <Container>
          <SectionHeading
            eyebrow="How the business developed"
            title={`From ${siteConfig.establishedYear} to today`}
            description="A straightforward progression: build product knowledge, widen the range as customers asked for more, then support the buyers who needed material shipped abroad."
          />
          <Steps steps={timeline} layout="row" numbered={false} className="mt-12" />
        </Container>
      </Section>

      {/* Principles */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="How we operate"
                title="Four things we do not compromise on"
                description="None of this is unusual. It is simply what a buyer is entitled to expect from a supplier that has been trading for two decades."
              />
              <Reveal className="reveal-image mt-8">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <SiteImage name="qc-lab" kenBurns representative sizes="(min-width: 1024px) 480px, 100vw" />
                </div>
              </Reveal>
            </div>
            <ul className="border-t border-border">
              {principles.map((principle, i) => (
                <Reveal as="li" key={principle.title} delay={i * 60} className="border-b border-border py-6">
                  <h3 className="text-item font-semibold">{principle.title}</h3>
                  <p className="mt-2 text-body text-muted-foreground">{principle.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Partners */}
      <Section tone="muted" spacing="tight">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <SectionHeading
              eyebrow="Leadership"
              title="The partners"
              description={
                <p>
                  Both partners are directly reachable. For product enquiries, the{" "}
                  <Link href="/request-a-quote" className="link-underline inline">
                    quotation form
                  </Link>{" "}
                  is usually fastest, since it captures the details needed to reply properly the first time.
                </p>
              }
            />
            <ul className="grid gap-5 self-start sm:grid-cols-2">
              {siteConfig.partners.map((partner) => (
                <li key={partner.name} id={partner.slug} className="surface p-6">
                  <h3 className="text-subheading font-semibold">{partner.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{partner.role}</p>
                  <a href={`tel:${partner.phone.replace(/\s/g, "")}`} className="link-underline mt-4 min-h-8">
                    <Phone aria-hidden="true" className="size-4" />
                    {partner.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Work with a supplier that has been at this since 2005"
        description="Send your product requirement and specification. We will tell you what we can supply, and what we cannot."
      />
    </>
  )
}
