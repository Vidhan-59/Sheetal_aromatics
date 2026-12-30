import type React from "react"

import { cn } from "@/lib/utils"

/** Page width. Every section uses it, so the left edge lines up from the logo to the footer. */
export function Container({
  className,
  children,
  size = "default",
}: {
  className?: string
  children: React.ReactNode
  size?: "default" | "narrow"
}) {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", size === "narrow" ? "max-w-3xl" : "max-w-7xl", className)}>
      {children}
    </div>
  )
}

/** Full-width band with a background tone and one of two vertical rhythms. */
export function Section({
  className,
  children,
  tone = "paper",
  id,
  spacing = "default",
}: {
  className?: string
  children: React.ReactNode
  tone?: "paper" | "muted" | "card"
  id?: string
  spacing?: "default" | "tight"
}) {
  return (
    <section
      id={id}
      className={cn(
        tone === "muted" && "bg-muted",
        tone === "card" && "bg-card",
        spacing === "tight" ? "py-12 sm:py-16" : "py-16 sm:py-20 lg:py-24",
        className,
      )}
    >
      {children}
    </section>
  )
}

/** Small label above a heading, marked with the hexagon from the logo. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{children}</p>
}

interface SectionHeadingProps {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Heading level — pages must keep exactly one h1. */
  as?: "h1" | "h2"
  className?: string
}

export function SectionHeading({ eyebrow, title, description, as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
      <Tag className={cn("font-semibold", Tag === "h1" ? "text-title" : "text-heading")}>{title}</Tag>
      {description && (
        <div className={cn("text-muted-foreground", Tag === "h1" ? "mt-5 text-lead" : "mt-4 text-base leading-relaxed")}>
          {description}
        </div>
      )}
    </div>
  )
}

/**
 * Heading of a light page: breadcrumbs sit directly above it, the honeycomb from
 * the logo behind it, and anything passed as children (buttons, facts) below.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  aside,
  children,
}: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Sits to the right on wide screens. */
  aside?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="hex-field border-b border-border">
      <Container className="py-10 sm:py-14 lg:py-16">
        <div className={cn(aside && "grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16")}>
          <div>
            <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
            {children}
          </div>
          {aside}
        </div>
      </Container>
    </div>
  )
}

/** Small key/value pair used in specification tables and fact strips. */
export function DataRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="spec-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export interface Step {
  title: string
  body: React.ReactNode
  /** Small line above the title, e.g. a period in a timeline. */
  label?: string
}

/**
 * A process or timeline. `row` lays the steps side by side under one rule on wide
 * screens; `list` stacks them. Steps are numbered for sighted readers and sit in
 * an ordered list, so screen readers count them too; a timeline shows the
 * hexagon instead of numbers.
 */
export function Steps({
  steps,
  layout = "list",
  numbered = true,
  className,
}: {
  steps: Step[]
  layout?: "row" | "list"
  numbered?: boolean
  className?: string
}) {
  const row = layout === "row"
  return (
    <ol
      className={cn(
        "grid",
        row ? "gap-x-8 gap-y-0 lg:auto-cols-fr lg:grid-flow-col" : "gap-0",
        className,
      )}
    >
      {steps.map((step, i) => (
        <li
          key={step.title}
          className={cn(
            "relative grid grid-cols-[2.25rem_1fr] pb-8 last:pb-0",
            // The line that joins the numbers.
            "before:absolute before:bottom-1 before:left-[1.0625rem] before:top-10 before:w-px before:bg-line-strong last:before:hidden",
            row &&
              "lg:block lg:pb-0 lg:before:bottom-auto lg:before:left-12 lg:before:-right-5 lg:before:top-[1.0625rem] lg:before:h-px lg:before:w-auto",
          )}
        >
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full border border-line-strong bg-card text-sm font-semibold tabular-nums text-primary"
          >
            {numbered ? i + 1 : <span className="hex-bullet text-accent" />}
          </span>
          <div className={cn("pl-4 pt-1.5", row && "lg:pl-0 lg:pt-5")}>
            {step.label && <p className="mb-0.5 text-caption font-semibold text-accent">{step.label}</p>}
            <h3 className="text-item font-semibold">{step.title}</h3>
            <div className="mt-1.5 text-body text-muted-foreground">{step.body}</div>
          </div>
        </li>
      ))}
    </ol>
  )
}

/**
 * Lets a wide table scroll sideways on small screens. Focusable and named, so
 * keyboard users can reach it and scroll with the arrow keys (WCAG 2.1.1).
 */
export function ScrollTable({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className={cn("surface overflow-x-auto", className)}>
      {children}
    </div>
  )
}
