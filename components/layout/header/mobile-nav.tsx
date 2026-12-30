"use client"

import { startTransition, useEffect, useId, useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { cn } from "@/lib/utils"
import { siteConfig, whatsappLink } from "@/lib/site-config"
import type { NavEntry, NavMenu } from "@/lib/navigation"

/**
 * Menu for phones and tablets. It leaves a strip of the page visible, so a tap
 * beside it closes it; so do the close button, Escape and choosing any link,
 * including a link to the page already open.
 */
export function MobileNav({
  entries,
  active,
  pathname,
}: {
  entries: NavEntry[]
  active: string | null
  pathname: string
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  // Pages that have their own row are not repeated inside a menu.
  const ownRow = new Set(entries.filter((entry) => entry.kind === "link").map((entry) => entry.href))

  return (
    // Opening is a transition: the tap is answered first, then the panel is built, which takes a slow phone a moment.
    <Sheet open={open} onOpenChange={(next) => (next ? startTransition(() => setOpen(true)) : setOpen(false))}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="-mr-2.5 lg:hidden">
          <Menu aria-hidden="true" className="size-6" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        aria-describedby={undefined}
        className="w-[min(24rem,calc(100vw-3rem))]"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false)
        }}
      >
        <div className="flex h-(--header-h) shrink-0 items-center justify-between border-b border-border pl-5 pr-2.5">
          <SheetTitle className="font-display text-item font-semibold">Menu</SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" aria-label="Close menu">
              <X aria-hidden="true" className="size-6" />
            </Button>
          </SheetClose>
        </div>

        <nav aria-label="Mobile" data-lenis-prevent="" className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6">
          <ul className="divide-y divide-border">
            <li>
              <MobileRow href="/" label="Home" current={pathname === "/"} />
            </li>
            {entries.map((entry) => {
              if (entry.kind === "link") {
                return (
                  <li key={entry.id}>
                    <MobileRow href={entry.href} label={entry.label} current={pathname === entry.href} />
                  </li>
                )
              }
              const items = entry.primary.items.filter((item) => !ownRow.has(item.href))
              return (
                <li key={entry.id}>
                  {items.length === 1 ? (
                    <MobileRow href={items[0].href} label={items[0].label} current={pathname === items[0].href} />
                  ) : (
                    <MobileSection menu={entry} items={items} active={active === entry.id} pathname={pathname} />
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="shrink-0 space-y-2.5 border-t border-border bg-muted px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4">
          <Button asChild size="lg" className="w-full">
            <Link href="/request-a-quote">Request a Quote</Link>
          </Button>
          <div className="grid grid-cols-2 gap-2.5">
            <Button asChild variant="outline">
              <a href={`tel:${siteConfig.contact.phonePrimary.e164}`}>
                <Phone aria-hidden="true" />
                Call
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href={whatsappLink("Hello, I would like a quotation from Sheetal Aromatics.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

const rowClass =
  "flex min-h-13 w-full items-center justify-between gap-3 text-left text-base font-medium transition-colors hover:text-primary aria-[current=page]:text-primary"

function MobileRow({ href, label, current }: { href: string; label: string; current: boolean }) {
  return (
    <Link href={href} aria-current={current ? "page" : undefined} className={rowClass}>
      {label}
      {current && <CurrentMark />}
    </Link>
  )
}

function CurrentMark() {
  return <span aria-hidden="true" className="hex-bullet text-brass-500" />
}

function MobileSection({
  menu,
  items,
  active,
  pathname,
}: {
  menu: NavMenu
  items: NavMenu["primary"]["items"]
  active: boolean
  pathname: string
}) {
  const id = useId()
  const [expanded, setExpanded] = useState(active)

  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded((value) => !value)}
        className={cn(rowClass, active && "text-primary")}
      >
        {menu.label}
        <ChevronDown aria-hidden="true" className="chevron size-5 text-muted-foreground" />
      </button>
      <div
        id={id}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300",
          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        {/* inert while collapsed: the 0fr row only hides the links from view, so without it they stay reachable by keyboard. */}
        <div className="overflow-hidden" inert={!expanded}>
          <ul className="mb-3 border-l-2 border-forest-100">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex min-h-11 items-center justify-between gap-3 py-2 pl-4 text-body leading-snug text-ink-700 transition-colors hover:text-primary aria-[current=page]:font-medium aria-[current=page]:text-primary"
                >
                  {item.label}
                  {item.image && (
                    <span className="shrink-0 text-caption tabular-nums text-muted-foreground">{item.meta}</span>
                  )}
                </Link>
              </li>
            ))}
            {menu.id === "resources" &&
              menu.secondary?.items
                .filter((item) => item.href !== "/request-a-quote")
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex min-h-11 items-center py-2 pl-4 text-body leading-snug text-ink-700 transition-colors hover:text-primary aria-[current=page]:font-medium aria-[current=page]:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            <li>
              <Link
                href={menu.href}
                className="arrow-nudge flex min-h-11 items-center gap-1.5 py-2 pl-4 text-body font-semibold text-primary"
              >
                {menu.overview.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
