/**
 * Consent and conversion tracking.
 *
 * Two consent categories, chosen in the cookie banner:
 *  - analytics: Google Analytics 4 and Microsoft Clarity
 *  - ads:       the Meta Pixel and the Meta Conversions API
 * Nothing loads, and every track call here is a no-op, until the visitor has
 * accepted the category it belongs to.
 *
 * The GA4 measurement ID is the company's web stream ("Sheetal Aromatics
 * website"). It is public by design (it appears in every page that loads GA),
 * so it is the default here; NEXT_PUBLIC_GA_MEASUREMENT_ID (or NEXT_PUBLIC_GA_ID)
 * in Vercel overrides it, and setting either to "off" disables analytics.
 * The Meta Pixel has no default: without NEXT_PUBLIC_META_PIXEL_ID it is off.
 * NEXT_PUBLIC_* values are inlined at build time, so changing them needs a redeploy.
 */

const DEFAULT_GA_MEASUREMENT_ID = "G-Y9H1FPN5JL"
const configuredId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? process.env.NEXT_PUBLIC_GA_ID
export const GA_MEASUREMENT_ID = configuredId === "off" ? "" : configuredId || DEFAULT_GA_MEASUREMENT_ID

/**
 * Microsoft Clarity (heatmaps and session recordings), project "Sheetal
 * Aromatics". Loaded behind the same consent as GA4. Clarity masks form input
 * by default; keep masking on "Balanced" or "Strict" in Clarity's settings.
 * NEXT_PUBLIC_CLARITY_PROJECT_ID overrides it; "off" disables Clarity.
 */
const DEFAULT_CLARITY_PROJECT_ID = "zenhxzyfy8"
const configuredClarity = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
export const CLARITY_PROJECT_ID =
  configuredClarity === "off" ? "" : configuredClarity || DEFAULT_CLARITY_PROJECT_ID

/** Meta Pixel / dataset ID (digits only). Off unless set. */
export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim()

export const gaEnabled = GA_MEASUREMENT_ID.length > 0
export const clarityEnabled = CLARITY_PROJECT_ID.length > 0
export const metaEnabled = /^\d{5,20}$/.test(META_PIXEL_ID)
/** True when any consent-gated analytics tool is configured. */
export const analyticsEnabled = gaEnabled || clarityEnabled
/** Shows the cookie banner and the footer "Cookie settings" button. */
export const consentEnabled = analyticsEnabled || metaEnabled

/** Human-readable list for policy copy, e.g. "Google Analytics and Microsoft Clarity". */
export const analyticsToolNames = [gaEnabled && "Google Analytics", clarityEnabled && "Microsoft Clarity"]
  .filter(Boolean)
  .join(" and ")

/* -------------------------------- Consent -------------------------------- */

export interface ConsentChoice {
  analytics: boolean
  ads: boolean
}

const CONSENT_KEY = "sa-consent"
/** The single-choice key used before the advertising category existed ("granted" | "denied"). */
const LEGACY_CONSENT_KEY = "sa-analytics-consent"
/** Dispatched on window to reopen the cookie choice (footer "Cookie settings"). */
export const COOKIE_SETTINGS_EVENT = "sa:cookie-settings"
/** Dispatched on window after the visitor changes their choice; `detail` is the new ConsentChoice. */
export const CONSENT_CHANGE_EVENT = "sa:consent-change"

/**
 * Inline <head> script: marks <html data-consent="set"> before first paint when
 * a choice is stored, so the server-rendered banner is hidden by CSS and never
 * flashes (or becomes a late Largest Contentful Paint element).
 */
export const consentBootstrapScript = `try{if(localStorage.getItem('${CONSENT_KEY}')||localStorage.getItem('${LEGACY_CONSENT_KEY}'))document.documentElement.dataset.consent='set'}catch(e){}`

export function readConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ConsentChoice>
      return { analytics: parsed.analytics === true, ads: parsed.ads === true }
    }
    // A choice made before advertising was an option covered analytics only.
    const legacy = window.localStorage.getItem(LEGACY_CONSENT_KEY)
    if (legacy === "granted" || legacy === "denied") return { analytics: legacy === "granted", ads: false }
  } catch {
    // Storage blocked (private mode): treated as no choice yet.
  }
  return null
}

