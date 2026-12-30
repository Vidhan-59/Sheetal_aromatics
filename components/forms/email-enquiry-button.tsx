"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { AtSign, Check, ChevronDown, Copy, ExternalLink, Mail } from "lucide-react"

import { Button, type ButtonProps } from "@/components/ui/button"
import { gmailLink, mailtoLink, siteConfig } from "@/lib/site-config"

/** Gap kept between the panel and the edge of the screen. */
const EDGE = 16

/**
 * Email button that asks how the buyer wants to write: Gmail in the browser,
 * their mail app, or just the address to copy. A plain disclosure (button plus
 * a panel of links), not an ARIA menu.
 */
export function EmailEnquiryButton({
  subject,
  body,
  variant = "outline",
  size = "lg",
  className,
  label = "Email",
}: {
  subject: string
  body?: string
  variant?: ButtonProps["variant"]
  size?: ButtonProps["size"]
  className?: string
  label?: string
}) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [shift, setShift] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  // The panel starts under the button's left edge; near the right of a narrow screen it would be cut
  // off, so it is moved back by however much it sticks out.
  useLayoutEffect(() => {
    if (!open) return
    const place = () => {
      const left = ref.current?.getBoundingClientRect().left ?? 0
      const width = panelRef.current?.offsetWidth ?? 0
      const overflow = left + width - (document.documentElement.clientWidth - EDGE)
      setShift(Math.max(0, Math.min(overflow, left - EDGE)))
    }
    place()
    window.addEventListener("resize", place)
    return () => window.removeEventListener("resize", place)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    // Escape closes the panel and hands focus back to the button that opened it.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard blocked by the browser: the address is written out just below the label.
    }
  }

  const row = "tile-row flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm"

  return (
    <div className="relative" ref={ref}>
      <Button
        ref={triggerRef}
        type="button"
        variant={variant}
        size={size}
        onClick={() => setOpen((value) => !value)}
        className={className}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
      >
        <Mail aria-hidden="true" />
        {label}
        <ChevronDown aria-hidden="true" className="chevron size-3.5" />
      </Button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          style={{ left: -shift }}
          onBlur={(event) => {
            const next = event.relatedTarget as Node | null
            if (next && !ref.current?.contains(next)) setOpen(false)
          }}
          className="absolute top-full z-30 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-lg border border-border bg-card p-2 shadow-overlay duration-200 animate-in fade-in-0 slide-in-from-top-1"
        >
          <a
            href={gmailLink(subject, body)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={row}
          >
            <ExternalLink aria-hidden="true" className="size-4 shrink-0 text-accent" />
            <span>
              <span className="tile-title block font-medium">Open in Gmail Web</span>
              <span className="block text-caption text-muted-foreground">Prefilled in browser</span>
            </span>
          </a>
          <a href={mailtoLink(subject, body)} onClick={() => setOpen(false)} className={row}>
            <AtSign aria-hidden="true" className="size-4 shrink-0 text-accent" />
            <span>
              <span className="tile-title block font-medium">Default mail app</span>
              <span className="block text-caption text-muted-foreground">Outlook, Apple Mail, etc.</span>
            </span>
          </a>
          <button type="button" onClick={copyAddress} className={row}>
            {copied ? (
              <Check aria-hidden="true" className="size-4 shrink-0 text-forest-500" />
            ) : (
              <Copy aria-hidden="true" className="size-4 shrink-0 text-accent" />
            )}
            <span>
              <span className="tile-title block font-medium">{copied ? "Address copied" : "Copy email address"}</span>
              <span className="block text-caption text-muted-foreground">{siteConfig.contact.email}</span>
            </span>
          </button>
        </div>
      )}
      {/* Announces the copy result; kept outside the panel so it is mounted before the text changes. */}
      <span aria-live="polite" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  )
}
