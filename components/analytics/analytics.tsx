"use client"

import Link from "next/link"
import Script from "next/script"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  analyticsEnabled,
  analyticsToolNames,
  CLARITY_PROJECT_ID,
  clarityEnabled,
  consentEnabled,
  COOKIE_SETTINGS_EVENT,
  GA_MEASUREMENT_ID,
  gaEnabled,
  META_PIXEL_ID,
  metaEnabled,
  readConsent,
  storeConsent,
  trackContact,
  trackMeta,
  type ConsentChoice,
} from "@/lib/tracking/analytics"
import { captureAttribution } from "@/lib/tracking/attribution"

/** Loads Meta's standard fbevents.js loader once, then initialises the Pixel. */
function loadMetaPixel() {
  type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; push: unknown; loaded: boolean; version: string }
  const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq }
  if (w.fbq) return
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue.push(args)
  } as Fbq
  fbq.queue = []
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = "2.0"
  w.fbq = fbq
  w._fbq = fbq
  const script = document.createElement("script")
  script.async = true
  script.src = "https://connect.facebook.net/en_US/fbevents.js"
  document.head.appendChild(script)
  fbq("init", META_PIXEL_ID)
}

/** Meta Pixel: loaded after advertising consent, with a PageView (+ CAPI twin) on every route change. */
function MetaPixel() {
  const pathname = usePathname()
  useEffect(() => {
    loadMetaPixel()
  }, [])
  useEffect(() => {
    trackMeta("PageView")
  }, [pathname])
  return null
}

/**
 * Cookie consent and the tools behind it. GA4 and Clarity load only after the
 * visitor accepts analytics; the Meta Pixel only after they accept advertising.
 * The banner is part of the server HTML and is hidden before first paint when a
 * choice is stored (see consentBootstrapScript), so it never appears late.
 * Also records campaign attribution and contact clicks (WhatsApp, call, email).
 */
export function Analytics() {
  const pathname = usePathname()
  // undefined = not read yet (server render / first paint), null = not decided.
  const [consent, setConsent] = useState<ConsentChoice | null | undefined>(undefined)

  useEffect(() => {
    if (!consentEnabled) return
    setConsent(readConsent())
    const reopen = () => {
      delete document.documentElement.dataset.consent
      setConsent(null)
    }
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen)
  }, [])

  useEffect(() => {
    captureAttribution()
  }, [pathname])

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!link) return
      const href = link.getAttribute("href") ?? ""
      // Each track call checks its own consent category, so this listener is always safe.
      if (href.startsWith("tel:")) trackContact("phone", href)
      else if (href.startsWith("mailto:")) trackContact("email", href.split("?")[0])
      else if (href.includes("mail.google.com/mail")) trackContact("email", "gmail_compose")
      else if (href.includes("wa.me/")) trackContact("whatsapp", href.split("?")[0])
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  if (!consentEnabled) return null

  function decide(choice: ConsentChoice) {
    storeConsent(choice)
    setConsent(choice)
  }

  const analyticsOn = consent?.analytics === true
  const adsOn = consent?.ads === true

  return (
    <>
      {analyticsOn && gaEnabled && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
          </Script>
        </>
      )}

      {analyticsOn && clarityEnabled && (
        // Microsoft's standard Clarity loader, then the consent signal (the visitor has accepted analytics).
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");window.clarity("consentv2",{ad_Storage:"${adsOn ? "granted" : "denied"}",analytics_Storage:"granted"});window.clarity("consent");`}
        </Script>
      )}

      {adsOn && metaEnabled && <MetaPixel />}

      {(consent === undefined || consent === null) && (
        <div
          role="dialog"
          aria-label="Cookie preferences"
          data-consent-banner=""
          className="fixed inset-x-4 bottom-[5.25rem] z-50 mx-auto max-w-xl rounded-lg border border-border bg-card p-5 shadow-overlay lg:bottom-6"
        >
          <p className="text-sm leading-relaxed text-muted-foreground">
            {metaEnabled ? (
              <>
                We use cookies only if you agree.{analyticsEnabled ? ` Analytics (${analyticsToolNames}) shows us how buyers use the site;` : ""}{" "}
                advertising (Meta Pixel) measures our Facebook and Instagram ads.{" "}
              </>
            ) : (
              <>
                We would like to use {analyticsToolNames} cookies to see how buyers find and use this site. No
                advertising cookies, and nothing is set unless you accept.{" "}
              </>
            )}
            {/* Not prefetched: the banner is on screen at load, so a prefetch would compete with the page itself on mobile. */}
            <Link href="/cookie-policy" prefetch={false} className="underline underline-offset-2 hover:text-foreground">
              Cookie policy
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {metaEnabled ? (
              <>
                <Button size="sm" onClick={() => decide({ analytics: analyticsEnabled, ads: true })}>
                  Accept all
                </Button>
                {analyticsEnabled && (
                  <Button size="sm" variant="outline" onClick={() => decide({ analytics: true, ads: false })}>
                    Analytics only
                  </Button>
                )}
              </>
            ) : (
              <Button size="sm" onClick={() => decide({ analytics: true, ads: false })}>
                Accept analytics
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={() => decide({ analytics: false, ads: false })}>
              Decline
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

/** Footer link that reopens the cookie choice. Renders nothing when no consent-gated tool is configured. */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!consentEnabled) return null
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}>
      Cookie settings
    </button>
  )
}
