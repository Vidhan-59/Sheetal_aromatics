/* eslint-disable @next/next/no-img-element -- 176×132 WebP pictures made for this menu; the Next image
   optimiser is disabled for this site (see next.config.mjs). */
import Link from "next/link"
import { ArrowRight, Clock, Mail, Phone } from "lucide-react"

import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { cn } from "@/lib/utils"
import { siteConfig, whatsappLink } from "@/lib/site-config"
import type { NavItem, NavMenu } from "@/lib/navigation"

/** Columns in each menu's main area, chosen so every row is full. */
const columns: Record<string, string> = {
  products: "grid-cols-2",
  industries: "grid-cols-4",
  resources: "grid-cols-2 xl:grid-cols-3",
  company: "grid-cols-2",
}

/**
 * Full-width panel under the header. It stays in the page while closed (so the
 * links are in the HTML and the button's aria-controls is valid) but is hidden
 * from view, keyboard and screen readers with `visibility`.
 */
export function MegaPanel({
  menu,
  open,
  images,
  pathname,
  onNavigate,
}: {
  menu: NavMenu
  open: boolean
  images: boolean
  pathname: string
  onNavigate: () => void
}) {
  const hasAside = Boolean(menu.secondary || menu.showContact)

  return (
    <div
      id={`nav-panel-${menu.id}`}
      data-lenis-prevent=""
      onClick={(event) => {
        if ((event.target as Element).closest("a")) onNavigate()
      }}
      className={cn(
        "absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain border-b border-border bg-card shadow-overlay duration-250",
        // `visibility` is animated only on the way out. On the way in the links must be there at once,
        // or a quick press of Tab after Enter skips the menu.
        open
          ? "visible translate-y-0 opacity-100 transition-[opacity,transform]"
          : "pointer-events-none invisible -translate-y-2 opacity-0 transition-[opacity,transform,visibility]",
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl px-8 pb-9 pt-6",
          hasAside && "grid grid-cols-[minmax(0,1fr)_17rem] gap-x-8 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-x-12",
        )}
      >
        <div>
          <PanelHeading title={menu.primary.title}>
            <Link href={menu.href} className="link-underline text-sm">
              {menu.overview.label}
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </PanelHeading>
          <ul className={cn("-mx-3 mt-3 grid gap-x-3 gap-y-1", columns[menu.id] ?? "grid-cols-2")}>
            {menu.primary.items.map((item) => (
              <li key={item.href}>
                <PanelLink item={item} images={images} current={pathname === item.href} />
              </li>
            ))}
            {menu.id === "industries" && (
              <li>
                <PanelLink
                  item={{
                    label: "Not sure where you fit?",
                    href: "/request-a-quote",
                    description: "Send us the product name or CAS number and what it is for.",
                  }}
                  images={false}
                  current={false}
                />
              </li>
            )}
          </ul>
        </div>

        {menu.secondary && (
          <aside aria-label={menu.secondary.title} className="border-l border-border pl-8">
            <PanelHeading title={menu.secondary.title} />
            <ul className="-mx-3 mt-3">
              {menu.secondary.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="tile-row block rounded-md px-3 py-2 text-sm">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="tile-title font-medium">{item.label}</span>
                      {item.meta && <span className="ident shrink-0 text-xs text-muted-foreground">{item.meta}</span>}
                    </span>
                    {item.description && (
                      <span className="mt-0.5 block text-caption text-muted-foreground">{item.description}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {menu.showContact && (
          <aside aria-label="Talk to us" className="border-l border-border pl-8">
            <PanelHeading title="Talk to us" />
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${siteConfig.contact.phonePrimary.e164}`}
                  className="inline-flex items-center gap-2.5 font-medium transition-colors hover:text-primary"
                >
                  <Phone aria-hidden="true" className="size-4 text-accent" />
                  {siteConfig.contact.phonePrimary.display}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink("Hello, I would like a quotation from Sheetal Aromatics.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-medium transition-colors hover:text-primary"
                >
                  <WhatsAppIcon className="size-4 text-accent" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 font-medium transition-colors hover:text-primary"
                >
                  <Mail aria-hidden="true" className="size-4 text-accent" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-muted-foreground">
                <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                {siteConfig.businessHours.summary}
              </li>
            </ul>
          </aside>
        )}
      </div>
    </div>
  )
}

function PanelHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="flex min-h-9 items-center justify-between gap-4 border-b border-border pb-2.5">
      <p className="label">{title}</p>
      {children}
    </div>
  )
}

function PanelLink({ item, images, current }: { item: NavItem; images: boolean; current: boolean }) {
  return (
    <Link
      href={item.href}
      aria-current={current ? "page" : undefined}
      className="tile-row flex h-full items-start gap-4 rounded-md p-3 aria-[current=page]:bg-forest-50"
    >
      {item.image && (
        <span className="block h-[3.375rem] w-18 shrink-0 overflow-hidden rounded-sm bg-muted">
          {images && (
            <img src={item.image} width={176} height={132} alt="" decoding="async" className="size-full object-cover" />
          )}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-3">
          <span className="tile-title text-sm font-semibold leading-snug">{item.label}</span>
          {item.meta && item.image && (
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{item.meta}</span>
          )}
        </span>
        {item.description && (
          <span className="mt-1 block text-caption text-muted-foreground">{item.description}</span>
        )}
        {item.meta && !item.image && <span className="mt-1 block text-xs text-muted-foreground">{item.meta}</span>}
      </span>
    </Link>
  )
}
