import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, Section, SectionHeading } from "@/components/layout/layout-primitives"
import { ProductExplorer } from "@/components/product/product-explorer"
import { FilterableProductList } from "@/components/product/filterable-product-list"
import { ProductImage } from "@/components/product/product-image"
import { CtaBand } from "@/components/sections/cta-band"
import { JsonLd } from "@/components/seo/json-ld"
import { collectionSchema, pageMetadata } from "@/lib/seo"
import { pluralize } from "@/lib/utils"
import {
  categoryCover,
  countByCategory,
  productCategories,
  productsDatabase,
} from "@/lib/catalogue"

export const metadata: Metadata = pageMetadata({
  title: "Chemical Products Catalogue, India",
  description: `Browse ${productsDatabase.length} chemicals, oils, metals and Ayurvedic raw materials in ${productCategories.length} categories. Search by name or CAS number and request a quote. Ahmedabad, India.`,
  path: "/products",
  keywords: [
    "aromatic chemicals list",
    "essential oils supplier",
    "Ayurvedic products exporter",
    "pharma intermediates India",
    "phase transfer catalysts India",
    "chemical product catalogue India",
  ],
})

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={collectionSchema(
          "Products — Sheetal Aromatics",
          `Catalogue of ${productsDatabase.length} products supplied by Sheetal Aromatics.`,
          "/products",
          productsDatabase,
        )}
      />
      <Breadcrumbs trail={[{ name: "Products", href: "/products" }]} />

      <Section tone="paper" spacing="tight" className="hex-drift">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Catalogue"
            title="Chemical products catalogue"
            description={`${productsDatabase.length} products across ${productCategories.length} categories. Search by product name, CAS number or application, or filter by category. Specifications, packing and documentation are confirmed against each enquiry.`}
          />
        </Container>
      </Section>

      {/* Category overview */}
      <Section tone="muted" spacing="tight">
        <Container>
          <h2 className="sr-only">Product categories</h2>
          <ul className="grid gap-4 grid-cols-2 sm:grid-cols-3 xl:grid-cols-6">
            {productCategories.map((category) => {
              const sample = categoryCover(category.slug)
              return (
                <li key={category.slug} className="h-full">
                  <article className="tile group flex h-full flex-col overflow-hidden">
                    <div className="aspect-[3/2] overflow-hidden border-b border-border">
                      {sample && (
                        <ProductImage
                          product={sample}
                          sizes="(min-width: 1280px) 200px, (min-width: 640px) 33vw, 50vw"
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="text-sm font-semibold leading-snug">
                        <Link
                          href={`/products/${category.slug}`}
                          className="after:absolute after:inset-0 hover:text-primary"
                        >
                          {category.name}
                        </Link>
                      </h3>
                      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground">{category.tagline}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
                        {pluralize(countByCategory(category.slug), "product")}
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </Container>
      </Section>

      {/* Explorer */}
      <Section tone="paper" spacing="tight" id="catalogue">
        <Container>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Search the catalogue</h2>
          <div className="mt-8">
            <ProductExplorer
              categories={productCategories.map((c) => ({ slug: c.slug, name: c.name, count: countByCategory(c.slug) }))}
              total={productsDatabase.length}
            >
              <FilterableProductList products={productsDatabase} showCategory />
            </ProductExplorer>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Not finding what you need?"
        description="Send us the product name and specification. If we can source it, we will tell you — and if we cannot, we will say so."
      />
    </>
  )
}
