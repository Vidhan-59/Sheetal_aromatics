import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { ReactNode } from "react"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, ScrollTable, Section } from "@/components/layout/layout-primitives"
import { CategoryGrid } from "@/components/product/category-grid"
import { FilterableProductList } from "@/components/product/filterable-product-list"
import { ProductImage } from "@/components/product/product-image"
import { MolecularFormula } from "@/components/product/product-visual"
import { GuideTile } from "@/components/sections/guide-tile"
import { ImageLabel, SiteImage, type SiteImageName } from "@/components/sections/site-media"
import { CtaBand } from "@/components/sections/cta-band"
import { FaqList } from "@/components/sections/faq-list"
import { HowWeQuote } from "@/components/sections/how-we-quote"
import { JsonLd } from "@/components/seo/json-ld"
import { collectionSchema, faqSchema, pageMetadata } from "@/lib/seo"
import {
  categoryCover,
  countByCategory,
  getCategory,
  getProductsByCategory,
  productCategories,
  productHref,
  type Product,
} from "@/lib/catalogue"
import { productImageFor } from "@/lib/catalogue/images"
import { pluralize } from "@/lib/utils"
import { guidesForCategory } from "@/lib/content/guides"

type Params = Promise<{ category: string }>

/** Header photography for categories that have a fitting image. */
const categoryBanners: Partial<Record<string, SiteImageName>> = {
  "essential-oils": "botanicals",
  "aromatic-chemicals": "botanicals",
  "pharma-intermediates": "qc-lab",
  "phase-transfer-catalysts": "plant",
}

