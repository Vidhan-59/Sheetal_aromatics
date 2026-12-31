"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Phone, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { cn } from "@/lib/utils"
import { siteConfig, whatsappLink } from "@/lib/site-config"

/**
 * Quick enquiry bar, small screens only. On a product page (which marks itself
 * with data-enquiry-product), Quote jumps to that page's pre-filled form and
 * WhatsApp carries the product's own message, so an ad click lands one tap away
 * from a product-specific enquiry.
 *
 * It moves out of the way while an enquiry form is on screen: the button would
 * only point at the form already in view, and would cover part of it. On very low
 * screens (a phone held sideways) it is left out, because the header and the bar
 * together would take more than a third of the view; the menu has the same buttons.
 */
export function MobileQuoteBar() {
  const pathname = usePathname()
  const [dismissed, setDismissed] = useState(false)
  const [formInView, setFormInView] = useState(false)
  const [product, setProduct] = useState<{ name: string; message: string } | null>(null)

  useEffect(() => {
    const el = document.querySelector<HTMLElement>("[data-enquiry-product]")
    setProduct(el ? { name: el.dataset.enquiryProduct ?? "", message: el.dataset.enquiryMessage ?? "" } : null)

    setFormInView(false)
    const form = document.querySelector("[data-enquiry-form]")
    if (!form) return
    const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), {
      // Ignore the strip at the bottom that the bar itself covers.
      rootMargin: "0px 0px -72px 0px",
    })
    observer.observe(form)
    return () => observer.disconnect()
  }, [pathname])

  if (dismissed) return null

  return (
    <aside
      aria-label="Quick enquiry"
      data-quote-bar=""
      inert={formInView}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pb-[calc(0.625rem+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md transition-transform duration-300 lg:hidden [@media(max-height:25rem)]:hidden",
        formInView && "translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-xl items-center gap-2">
        <Button asChild className="flex-1">
          {product ? <a href="#enquiry">Request a Quote</a> : <Link href="/request-a-quote">Request a Quote</Link>}
        </Button>
        <Button
          asChild
          variant="outline"
          size="icon"
          aria-label={product ? `WhatsApp about ${product.name}` : "WhatsApp Sheetal Aromatics"}
        >
          <a
            href={whatsappLink(product?.message || "Hello, I would like a quotation from Sheetal Aromatics.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
          </a>
        </Button>
        <Button asChild variant="outline" size="icon" aria-label="Call Sheetal Aromatics">
          <a href={`tel:${siteConfig.contact.phonePrimary.e164}`}>
            <Phone />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Hide enquiry bar"
          onClick={() => setDismissed(true)}
          className="-mr-2 w-9 text-muted-foreground"
        >
          <X />
        </Button>
      </div>
    </aside>
  )
}
