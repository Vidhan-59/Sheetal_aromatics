import type { Metadata } from "next"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section } from "@/components/layout/layout-primitives"
import { CategoryGrid } from "@/components/product/category-grid"
import { CtaBand } from "@/components/sections/cta-band"
import { GuideTile, guideTopic } from "@/components/sections/guide-tile"
import { JsonLd } from "@/components/seo/json-ld"
import { collectionSchema, pageMetadata } from "@/lib/seo"
import { guides } from "@/lib/content/guides"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = pageMetadata({
  title: "Buyer Guides for Chemical Sourcing",
  description:
    "Practical guides for chemical and ingredient buyers: quotation checklists, phase transfer catalyst selection, food preservatives and importing from India.",
  path: "/guides",
})

/** Filter buttons, most guides first. */
const topics = [...new Set(guides.map(guideTopic))]
  .map((name) => ({ name, count: guides.filter((guide) => guideTopic(guide) === name).length }))
  .sort((a, b) => b.count - a.count)

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={collectionSchema(
          "Buyer guides",
          "Practical guides for chemical and ingredient buyers from Sheetal Aromatics.",
          "/guides",
          guides.map((g) => ({ name: g.title, href: `/guides/${g.slug}` })),
        )}
      />
      <Breadcrumbs trail={[{ name: "Buyer Guides", href: "/guides" }]} />

      <PageHeader
        eyebrow="Buyer guides"
        title="Practical guides for chemical and ingredient buyers"
        description="Short, practical reading for procurement and technical teams — what to specify, how materials differ, and how export shipments are put together."
      />

      <Section tone="muted" spacing="tight">
        <Container>
          <CategoryGrid
            id="guides"
            noun="guide"
            label="Filter guides"
            placeholder="Filter by product or topic"
            groups={topics}
            total={guides.length}
          >
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {guides.map((guide) => (
                <li
                  key={guide.slug}
                  data-filter-item=""
                  data-group={guideTopic(guide)}
                  data-name={guide.title.toLowerCase()}
                  data-search={`${guide.title} ${guide.description} ${guideTopic(guide)}`.toLowerCase()}
                >
                  <GuideTile guide={guide} as="h2" summary />
                </li>
              ))}
            </ul>
          </CategoryGrid>
        </Container>
      </Section>

      <Section spacing="tight">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="text-heading font-semibold">How these guides are written</h2>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Each guide is written by one of the partners of {siteConfig.name}, a firm that has supplied these
                materials from Ahmedabad since {siteConfig.establishedYear}. Every guide names the date it was last
                updated and links to its primary sources: regulators, standards bodies and chemical databases such as
                PubChem.
              </p>
              <p>
                The guides explain general chemistry and trade practice: what to specify, how similar materials differ,
                and how documents and shipping work. They do not quote prices or the regulatory limits of your market;
                confirm those with your regulator or customs broker, and send us your specification for a quotation.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Have a specification ready?"
        description="Send it with your quantity and destination and we will come back with availability and a quotation."
      />
    </>
  )
}
