import type { ReactNode } from "react"

import { Container, Eyebrow } from "@/components/layout/layout-primitives"
import { SiteImage, type SiteImageName } from "@/components/sections/site-media"
import { cn } from "@/lib/utils"

export interface HeroFact {
  label: string
  value: ReactNode
  ident?: boolean
}

/**
 * Dark page heading with a photo beside it, cut like the side of the logo's
 * hexagon. Text and facts sit on solid green, never on the picture, so their
 * contrast does not depend on what is behind them.
 */
export function PhotoHero({
  image,
  eyebrow,
  title,
  facts,
  children,
}: {
  image: SiteImageName
  eyebrow: string
  title: ReactNode
  facts: HeroFact[]
  children: ReactNode
}) {
  return (
    <section className="on-dark bg-forest-900 text-white">
      <div className="relative">
        <Container>
          <div className="py-12 sm:py-16 lg:w-[54%] lg:py-20 lg:pr-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-4 text-title font-semibold">{title}</h1>
            {children}
          </div>
        </Container>
        <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9] lg:absolute lg:inset-y-0 lg:left-[57%] lg:right-0 lg:aspect-auto lg:[clip-path:polygon(5.5rem_0,100%_0,100%_100%,5.5rem_100%,0_50%)]">
          <SiteImage name={image} priority kenBurns representative labelSide="right" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>
      <div className="border-t border-white/12 bg-forest-950">
        <Container>
          <dl className="grid sm:grid-cols-3">
            {facts.map((fact, i) => (
              <div
                key={fact.label}
                className={cn("border-white/12 py-4 sm:py-6 sm:pr-6", i > 0 && "border-t sm:border-l sm:border-t-0 sm:pl-6")}
              >
                <dt className="text-caption text-forest-100/75">{fact.label}</dt>
                <dd className={cn("mt-0.5 font-semibold sm:text-item", fact.ident && "ident")}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  )
}
