import type { Metadata } from "next"
import { ArrowDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, Section } from "@/components/layout/layout-primitives"
import { CategoryTile } from "@/components/product/category-tile"
import { ProductExplorer } from "@/components/product/product-explorer"
import { FilterableProductList } from "@/components/product/filterable-product-list"
import { CtaBand } from "@/components/sections/cta-band"
import { JsonLd } from "@/components/seo/json-ld"
import { collectionSchema, pageMetadata } from "@/lib/seo"
import { countByCategory, productCategories, productsDatabase } from "@/lib/catalogue"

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

      <PageHeader
        eyebrow="Catalogue"
        title="Chemical products catalogue"
        description={`${productsDatabase.length} products across ${productCategories.length} categories. Search by product name, CAS number or application, or filter by category. Specifications, packing and documentation are confirmed against each enquiry.`}
      >
        <Button asChild variant="outline" className="mt-7">
          <a href="#catalogue">
            Search all {productsDatabase.length} products
            <ArrowDown aria-hidden="true" />
          </a>
        </Button>
      </PageHeader>

      <Section tone="muted" spacing="tight">
        <Container>
          <h2 className="sr-only">Product categories</h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {productCategories.map((category) => (
              <li key={category.slug}>
                <CategoryTile category={category} text={category.tagline} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="tight" id="catalogue">
        <Container>
          <h2 className="mb-8 text-heading font-semibold">Search the catalogue</h2>
          <ProductExplorer
            categories={productCategories.map((c) => ({ slug: c.slug, name: c.name, count: countByCategory(c.slug) }))}
            total={productsDatabase.length}
          >
            <FilterableProductList products={productsDatabase} showCategory className="lg:grid-cols-2 xl:grid-cols-3" />
          </ProductExplorer>
        </Container>
      </Section>

      <CtaBand
        title="Not finding what you need?"
        description="Send us the product name and specification. If we can source it, we will tell you — and if we cannot, we will say so."
      />
    </>
  )
}
