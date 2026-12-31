import Link from "next/link"

import { ProductImage } from "@/components/product/product-image"
import { categoryCover, countByCategory } from "@/lib/catalogue"
import type { ProductCategory } from "@/lib/catalogue/types"
import { pluralize } from "@/lib/utils"

/** A product category as a card: used on the home page and the products page. */
export function CategoryTile({
  category,
  text,
}: {
  category: ProductCategory
  /** Hidden on phones, where two tiles share a row. */
  text: string
}) {
  const cover = categoryCover(category.slug)
  return (
    <article className="tile flex h-full flex-col">
      <div className="tile-media aspect-[4/3] overflow-hidden rounded-t-[0.5625rem] bg-muted sm:aspect-[3/2]">
        {/* On phones the tile is 48vw wide. The smaller figure lets very sharp (3x) screens take the 400 px
            picture too: half the download, with no difference the eye can see. */}
        {cover && (
          <ProductImage
            product={cover}
            sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, (min-width: 640px) 48vw, 31vw"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <h3 className="tile-title text-body font-semibold leading-snug sm:text-item">
          <Link href={`/products/${category.slug}`} className="cover-link">
            {category.name}
          </Link>
        </h3>
        <p className="mt-1.5 hidden flex-1 text-sm leading-relaxed text-muted-foreground sm:block">{text}</p>
        <p className="mt-1 flex items-center justify-between text-caption text-muted-foreground sm:mt-4 sm:border-t sm:border-border sm:pt-3">
          {pluralize(countByCategory(category.slug), "product")}
          <span aria-hidden="true" className="arrow text-primary max-sm:hidden" />
        </p>
      </div>
    </article>
  )
}
