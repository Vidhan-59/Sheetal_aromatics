"use client"

import { useEffect } from "react"

import { CONSENT_CHANGE_EVENT, readConsent, trackViewItem, type ConsentChoice } from "@/lib/tracking/analytics"

/**
 * Product page view: GA4 `view_item` and Meta `ViewContent` (with its
 * Conversions API twin). Each is sent once per page view: on load for the
 * categories already accepted, and for a newly accepted category as soon as the
 * visitor accepts it on this page.
 */
export function TrackViewItem({ slug, name, category }: { slug: string; name: string; category: string }) {
  useEffect(() => {
    const product = { slug, name, category }
    let sent: ConsentChoice = { analytics: false, ads: false }
    const send = (choice: ConsentChoice) => {
      const todo = { analytics: choice.analytics && !sent.analytics, ads: choice.ads && !sent.ads }
      if (!todo.analytics && !todo.ads) return
      sent = { analytics: sent.analytics || todo.analytics, ads: sent.ads || todo.ads }
      // A tick lets gtag / fbq initialise after a fresh accept; the track calls re-check consent themselves.
      window.setTimeout(() => trackViewItem(product, todo), 400)
    }
    const current = readConsent()
    if (current) send(current)
    const onConsent = (event: Event) => send((event as CustomEvent<ConsentChoice>).detail)
    window.addEventListener(CONSENT_CHANGE_EVENT, onConsent)
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onConsent)
  }, [slug, name, category])

  return null
}