export function generateStaticParams() {
  return productCategories.map((category) => ({ category: category.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) return {}

  return pageMetadata({
    title: category.seo.title,
    description: category.seo.description,
    path: `/products/${category.slug}`,
    keywords: [
      `${category.name.toLowerCase()} supplier`,
      `${category.name.toLowerCase()} exporter India`,
      `${category.name.toLowerCase()} Ahmedabad`,
      "B2B chemical supply",
    ],
  })
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { category: slug } = await params
  const category = getCategory(slug)
  if (!category) notFound()

  const products = getProductsByCategory(category.slug)
  const banner = categoryBanners[category.slug]
  const cover = categoryCover(category.slug)
  const others = productCategories.filter((c) => c.slug !== category.slug)
  const categoryGuides = guidesForCategory(category.slug)
  const botanicals = products.filter((p) => p.botanicalName)
  // Buyers search abbreviations (TBAB, TEBAC): show the first one listed, as the product page title does.
  const abbreviation = (p: Product) =>
    p.synonyms?.find((s) => /^[A-Z][A-Z0-9-]{1,7}$/.test(s) && !p.name.includes(s))
  const showAbbreviations = products.some((p) => abbreviation(p))

  return (
    <>
      <JsonLd
        data={collectionSchema(category.name, category.description, `/products/${category.slug}`, products)}
      />
      {category.faqs?.length ? <JsonLd data={faqSchema(category.faqs)} /> : null}
      <Breadcrumbs
        trail={[
          { name: "Products", href: "/products" },
          { name: category.name, href: `/products/${category.slug}` },
        ]}
      />

      <PageHeader
        eyebrow={pluralize(products.length, "product")}
        title={category.name}
        description={category.intro}
        aside={
          // Wide screens only: on phones the products come first, and each has its own picture.
          <div className="relative hidden aspect-[4/3] w-[26rem] overflow-hidden rounded-xl lg:block xl:w-[30rem]">
            {banner ? (
              <SiteImage name={banner} kenBurns representative sizes="480px" />
            ) : (
              cover && (
                <>
                  <ProductImage product={cover} sizes="480px" />
                  <ImageLabel>{coverLabel(cover)}</ImageLabel>
                </>
              )
            )}
          </div>
        }
      />

      <Section tone="muted" spacing="tight">
        <Container>
          <h2 className="sr-only">{category.name} product list</h2>
          <CategoryGrid
            id={category.slug}
            groups={category.groups?.map((g) => ({ name: g, count: products.filter((p) => p.group === g).length }))}
            total={products.length}
          >
            <FilterableProductList products={products} priorityCount={2} />
          </CategoryGrid>
        </Container>
      </Section>

      {/* Quick-reference tables: identifiers for every product in the category, server-rendered so
          search and answer engines can read the list (e.g. "phase transfer catalysts CAS list"). */}
      {products.some((p) => p.casNumber) && (
        <Section spacing="tight">
          <Container>
            <h2 className="text-heading font-semibold">{category.name}: CAS numbers at a glance</h2>
            <p className="mt-3 max-w-3xl text-body text-muted-foreground">
              Supplied from Ahmedabad, India for domestic delivery and export. Grade and packing are confirmed against
              your specification.
            </p>
            <IdentityTable
              caption={`${category.name} with CAS numbers, formulas and forms`}
              products={products}
              columns={[
                ...(showAbbreviations
                  ? [{ heading: "Abbreviation", cell: (product: Product) => <span className="ident">{abbreviation(product) ?? "—"}</span> }]
                  : []),
                {
                  heading: "CAS number",
                  cell: (product) => (
                    <span className="ident whitespace-nowrap">{product.casNumber ?? (product.mixture ? "—, mixture" : "—")}</span>
                  ),
                },
                {
                  heading: "Formula",
                  cell: (product) => (product.molecularFormula ? <MolecularFormula formula={product.molecularFormula} /> : "—"),
                },
                { heading: "Form", cell: (product) => product.physicalForm ?? "—" },
              ]}
            />
          </Container>
        </Section>
      )}

      {/* Botanical counterpart of the CAS table: the identity buyers specify for plant raw materials. */}
      {botanicals.length > 0 && (
        <Section spacing="tight">
          <Container>
            <h2 className="text-heading font-semibold">{category.name}: botanical names and plant parts</h2>
            <p className="mt-3 max-w-3xl text-body text-muted-foreground">
              Name the species and the plant part in every purchase specification. Supplied from Ahmedabad, India for
              domestic delivery and export; grade and packing are confirmed against your specification.
            </p>
            <IdentityTable
              caption={`${category.name} with botanical names, plant parts and forms`}
              products={botanicals}
              columns={[
                { heading: "Botanical name", cell: (product) => <i>{product.botanicalName}</i> },
                { heading: "Plant part", cell: (product) => product.plantPart ?? "—" },
                { heading: "Form", cell: (product) => product.physicalForm ?? "Dried, whole or cut" },
              ]}
            />
          </Container>
        </Section>
      )}

      {category.buyerNotes?.length ? (
        <Section tone="muted" spacing="tight">
          <Container>
            <div className="border-b border-line-strong">
              {category.buyerNotes.map((note) => (
                <div key={note.heading} className="grid gap-x-16 gap-y-3 border-t border-line-strong py-8 lg:grid-cols-[0.8fr_1.2fr]">
                  <h2 className="text-subheading font-semibold">{note.heading}</h2>
                  <div className="space-y-4 text-body text-muted-foreground">
                    {note.paragraphs.map((text) => (
                      <p key={text.slice(0, 40)}>{text}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <HowWeQuote tone={products.some((p) => p.casNumber) ? "muted" : "paper"} />

      {/* Internal linking: buyer guides, then sibling categories */}
      <Section spacing="tight">
        <Container>
          {categoryGuides.length > 0 && (
            <div className="mb-14">
              <h2 className="text-heading font-semibold">Buyer guides for {category.name.toLowerCase()}</h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {categoryGuides.map((guide) => (
                  <li key={guide.slug}>
                    <GuideTile guide={guide} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <h2 className="text-subheading font-semibold">Other product categories</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/products/${other.slug}`} className="tag gap-2">
                  {other.name}
                  <span className="text-muted-foreground">{countByCategory(other.slug)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {category.faqs?.length ? (
        <Section tone="muted" spacing="tight">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <h2 className="text-heading font-semibold">{category.name}: buyer questions</h2>
              <FaqList items={category.faqs} />
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        title={`Request a quotation for ${category.name.toLowerCase()}`}
        description="Share the product, quantity, specification and destination, and we will respond with availability and pricing."
      />
    </>
  )
}

/** What the header picture shows, when it is a product photo from the category. */
function coverLabel(product: Product): string {
  const image = productImageFor(product.slug)
  if (image?.kind === "own") return product.name
  return image?.kind === "generated" ? "Illustrative image" : "Representative image"
}

/** One row per product: its name as a link, then the identifiers buyers compare. */
function IdentityTable({
  caption,
  products,
  columns,
}: {
  caption: string
  products: Product[]
  columns: { heading: string; cell: (product: Product) => ReactNode }[]
}) {
  return (
    <ScrollTable label={caption} className="mt-6">
      <table className="table-site min-w-[36rem]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Product</th>
            {columns.map((column) => (
              <th key={column.heading} scope="col">
                {column.heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.slug}>
              <th scope="row">
                <Link href={productHref(product)}>{product.name}</Link>
              </th>
              {columns.map((column) => (
                <td key={column.heading}>{column.cell(product)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollTable>
  )
}
