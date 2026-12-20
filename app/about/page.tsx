import type { Metadata } from "next"
import Link from "next/link"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, Section, SectionHeading } from "@/components/layout/layout-primitives"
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
const timeline = [
  {
    phase: "Established",
    period: String(siteConfig.establishedYear),
    body: "Sheetal Aromatics is founded in Ahmedabad, Gujarat, as a partnership firm trading in aromatic chemicals and related products.",
  },
  {
    phase: "Industry experience",
    period: "Early years",
    body: "Steady work with fragrance compounders, flavour houses and formulators builds the product knowledge and supplier relationships the firm still runs on.",
  },
  {
    phase: "Product expansion",
    period: "Growth phase",
    body: "The range widens beyond aromatic chemicals into essential oils, Ayurvedic herbs and powders, high-purity metals and pharma intermediates.",
  },
  {
    phase: "Export focus",
    period: "Ongoing",
    body: `An Importer Exporter Code (${siteConfig.registrations[1].value}) supports enquiries from buyers outside India alongside continued domestic supply.`,
  },
  {
    phase: "Today",
    period: `${yearsOfExperience}+ years on`,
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

      <Section tone="paper" spacing="tight">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <SectionHeading
                as="h1"
                eyebrow={`Established ${siteConfig.establishedYear}`}
                title="Over two decades in chemical trading, supply and export"
                description={
                  <>
                    <p>
                      Sheetal Aromatics is a {siteConfig.legalForm.toLowerCase()} based in Ahmedabad, Gujarat. Since{" "}
                      {siteConfig.establishedYear} we have been sourcing, supplying and exporting aromatic chemicals, essential oils, Ayurvedic
                      products, metals, pharma intermediates, phase transfer catalysts, food &amp; pharma ingredients and specialty
                      chemicals to manufacturers, formulators, distributors and importers across India and in{" "}
                      {siteConfig.exportCountries} export countries.
                    </p>
                    <p className="mt-4">
                      The firm is run directly by its partners, {siteConfig.partners.map((p) => p.name).join(" and ")}. That
                      matters more than it sounds: the people who manage sourcing and custom manufacturing are the people who answer your
                      enquiry, which is why specifications get confirmed before quoting and technical questions get straight answers.
                    </p>
                    <p className="mt-4">
                      We are a trading firm, not a marketplace. The catalogue on this site reflects the materials we source and
                      supply regularly, with the COA and SDS confirmed before an order, and when a buyer needs a product made to
                      their own specification we take it up as custom manufacturing. Where we cannot help, we would rather tell you
                      than take the order.{" "}
                      <Link href="/products" className="link-underline">
                        Browse the {productsDatabase.length}-product catalogue
                      </Link>{" "}
                      or read how we handle{" "}
                      <Link href="/export" className="link-underline">
                        export enquiries
                      </Link>
                      .
                    </p>
                  </>
                }
              />
            </div>

            <div className="lg:pt-24">
              <div className="rounded-lg border border-border bg-card p-7">
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">Company details</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Legal name</dt>
                    <dd className="mt-0.5 font-medium">{siteConfig.legalName}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Constitution</dt>
                    <dd className="mt-0.5 font-medium">{siteConfig.legalForm}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Established</dt>
                    <dd className="mt-0.5 font-medium">{siteConfig.establishedYear}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Partners</dt>
                    <dd className="mt-0.5 font-medium">
                      {siteConfig.partners.map((p) => (
                        <span key={p.name} className="block">
                          {p.name}
                        </span>
                      ))}
                    </dd>
                  </div>
                  {siteConfig.registrations.map((reg) => (
                    <div key={reg.label}>
                      <dt className="text-muted-foreground">{reg.label}</dt>
                      <dd className="mt-0.5 font-mono font-medium">{reg.value}</dd>
                    </div>
                  ))}
                  <div>
                    <dt className="text-muted-foreground">Office</dt>
                    <dd className="mt-0.5 font-medium not-italic">
                      {addressLines.map((line) => (
                        <span key={line} className="block font-normal">
                          {line}
                        </span>
                      ))}
                      <a
                        href={directionsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline mt-2 text-sm"
                      >
                        Get directions
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <Reveal className="reveal-image mt-14">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border shadow-lg lg:aspect-[21/9]">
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

          <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-5">
            {timeline.map((item, i) => (
              <Reveal as="li" key={item.phase} delay={i * 70} className="flex flex-col bg-card p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{item.period}</span>
                <h3 className="mt-3 text-base font-semibold">{item.phase}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Principles */}
      <Section tone="paper">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="How we operate"
                title="Four things we do not compromise on"
                description="None of this is unusual. It is simply what a buyer is entitled to expect from a supplier that has been trading for two decades."
              />
              <Reveal className="reveal-image mt-10">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-md">
                  <SiteImage name="qc-lab" kenBurns representative sizes="(min-width: 1024px) 480px, 100vw" />
                </div>
              </Reveal>
            </div>
            <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {principles.map((principle, i) => (
                <Reveal as="li" key={principle.title} delay={i * 70}>
                  <span
                    aria-hidden="true"
                    className="inline-block font-mono text-xs font-semibold tabular-nums text-accent"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Partners */}
      <Section tone="muted" spacing="tight">
        <Container>
          <SectionHeading eyebrow="Leadership" title="The partners" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:max-w-3xl">
            {siteConfig.partners.map((partner) => (
              <li key={partner.name} id={partner.slug} className="scroll-mt-28 rounded-lg border border-border bg-card p-7">
                <h3 className="text-lg font-semibold">{partner.name}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{partner.role}</p>
                <a
                  href={`tel:${partner.phone.replace(/\s/g, "")}`}
                  className="mt-4 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {partner.phone}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Both partners are directly reachable. For product enquiries, the{" "}
            <Link href="/request-a-quote" className="link-underline text-sm">
              quotation form
            </Link>{" "}
            is usually fastest, since it captures the details needed to reply properly the first time.
          </p>
        </Container>
      </Section>

      <CtaBand
        title="Work with a supplier that has been at this since 2005"
        description="Send your product requirement and specification. We will tell you what we can supply, and what we cannot."
      />
    </>
  )
}
