"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Mail, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Logo } from "@/components/brand/logo"
import { activeEntryId } from "@/components/layout/header/active-entry"
import { HeaderSearch } from "@/components/layout/header/header-search"
import { MegaPanel } from "@/components/layout/header/mega-panel"
import { MobileNav } from "@/components/layout/header/mobile-nav"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site-config"
import type { NavEntry } from "@/lib/navigation"

/** Pauses that stop menus flickering when the pointer only crosses the bar. */
const OPEN_DELAY = 90
const SWITCH_DELAY = 60
const CLOSE_DELAY = 200

/**
 * Site header: a contact strip that scrolls away, and a sticky bar whose height
 * never changes (so nothing on the page shifts while scrolling).
 *
 * Menus open on hover with a mouse and on click, tap, Enter or Space everywhere.
 * A menu opened by click stays until it is closed: by a second click, Escape,
 * a click elsewhere, choosing a link, or moving keyboard focus past it.
 *
 * `entries` is built on the server (lib/navigation.ts reads the catalogue) and
 * passed in, so the product database never ships in the header's JavaScript.
 */
export function SiteHeader({ entries }: { entries: NavEntry[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState<string | null>(null)
  /** Menu pictures are requested the first time a menu opens, not on page load. */
  const [images, setImages] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pinned = useRef(false)
  const timer = useRef<number | undefined>(undefined)
  const navRef = useRef<HTMLElement>(null)

  const show = useCallback((id: string, pin: boolean) => {
    window.clearTimeout(timer.current)
    pinned.current = pin
    setImages(true)
    setOpen(id)
  }, [])

  const close = useCallback(() => {
    window.clearTimeout(timer.current)
    pinned.current = false
    setOpen(null)
  }, [])

  const later = (action: () => void, delay: number) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(action, delay)
  }

  useEffect(close, [pathname, close])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      // Put the keyboard back on the menu's button; leave focus alone if it was elsewhere on the page.
      if (navRef.current?.contains(document.activeElement)) document.getElementById(`nav-trigger-${open}`)?.focus()
      close()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) close()
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open, close])

  const active = activeEntryId(entries, pathname)
  // Between 1024 and 1279 px some links are not in the bar; there, the menu that lists the page is marked instead.
  const activeNarrow = activeEntryId(
    entries.filter((entry) => entry.kind === "menu" || !entry.wideOnly),
    pathname,
  )
  const activeState = (id: string) => (id === active ? "true" : id === activeNarrow ? "narrow" : undefined)

  const products = entries.find((entry) => entry.kind === "menu" && entry.id === "products")
  const popular = products?.kind === "menu" ? products.secondary : undefined

  return (
    // display: contents, so the bar inside can stick for the whole length of the page.
    <header className="contents">
      <div className="on-dark hidden bg-forest-900 text-forest-100 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-6 px-8 text-caption">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${siteConfig.contact.phonePrimary.e164}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone aria-hidden="true" className="size-3.5 text-brass-400" />
              {siteConfig.contact.phonePrimary.display}
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail aria-hidden="true" className="size-3.5 text-brass-400" />
              {siteConfig.contact.email}
            </a>
          </div>
          <span className="text-forest-100/80">
            Established {siteConfig.establishedYear} · Ahmedabad, India · Supply &amp; Export · Custom Manufacturing to Spec
          </span>
        </div>
      </div>

      <div
        data-scrolled={scrolled || undefined}
        className={cn(
          "sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
          open ? "bg-card" : "bg-background/95",
          scrolled && !open
            ? "border-line-strong/70 shadow-[0_14px_30px_-24px_rgb(10_36_26/0.6)]"
            : "border-border",
        )}
      >
        <div className="mx-auto flex h-(--header-h) max-w-7xl items-center gap-2 px-4 sm:px-6 lg:gap-3 lg:px-8">
          <Logo size="md" showTagline={false} className="shrink-0" />

          <nav
            ref={navRef}
            aria-label="Main"
            className="ml-auto hidden h-full lg:block"
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse" && !pinned.current) later(close, CLOSE_DELAY)
            }}
            onPointerEnter={() => {
              // Back inside before the closing delay ran out.
              if (open) window.clearTimeout(timer.current)
            }}
          >
            <ul className="flex h-full items-stretch">
              {entries.map((entry) =>
                entry.kind === "link" ? (
                  <li key={entry.id} className={entry.wideOnly ? "hidden xl:block" : undefined}>
                    <Link
                      href={entry.href}
                      data-active={activeState(entry.id)}
                      aria-current={pathname === entry.href ? "page" : undefined}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse" && open && !pinned.current) later(close, SWITCH_DELAY)
                      }}
                      onClick={close}
                      className="nav-item"
                    >
                      {entry.label}
                    </Link>
                  </li>
                ) : (
                  <li
                    key={entry.id}
                    onBlur={(event) => {
                      const next = event.relatedTarget as Node | null
                      if (open === entry.id && next && !event.currentTarget.contains(next)) close()
                    }}
                  >
                    <button
                      type="button"
                      id={`nav-trigger-${entry.id}`}
                      data-active={activeState(entry.id)}
                      aria-expanded={open === entry.id}
                      aria-controls={`nav-panel-${entry.id}`}
                      onPointerEnter={(event) => {
                        // Touch and pen open with a tap (the click below); only a mouse can hover.
                        if (event.pointerType !== "mouse" || open === entry.id) return
                        later(() => show(entry.id, false), open ? SWITCH_DELAY : OPEN_DELAY)
                      }}
                      onClick={() => {
                        // The first click on a hovered menu keeps it open; the second closes it.
                        if (open === entry.id && pinned.current) close()
                        else show(entry.id, true)
                      }}
                      className="nav-item"
                    >
                      {entry.label}
                      <ChevronDown aria-hidden="true" className="chevron size-3.5 opacity-60" />
                    </button>
                    <MegaPanel
                      menu={entry}
                      open={open === entry.id}
                      images={images}
                      pathname={pathname}
                      onNavigate={close}
                    />
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ml-auto flex min-w-0 items-center gap-1 lg:ml-1 lg:gap-2.5">
            <HeaderSearch popular={popular} />
            <Button asChild className="hidden lg:inline-flex">
              <Link href="/request-a-quote">Request a Quote</Link>
            </Button>
            <MobileNav entries={entries} active={active} pathname={pathname} />
          </div>
        </div>

        {/* Shades the page while a menu is open; a click on it closes the menu. */}
        <div
          aria-hidden="true"
          onClick={close}
          className={cn(
            "absolute inset-x-0 top-full -z-10 hidden h-dvh bg-forest-950/30 transition-opacity duration-300 lg:block",
            open ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        />
      </div>
    </header>
  )
}
