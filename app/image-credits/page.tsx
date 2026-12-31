/* eslint-disable @next/next/no-img-element -- small pre-sized WebP thumbnails */
import type { Metadata } from "next"
import Link from "next/link"

import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Container, PageHeader, ScrollTable, Section } from "@/components/layout/layout-primitives"
import { pageMetadata } from "@/lib/seo"
import { productImages, type ProductImage } from "@/lib/catalogue/images"
import { getProductBySlug, productHref, type Product } from "@/lib/catalogue"

export const metadata: Metadata = pageMetadata({
  title: "Image Credits",
  description: "Credits and licences for the photographs used on the Sheetal Aromatics website.",
  path: "/image-credits",
  index: false,
})

type Photo = Extract<ProductImage, { kind: "photo" }>

/** One row per photograph, listing every product that uses it. */
function photoRows(): { photo: Photo; products: Product[] }[] {
  const bySource = new Map<string, { photo: Photo; products: Product[] }>()
  for (const [slug, image] of Object.entries(productImages)) {
    if (image.kind !== "photo") continue
    const product = getProductBySlug(slug)
    if (!product) continue
    const row = bySource.get(image.src) ?? { photo: image, products: [] }
    row.products.push(product)
    bySource.set(image.src, row)
  }
  return [...bySource.values()].sort((a, b) => a.products[0].name.localeCompare(b.products[0].name))
}

export default function ImageCreditsPage() {
  const rows = photoRows()

  return (
    <>
      <Breadcrumbs trail={[{ name: "Image Credits", href: "/image-credits" }]} />

      <PageHeader
        title="Image credits"
        description="Most product photographs on this site are used under free licences from Wikimedia Commons, and we thank the photographers listed below. Those photos show the product or its botanical source and are representative, not photographs of material supplied by Sheetal Aromatics. Photographs of our own material, and chemical structure diagrams drawn from public PubChem records, are ours."
      />

      <Section spacing="tight">
        <Container>
          <ScrollTable label="Photographs, authors and licences">
            <table className="table-site min-w-[40rem]">
              <thead>
                <tr>
                  <th scope="col">Photo</th>
                  <th scope="col">Used for</th>
                  <th scope="col">Author</th>
                  <th scope="col">Licence</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ photo, products }) => (
                  <tr key={photo.src}>
                    <td>
                      <a href={photo.credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="block w-24">
                        <img
                          src={photo.src.replace(/\.webp$/, "-400.webp")}
                          alt={photo.alt}
                          width={96}
                          height={72}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/3] w-24 rounded-md border border-border object-cover"
                        />
                      </a>
                    </td>
                    <td>
                      <ul>
                        {products.map((product) => (
                          <li key={product.slug}>
                            <Link href={productHref(product)} className="inline-block py-0.5 font-medium text-foreground">
                              {product.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-1 text-caption text-muted-foreground">{photo.alt}</p>
                    </td>
                    <td>{photo.credit.author}</td>
                    <td className="whitespace-nowrap">
                      {photo.credit.licenseUrl ? (
                        <a
                          href={photo.credit.licenseUrl}
                          target="_blank"
                          rel="noopener noreferrer license"
                          className="inline-block py-0.5 underline"
                        >
                          {photo.credit.license}
                        </a>
                      ) : (
                        photo.credit.license
                      )}
                      <br />
                      <a
                        href={photo.credit.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block py-0.5 underline"
                      >
                        Source file
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollTable>

          <p className="mt-5 text-caption text-muted-foreground">
            Photographs have been cropped and resized for this site. Where a photo is licensed CC BY-SA, the adapted
            version is available under the same licence.
          </p>

          <section id="our-images" className="mt-12 max-w-3xl">
            <h2 className="text-subheading font-semibold">Our own photographs, illustrations and diagrams</h2>
            <p className="mt-3 text-body text-muted-foreground">
              Product photographs captioned as material supplied by Sheetal Aromatics are our own photographs of that
              material. Product illustrations marked &ldquo;illustrative image&rdquo; were created with AI from each
              product&apos;s documented appearance, and chemical structure diagrams are drawn by us from public PubChem
              records. All are
              © {new Date().getFullYear()} Sheetal Aromatics. You may use them to refer to our products if you credit
              Sheetal Aromatics and link to the product page. For any other use,{" "}
              <Link href="/contact" className="link-underline inline">
                contact us
              </Link>
              .
            </p>
          </section>
        </Container>
      </Section>
    </>
  )
}
