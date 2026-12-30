import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { MolecularField } from "@/components/sections/molecular-field"
import { Container } from "@/components/layout/layout-primitives"

interface CtaBandProps {
  title: string
  description?: string
  primary?: { label: string; href: string }
  secondary?: { label: string; href: string }
}

/** Closing call to action. One per page at most, always the last thing before the footer. */
export function CtaBand({
  title,
  description,
  primary = { label: "Request a Quote", href: "/request-a-quote" },
  secondary = { label: "Contact Our Team", href: "/contact" },
}: CtaBandProps) {
  return (
    <section className="on-dark relative overflow-hidden bg-forest-900 text-white" data-no-print="">
      <MolecularField density={0.7} className="[mask-image:linear-gradient(90deg,transparent_35%,black_85%)]" />
      <Container className="relative grid gap-8 py-14 sm:py-18 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
        <div className="max-w-2xl">
          <h2 className="text-heading font-semibold">{title}</h2>
          {description && <p className="mt-3 text-lead text-forest-100/85">{description}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="brass">
            <Link href={primary.href}>
              {primary.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline-inverted">
            <Link href={secondary.href}>{secondary.label}</Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
