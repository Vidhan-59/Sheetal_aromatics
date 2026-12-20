import { ProductCard } from "@/components/product/product-card"
import { productSearchText, type Product } from "@/lib/catalogue"

/**
 * Product grid rendered on the server, with the data the in-page filters need
 * on each item. The filters (ProductExplorer, CategoryGrid) only show, hide and
 * reorder these items, so the cards, their images and the catalogue never ship
 * as client JavaScript, and every card is in the initial HTML.
 */
export function FilterableProductList({
  products,
  showCategory = false,
  priorityCount = 0,
}: {
  products: Product[]
  showCategory?: boolean
  /** How many leading cards load their image eagerly (they are the page's LCP on category pages). */
  priorityCount?: number
}) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, i) => (
        <li
          key={product.slug}
          data-filter-item=""
          data-category={product.category}
          data-group={product.group ?? ""}
          data-name={product.name.toLowerCase()}
          data-search={productSearchText(product)}
          className="h-full"
        >
          <ProductCard product={product} showCategory={showCategory} priority={i < priorityCount} />
        </li>
      ))}
    </ul>
  )
}
