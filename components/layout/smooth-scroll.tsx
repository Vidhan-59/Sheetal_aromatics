"use client"

import { useEffect, useState } from "react"
import type Lenis from "lenis"
import "lenis/dist/lenis.css"
import { ArrowUp } from "lucide-react"

import { cn } from "@/lib/utils"

/** The active Lenis instance, so other components can scroll through it. */
let lenis: Lenis | null = null

/**
 * Moves the keyboard along with the page, as the browser's own jump to an anchor
 * does. Without it the next press of Tab returns to where the visitor came from.
 */
function moveKeyboardTo(target: HTMLElement) {
  target.focus({ preventScroll: true })
  if (document.activeElement === target) return
  // Headings and sections cannot take focus, so allow it just for this moment.
  target.tabIndex = -1
  target.focus({ preventScroll: true })
  target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true })
}

/** Smoothly scrolls to the top, through Lenis when it is running. */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: "smooth" })
  moveKeyboardTo(document.body)
}

/**
 * Inertial smooth scrolling for wheel and trackpad, including in-page anchor
 * links (offset for the sticky header). Skipped entirely for visitors who
 * prefer reduced motion.
 *
 * Lenis only changes wheel and trackpad scrolling, so it is loaded on demand and
 * only on devices whose main pointer is a mouse or trackpad. Phones never
 * download or run it, which keeps it off the mobile critical path (LCP). On
 * touch screens, anchor links use the native smooth scroll and the header
 * offset set in globals.css (`scroll-behavior`, `scroll-padding-top`).
 */
export function SmoothScroll() {
  useEffect(() => {
    // Tells the inline script in app/layout.tsx that JavaScript is running, so scroll animations stay on.
    ;(window as Window & { __started?: boolean }).__started = true

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    let cancelled = false

    // Same-page anchor links (e.g. "Request Product Quote" → #enquiry): glide there,
    // clear of the sticky header, instead of the browser's instant jump.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
      const link = (event.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null
      if (!link || link.target === "_blank") return
      const url = new URL(link.href)
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
      if (!target) return
      event.preventDefault()
      // Re-measure first: images and lazy content may have changed the page height since load.
      lenis?.resize()
      // The header offset comes from the CSS scroll-padding-top on <html>, which Lenis honours.
      lenis?.scrollTo(target)
      moveKeyboardTo(target)
      history.pushState(null, "", url.hash)
    }

    // Pause while a dialog or drawer has locked page scroll (Radix sets this attribute).
    const observer = new MutationObserver(() => {
      if (document.body.hasAttribute("data-scroll-locked")) lenis?.stop()
      else lenis?.start()
    })

    import("lenis").then(({ default: LenisScroll }) => {
      if (cancelled) return
      lenis = new LenisScroll({
        autoRaf: true,
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      })
      document.addEventListener("click", onClick)
      observer.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] })
    })

    return () => {
      cancelled = true
      document.removeEventListener("click", onClick)
      observer.disconnect()
      lenis?.destroy()
      lenis = null
    }
  }, [])

  return null
}

/**
 * Floating "back to top" button. Shown after the first screens of scrolling and
 * put away at the footer, which has its own link, so it never covers the links
 * there.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let footerInView = false
    const update = () => setVisible(window.scrollY > 900 && !footerInView)
    const footer = document.querySelector("footer")
    const observer = new IntersectionObserver(([entry]) => {
      footerInView = entry.isIntersecting
      update()
    })
    if (footer) observer.observe(footer)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", update)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      inert={!visible}
      data-no-print=""
      className={cn(
        "btn btn-outline btn-icon fixed right-4 z-40 rounded-full shadow-raised transition-[opacity,transform] duration-300 lg:right-8",
        "bottom-[calc(5rem+env(safe-area-inset-bottom))] lg:bottom-8",
        visible ? "opacity-100" : "translate-y-3 opacity-0",
      )}
    >
      <ArrowUp aria-hidden="true" />
    </button>
  )
}

/** Text link version, for the footer. */
export function BackToTopLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={scrollToTop} className={className}>
      Back to top
      <ArrowUp aria-hidden="true" className="size-3.5" />
    </button>
  )
}