function expireCookies(match: (name: string) => boolean) {
  const domain = window.location.hostname.replace(/^www\./, "")
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!name || !match(name)) continue
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`
    document.cookie = `${name}=; Max-Age=0; path=/`
  }
}

export function storeConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...choice, at: new Date().toISOString() }))
    window.localStorage.removeItem(LEGACY_CONSENT_KEY)
  } catch {
    // Storage blocked: the choice lasts for this page view.
  }
  document.documentElement.dataset.consent = "set"

  // Only signals tools already on the page; this never loads anything (the
  // <Analytics> component renders the scripts once a category is granted).
  const w = window as unknown as Record<string, unknown> & {
    clarity?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
  if (GA_MEASUREMENT_ID) w[`ga-disable-${GA_MEASUREMENT_ID}`] = !choice.analytics
  if (choice.analytics) {
    w.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" })
    w.clarity?.("consent")
  } else {
    // Withdrawing consent after the tools loaded: stop collection and clear their cookies.
    w.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" })
    w.clarity?.("consent", false)
    expireCookies((n) => n === "_ga" || n.startsWith("_ga_") || n === "_clck" || n === "_clsk")
  }
  if (!choice.ads) {
    w.fbq?.("consent", "revoke")
    expireCookies((n) => n === "_fbp" || n === "_fbc")
  } else {
    w.fbq?.("consent", "grant")
  }
  if (!choice.analytics && !choice.ads) {
    // No consent: keep campaign attribution for this visit only (see lib/tracking/attribution.ts).
    try {
      window.localStorage.removeItem("sa-attribution")
    } catch {}
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_CHANGE_EVENT, { detail: choice }))
}

function granted(category: keyof ConsentChoice): boolean {
  if (typeof window === "undefined") return false
  return readConsent()?.[category] === true
}

/* ------------------------------- Event IDs -------------------------------- */

/** Shared between the browser Pixel and the Conversions API so Meta counts each event once. */
export function newEventId(prefix = "ev"): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
  return `${prefix}-${random}`
}

/* --------------------------------- GA4 ------------------------------------ */

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void

/** GA4 event; a no-op unless analytics consent is granted and gtag is loaded. */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (!granted("analytics")) return
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  gtag?.("event", name, { page_path: window.location.pathname, ...params })
}

/* ---------------------------------- Meta ---------------------------------- */

export type MetaBrowserEvent = "PageView" | "ViewContent" | "Contact" | "Lead"

type Fbq = (command: string, ...args: unknown[]) => void

/**
 * Meta Pixel event in the browser, plus the same event through the Conversions
 * API (except Lead, which the enquiry route sends itself once the email is
 * delivered). Both carry `eventId`, so Meta deduplicates them. No-op without
 * advertising consent or a Pixel ID.
 */
export function trackMeta(
  event: MetaBrowserEvent,
  customData: Record<string, unknown> = {},
  eventId: string = newEventId(event.toLowerCase()),
): string | undefined {
  if (!metaEnabled || !granted("ads")) return undefined
  const fbq = (window as unknown as { fbq?: Fbq }).fbq
  fbq?.("track", event, customData, { eventID: eventId })
  if (event !== "Lead") {
    const body = JSON.stringify({ eventName: event, eventId, url: window.location.href, customData })
    try {
      if (navigator.sendBeacon) navigator.sendBeacon("/api/meta-capi", new Blob([body], { type: "application/json" }))
      else fetch("/api/meta-capi", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } })
    } catch {
      // Never let measurement affect the visitor.
    }
  }
  return eventId
}

/** Whether the visitor has accepted advertising measurement (sent with enquiries for the server-side Lead). */
export function adsConsentGranted(): boolean {
  return metaEnabled && granted("ads")
}

/* --------------------------- Funnel events (both) -------------------------- */

/** Product page viewed: GA4 `view_item` + Meta `ViewContent` (either can be skipped, e.g. after a consent upgrade). */
export function trackViewItem(
  product: { slug: string; name: string; category: string },
  send: { analytics: boolean; ads: boolean } = { analytics: true, ads: true },
): void {
  if (send.analytics) {
    trackEvent("view_item", {
      items: [{ item_id: product.slug, item_name: product.name, item_category: product.category }],
    })
  }
  if (send.ads) {
    trackMeta("ViewContent", {
      content_ids: [product.slug],
      content_name: product.name,
      content_category: product.category,
      content_type: "product",
    })
  }
}

export type ContactMethod = "whatsapp" | "phone" | "email"

/** WhatsApp, call or email click: GA4 `contact` (plus the original per-channel event) + Meta `Contact`. */
export function trackContact(method: ContactMethod, linkUrl: string): void {
  const legacy = { whatsapp: "whatsapp_click", phone: "click_to_call", email: "email_click" }[method]
  // Kept so GA4 key events created on the original names keep counting.
  trackEvent(legacy, { link_url: linkUrl })
  trackEvent("contact", { method, link_url: linkUrl })
  trackMeta("Contact", { method })
}

/** Successful enquiry: GA4 `generate_lead` + browser Meta `Lead` (the server sends the CAPI Lead). */
export function trackLead(params: { kind: string; product: string; eventId?: string }): void {
  trackEvent("generate_lead", { form_kind: params.kind, product: params.product || "general" })
  if (params.eventId) trackMeta("Lead", { content_name: params.product || "general", form_kind: params.kind }, params.eventId)
}
