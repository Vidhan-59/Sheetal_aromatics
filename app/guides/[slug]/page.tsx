import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronDown } from "lucide-react"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, Eyebrow, ScrollTable, Section } from "@/components/layout/layout-primitives"
import { CasText } from "@/components/product/cas-text"
import { ProductCard } from "@/components/product/product-card"
import { CtaBand } from "@/components/sections/cta-band"
import { FaqList } from "@/components/sections/faq-list"
import { JsonLd } from "@/components/seo/json-ld"
import { Button } from "@/components/ui/button"
import { articleSchema, BASE_URL, faqSchema, pageMetadata } from "@/lib/seo"
import { getAuthor } from "@/lib/content/authors"
import { getGuide, guides } from "@/lib/content/guides"
import { getIndustry, industryHref } from "@/lib/content/industries"
import { getProductBySlug } from "@/lib/catalogue"
import { productImageFor } from "@/lib/catalogue/images"
import { siteConfig } from "@/lib/site-config"
import { cn, headingId } from "@/lib/utils"

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}
  const author = getAuthor(guide.author)
  return pageMetadata({
    title: guide.seoTitle,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    article: {
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      author: { name: author.name, url: `${BASE_URL}${author.path}` },
    },
  })
}

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" })

const FAQ_ID = "common-questions"

/** Share and Article images for guides whose subject has a matching site photo. */
const guideImages: Record<string, string> = {
  "importing-chemicals-from-india": "/images/site/warehouse.webp",
  "chemical-quotation-checklist": "/images/site/qc-lab.webp",
  "phase-transfer-catalysts-selection-guide": "/images/site/plant.webp",
}

