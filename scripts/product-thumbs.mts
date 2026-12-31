/**
 * Makes the small product pictures (400×300) that phones load in lists, from
 * the full-size ones in public/images/products/. Existing files are kept; to
 * remake one, delete it first.
 *
 *   node scripts/blog/run-ts.mjs scripts/product-thumbs.mts
 *
 * Run it after adding a product photo by hand, or phones show a gap in lists.
 * (scripts/add-product-images.mts already makes every size.)
 */
import { existsSync } from "node:fs"
import { join } from "node:path"
import sharp from "sharp"
import { productsDatabase } from "@/lib/catalogue"
import { productImageFor } from "@/lib/catalogue/images"

let made = 0
let bytes = 0
for (const { slug } of productsDatabase) {
  const image = productImageFor(slug)
  if (!image || image.kind === "structure") continue
  const further = image.kind === "own" ? (image.more ?? []) : []
  for (const { src } of [image, ...further]) {
    const out = join("public", src.replace(/\.webp$/, "-400.webp"))
    if (existsSync(out)) continue
    const { size } = await sharp(join("public", src))
      .resize(400, 300, { fit: "cover" })
      .webp({ quality: 76, effort: 6 })
      .toFile(out)
    made++
    bytes += size
  }
}
console.log(made ? `${made} pictures made, ${(bytes / made / 1024).toFixed(1)} KB on average` : "Nothing to do: every picture has its small size")
