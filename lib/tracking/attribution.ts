/**
 * Campaign attribution for enquiries: which ad, campaign or site brought the
 * buyer, first and last time. Captured from the landing URL (utm_*, fbclid,
 * gclid) and the referrer, and sent with every enquiry form.
 *
 * Storage follows the cookie choice: with any consent it persists across visits
 * in localStorage ("sa-attribution"); without consent it lives in
 * sessionStorage and ends with the visit. It never leaves the browser except
 * inside an enquiry the visitor chooses to send.
 */

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "fbclid", "gclid"] as const
type Key = (typeof KEYS)[number]

export type Touch = Partial<Record<Key, string>> & {
  /** Path the visitor landed on. */
  landing: string
  /** External referrer host, if any. */
  referrer?: string
  at: string
}

export interface Attribution {
  first?: Touch
  last?: Touch
}

const STORAGE_KEY = "sa-attribution"

function consented(): boolean {
  try {
    const raw = window.localStorage.getItem("sa-consent")
    if (raw) {
      const c = JSON.parse(raw) as { analytics?: boolean; ads?: boolean }
      return c.analytics === true || c.ads === true
    }
    return window.localStorage.getItem("sa-analytics-consent") === "granted"
  } catch {
    return false
  }
}

export function readAttribution(): Attribution {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Attribution) : {}
  } catch {
    return {}
  }
}

function write(value: Attribution) {
  const json = JSON.stringify(value)
  try {
    window.sessionStorage.setItem(STORAGE_KEY, json)
    if (consented()) window.localStorage.setItem(STORAGE_KEY, json)
  } catch {
    // Storage blocked: attribution is simply not recorded.
  }
}

/** Records a touch when the URL carries campaign parameters or the visit came from another site. */
export function captureAttribution(): void {
  if (typeof window === "undefined") return
  const params = new URLSearchParams(window.location.search)
  const touch: Touch = { landing: window.location.pathname, at: new Date().toISOString() }
  let tagged = false
  for (const key of KEYS) {
    const value = params.get(key)
    if (value) {
      touch[key] = value.slice(0, 200)
      tagged = true
    }
  }
  let referrer: string | undefined
  try {
    const ref = document.referrer ? new URL(document.referrer).host : ""
    if (ref && ref !== window.location.host) referrer = ref
  } catch {}
  if (referrer) touch.referrer = referrer

  const current = readAttribution()
  // Untagged internal navigation is not a new touch; an external referrer is (organic, social, email).
  if (!tagged && !referrer) {
    if (consented() && current.first) write(current) // promote the session copy once consent is given
    return
  }
  write({ first: current.first ?? touch, last: touch })
}

/** One-line summary of a touch for emails and logs, e.g. "meta / paid_social / preservatives · fbclid". */
export function describeTouch(touch?: Touch): string {
  if (!touch) return "—"
  const source = [touch.utm_source, touch.utm_medium, touch.utm_campaign].filter(Boolean).join(" / ")
  const ids = [touch.fbclid && "fbclid", touch.gclid && "gclid"].filter(Boolean).join(", ")
  const parts = [
    source || (touch.referrer ? `referral: ${touch.referrer}` : "direct"),
    touch.utm_content && `content: ${touch.utm_content}`,
    touch.utm_term && `term: ${touch.utm_term}`,
    ids && `click id: ${ids}`,
    `landed on ${touch.landing}`,
  ].filter(Boolean)
  return parts.join(" · ")
}