export default async function GuidePage({ params }: { params: Params }) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  const path = `/guides/${guide.slug}`
  const author = getAuthor(guide.author)
  const products = guide.relatedProducts.map(getProductBySlug).filter(Boolean)
  const relatedIndustries = guide.relatedIndustries.map(getIndustry).filter(Boolean)
  const relatedGuides = (guide.relatedGuides ?? []).map(getGuide).filter((g) => g && g.slug !== guide.slug)
  const headings = guide.sections.map((section) => [headingId(section.heading), section.heading])
  if (guide.faqs?.length) headings.push([FAQ_ID, "Common questions"])
  // A site photo that matches the subject, else the first product photo the guide mentions.
  const leadImage =
    guideImages[guide.slug] ??
    products.map((p) => productImageFor(p!.slug)).find((img) => img?.kind === "photo" || img?.kind === "generated" || img?.kind === "own")?.src

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: guide.title,
            description: guide.description,
            path,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
            image: leadImage,
            citations: guide.sources?.map((s) => s.href),
            author,
          }),
          ...(guide.faqs?.length ? [faqSchema(guide.faqs)] : []),
        ]}
      />
      <Breadcrumbs
        trail={[
          { name: "Buyer Guides", href: "/guides" },
          { name: guide.title, href: path },
        ]}
      />

      <article>
        <header className="hex-field border-b border-border">
          <Container className="py-10 sm:py-14">
            <div className="max-w-3xl">
              <Eyebrow>Buyer guide</Eyebrow>
              <h1 className="mt-3 text-heading font-semibold sm:text-[2.5rem]">
                <CasText>{guide.title}</CasText>
              </h1>
              <p className="mt-4 text-lead text-muted-foreground">
                <CasText>{guide.description}</CasText>
              </p>
              <p className="mt-6 text-caption text-muted-foreground">
                By{" "}
                <Link href={author.path} rel="author" className="link-underline inline">
                  {author.name}
                </Link>
                , {author.role}, {siteConfig.name} · Updated{" "}
                <time dateTime={guide.dateModified}>{dateFormat.format(new Date(guide.dateModified))}</time> ·{" "}
                {guide.readingMinutes} min read
              </p>
            </div>
          </Container>
        </header>

        <Container className="grid gap-x-20 gap-y-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_17rem] xl:gap-x-28">
          <div className="min-w-0 max-w-3xl">
            {guide.audience && (
              <p className="border-l-2 border-brass-500 pl-4 text-body text-ink-700">
                <span className="font-semibold text-foreground">Who this guide is for: </span>
                {guide.audience}
              </p>
            )}
            {guide.quickAnswer && (
              <section aria-labelledby="quick-answer" className={cn("surface p-5 sm:p-6", guide.audience && "mt-6")}>
                <h2 id="quick-answer" className="text-item font-semibold">
                  {guide.quickAnswer.question}
                </h2>
                <p className="mt-2 leading-relaxed text-ink-700">
                  <CasText>{guide.quickAnswer.answer}</CasText>
                </p>
              </section>
            )}

            <details className="accordion group surface mt-6 lg:hidden">
              <summary className="px-5 !py-4">
                On this page
                <ChevronDown
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <Contents headings={headings} className="border-t border-border px-5 py-3" />
            </details>

            <div className="prose-site mt-10 space-y-11">
              {guide.sections.map((section) => (
                <section key={section.heading} id={headingId(section.heading)}>
                  <h2 className="!text-[1.5rem] !leading-snug sm:!text-[1.75rem]">{section.heading}</h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="mt-4">
                      <CasText>{paragraph}</CasText>
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-4">
                      {section.list.map((item) => (
                        <li key={item}>
                          <CasText>{item}</CasText>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.table && (
                    <ScrollTable label={section.table.caption} className="mt-6">
                      <table className="table-site min-w-[34rem]">
                        <caption className="px-4 py-3 text-left text-sm font-semibold text-foreground sm:px-5">
                          {section.table.caption}
                        </caption>
                        <thead>
                          <tr>
                            {section.table.columns.map((column) => (
                              <th key={column} scope="col">
                                {column}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, r) => (
                            <tr key={r}>
                              {row.map((cell, c) =>
                                c === 0 ? (
                                  <th key={c} scope="row">
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={c}>
                                    <CasText>{cell}</CasText>
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </ScrollTable>
                  )}
                </section>
              ))}
            </div>

            {guide.faqs && guide.faqs.length > 0 && (
              <section id={FAQ_ID} className="mt-14">
                <h2 className="text-[1.5rem] font-semibold leading-snug sm:text-[1.75rem]">Common questions</h2>
                <div className="mt-5">
                  <FaqList items={guide.faqs} />
                </div>
              </section>
            )}

            {relatedGuides.length > 0 && (
              <section className="mt-12">
                <h2 className="text-subheading font-semibold">Related guides</h2>
                <ul className="mt-3 divide-y divide-border border-y border-border">
                  {relatedGuides.map((related) => (
                    <li key={related!.slug}>
                      <Link href={`/guides/${related!.slug}`} className="tile-row flex items-start gap-3 py-3.5 text-body leading-snug">
                        <span className="tile-title flex-1 font-medium">
                          <CasText>{related!.title}</CasText>
                        </span>
                        <span aria-hidden="true" className="arrow mt-0.5 text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {guide.sources && guide.sources.length > 0 && (
              <section className="mt-12">
                <h2 className="text-subheading font-semibold">Sources and further reading</h2>
                <ul className="mt-3 space-y-0.5 text-sm">
                  {guide.sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-1.5 leading-snug">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <aside aria-labelledby="about-author" className="surface mt-12 p-5 sm:p-6">
              <h2 id="about-author" className="text-item font-semibold">
                About the author
              </h2>
              <p className="mt-2 text-sm">
                <Link href={author.path} rel="author" className="link-underline inline">
                  {author.name}
                </Link>
                <span className="text-muted-foreground"> · {author.role}, {siteConfig.name}</span>
              </p>
              <p className="mt-2 text-body text-muted-foreground">{author.bio}</p>
            </aside>

            <p className="mt-6 text-caption leading-relaxed text-muted-foreground">
              This guide gives general information about common trade and chemistry practice. It is not regulatory or
              technical advice for a specific product or market — confirm requirements for your application and
              destination before ordering.
            </p>

            {relatedIndustries.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <h2 className="mr-2 text-sm font-semibold">Related industries</h2>
                {relatedIndustries.map((industry) => (
                  <Link key={industry!.slug} href={industryHref(industry!)} className="tag">
                    {industry!.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Follows the reader on wide screens; on smaller ones the list sits above the text. */}
          <aside className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)] max-h-[calc(100dvh-var(--header-h)-4rem)] overflow-y-auto">
              <h2 className="text-sm font-semibold">On this page</h2>
              <Contents headings={headings} className="mt-3 border-l border-border" />
              <div className="mt-8 border-t border-border pt-6">
                <p className="text-sm text-muted-foreground">Have a specification ready? Send it with your quantity and destination.</p>
                <Button asChild size="sm" className="mt-4">
                  <Link href="/request-a-quote">Request a Quote</Link>
                </Button>
              </div>
            </div>
          </aside>
        </Container>
      </article>

      {products.length > 0 && (
        <Section tone="muted" spacing="tight">
          <Container>
            <h2 className="text-heading font-semibold">Products mentioned in this guide</h2>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <li key={product!.slug}>
                  <ProductCard product={product!} showCategory />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <CtaBand
        title="Request a quotation"
        description="Send the product, grade, quantity and destination and we will respond with availability and pricing."
      />
    </>
  )
}

/** Links to the sections of the guide. */
function Contents({ headings, className }: { headings: string[][]; className?: string }) {
  return (
    <ul className={cn("text-sm leading-snug", className)}>
      {headings.map(([id, title]) => (
        <li key={id}>
          <a href={`#${id}`} className="block rounded-sm py-1.5 text-muted-foreground transition-colors hover:text-primary lg:pl-4">
            {title}
          </a>
        </li>
      ))}
    </ul>
  )
}
