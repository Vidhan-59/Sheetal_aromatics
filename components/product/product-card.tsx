import Link from "next/link"
import { TriangleAlert } from "lucide-react"

import { MolecularFormula } from "@/components/product/product-visual"
import { ProductImage } from "@/components/product/product-image"
import { cn } from "@/lib/utils"
import { categoryName, productHref, type Product } from "@/lib/catalogue"

/**
 * Product card: picture, name, one-line summary, then the identifiers a buyer
 * checks first, set like the rows of a specification sheet. On phones it becomes
 * a compact row, so a long list stays quick to scan.
 *
 * Styles are in globals.css under "Product card": the catalogue page holds 90 of
 * these, and utility classes repeated on each one made its HTML very heavy.
 */
export function ProductCard({
  product,
  showCategory = false,
  className,
  priority = false,
}: {
  product: Product
  showCategory?: boolean
  className?: string
  /** Eager, high-priority image: only for the first cards above the fold (the page's LCP). */
  priority?: boolean
}) {
  return (
    <article className={cn("tile pcard", className)}>
      <div className="tile-media pcard-media">
        <ProductImage
          product={product}
          priority={priority}
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 112px"
        />
      </div>

      <div className="pcard-body">
        {showCategory && <p className="pcard-kicker">{categoryName(product.category)}</p>}
        <h3 className="tile-title pcard-title">
          <Link href={productHref(product)} className="cover-link">
            {product.name}
          </Link>
        </h3>
        <p className="pcard-summary">{product.summary}</p>

        {product.hazard && (
          <p className="pcard-hazard">
            <TriangleAlert aria-hidden="true" />
            {product.hazard.split(";")[0]}
          </p>
        )}

        <dl className="pcard-specs">
          {product.casNumber && (
            <div>
              <dt>CAS</dt>
              <dd className="ident">{product.casNumber}</dd>
            </div>
          )}
          {product.molecularFormula && (
            <div className="max-sm:hidden">
              <dt>Formula</dt>
              <dd>
                <MolecularFormula formula={product.molecularFormula} />
              </dd>
            </div>
          )}
          {product.botanicalName && (
            <div>
              <dt className="max-sm:sr-only">Botanical</dt>
              <dd className="italic">{product.botanicalName}</dd>
            </div>
          )}
          {product.physicalForm && (
            <div className="max-sm:hidden">
              <dt>Form</dt>
              <dd>{product.physicalForm}</dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  )
}
