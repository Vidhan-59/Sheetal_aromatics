import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Container, Section } from "@/components/layout/layout-primitives"
import { productCategories } from "@/lib/catalogue"

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="hex-field">
      <Section>
        <Container>
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-4 text-title font-semibold">This page does not exist</h1>
          <p className="mt-5 max-w-xl text-lead text-muted-foreground">
            The address may be mistyped, or the page may have moved. The product catalogue is the best place to start.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/products">Browse Products</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>

          <h2 className="mt-14 text-item font-semibold">Product categories</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {productCategories.map((category) => (
              <li key={category.slug}>
                <Link href={`/products/${category.slug}`} className="tag">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </div>
  )
}
