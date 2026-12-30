/**
 * Makes the small category pictures used in the header's Products menu and the
 * mobile menu from each category's cover image.
 *
 *   node scripts/blog/run-ts.mjs scripts/category-thumbs.mts
 *
 * Run it again after changing a category's `cover` in lib/catalogue/categories.ts.
 */
import { join } from "node:path"
import sharp from "sharp"
import { categoryCover, productCategories } from "@/lib/catalogue"
import { productImageFor } from "@/lib/catalogue/images"

for (const { slug } of productCategories) {
  const cover = categoryCover(slug)
  const image = cover && productImageFor(cover.slug)
  if (!image || image.kind === "structure") {
    console.warn(`${slug}: no photo on its cover product, skipped`)
    continue
  }
  const out = join("public/images/categories", `${slug}.webp`)
  const { size } = await sharp(join("public", image.src)).resize(176, 132, { fit: "cover" }).webp({ quality: 72 }).toFile(out)
  console.log(`${out}  ${(size / 1024).toFixed(1)} KB`)
}
