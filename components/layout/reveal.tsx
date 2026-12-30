"use client"

import { useEffect, useRef, type ReactNode } from "react"

import { cn } from "@/lib/utils"

/** One observer for every element on the page, created on first use. */
let observer: IntersectionObserver | null = null

function observe(node: Element) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("is-visible")
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  )
  observer.observe(node)
  return () => observer?.unobserve(node)
}

/**
 * Fades content in as it scrolls into view. Content is visible when JavaScript
 * has not run and when the visitor prefers reduced motion (see globals.css), so
 * this is strictly an enhancement. The class is set on the element directly: no
 * React state, so revealing a long grid causes no re-rendering.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode
  className?: string
  /** Milliseconds; use small steps (40–80) to stagger neighbours. */
  delay?: number
  as?: "div" | "li"
}) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (ref.current) return observe(ref.current)
  }, [])

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
