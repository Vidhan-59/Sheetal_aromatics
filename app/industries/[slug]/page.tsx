import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check } from "lucide-react"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section } from "@/components/layout/layout-primitives"
import { CasText } from "@/components/product/cas-text"
import { ProductCard } from "@/components/product/product-card"
import { CtaBand } from "@/components/sections/cta-band"
import { JsonLd } from "@/components/seo/json-ld"
import { Button } from "@/components/ui/button"
import { collectionSchema, pageMetadata } from "@/lib/seo"
import { getIndustry, industries, industryHref, productsForIndustry } from "@/lib/content/industries"
import { getGuide } from "@/lib/content/guides"
import { pluralize } from "@/lib/utils"

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const industry = getIndustry(slug)
  if (!industry) return {}
  return pageMetadata({
    title: industry.seo.title,
    description: industry.seo.description,
    path: industryHref(industry),
  })
}

export default async function IndustryPage({ params }: { params: Params }) {
  const { slug } = await params
  const industry = getIndustry(slug)
  if (!industry) notFound()

  const products = productsForIndustry(industry)
  const guides = (industry.guides ?? []).map(getGuide).filter(Boolean)
  const others = industries.filter((i) => i.slug !== industry.slug)
  const path = industryHref(industry)

  return (
    <>
      <JsonLd data={collectionSchema(industry.title, industry.seo.description, path, products)} />
      <Breadcrumbs
        trail={[
          { name: "Industries", href: "/industries" },
          { name: industry.name, href: path },
        ]}
      />

      <PageHeader
        eyebrow={`${industry.name} · ${pluralize(products.length, "product")}`}
        title={industry.title}
        description={industry.intro[0]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/request-a-quote">
              Discuss Your Requirement
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Contact Our Sales Team</Link>
          </Button>
        </div>
      </PageHeader>

      <Section spacing="tight">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <div className="space-y-4 leading-relaxed text-muted-foreground">
                {industry.intro.slice(1).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {guides.length > 0 && (
                <div className={industry.intro.length > 1 ? "mt-9" : undefined}>
                  <h2 className="text-subheading font-semibold">Buyer guides</h2>
                  <ul className="mt-3 divide-y divide-border border-y border-border">
                    {guides.map((guide) => (
                      <li key={guide!.slug}>
                        <Link href={`/guides/${guide!.slug}`} className="tile-row flex items-start gap-3 py-3.5 text-body leading-snug">
                          <span className="tile-title flex-1 font-medium">
                            <CasText>{guide!.title}</CasText>
                          </span>
                          <span aria-hidden="true" className="arrow mt-0.5 text-primary" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="surface self-start p-6 sm:p-7">
              <h2 className="text-subheading font-semibold">What to include in your enquiry</h2>
              <ul className="mt-4 divide-y divide-border">
                {industry.specify.map((item) => (
                  <li key={item} className="flex gap-3 py-3 text-body text-muted-foreground">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="muted" spacing="tight">
        <Container>
          <h2 className="text-heading font-semibold">Products for {industry.name.toLowerCase()} manufacturers</h2>
          <p className="mt-3 max-w-3xl text-body text-muted-foreground">
            Listed applications describe where these materials are commonly used. Grade and suitability are confirmed
            against the specification agreed for your order.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} showCategory />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="tight">
        <Container>
          <h2 className="text-subheading font-semibold">Other industries</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={industryHref(other)} className="tag">
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        title={`Request a quotation for ${industry.name.toLowerCase()} raw materials`}
        description="Share the product, grade, quantity and destination, and we will respond with availability and pricing."
      />
    </>
  )
}
