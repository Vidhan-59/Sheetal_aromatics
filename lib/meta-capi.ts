/**
 * Meta Conversions API (server side). Sends website events to the same Pixel /
 * dataset as the browser, with the same event_id, so Meta deduplicates them.
 *
 * Off unless NEXT_PUBLIC_META_PIXEL_ID and META_CAPI_ACCESS_TOKEN are set.
 * Optional: META_CAPI_TEST_EVENT_CODE (Events Manager → Test events),
 * META_GRAPH_API_VERSION (default v27.0) and META_CAPI_DRY_RUN=1, which logs
 * the payload instead of sending it (local testing).
 *
 * Never throws and never blocks the visitor: callers fire it after responding.
 * Personal data (email, phone, name) is SHA-256 hashed before it leaves the server.
 */
import { createHash } from "node:crypto"

const PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim()
const ACCESS_TOKEN = (process.env.META_CAPI_ACCESS_TOKEN ?? "").trim()
const API_VERSION = process.env.META_GRAPH_API_VERSION || "v27.0"
const DRY_RUN = process.env.META_CAPI_DRY_RUN === "1"

export const capiEnabled = /^\d{5,20}$/.test(PIXEL_ID) && (ACCESS_TOKEN.length > 0 || DRY_RUN)

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex")

/** Normalised and hashed as Meta requires; undefined when the value is empty. */
export function hashEmail(email?: string): string | undefined {
  const v = (email ?? "").trim().toLowerCase()
  return v ? sha256(v) : undefined
}

export function hashPhone(phone?: string): string | undefined {
  // Digits only, with country code; a leading 00 international prefix is dropped.
  const digits = (phone ?? "").replace(/\D/g, "").replace(/^00/, "")
  return digits.length >= 7 ? sha256(digits) : undefined
}

function hashName(part?: string): string | undefined {
  const v = (part ?? "").trim().toLowerCase().replace(/[^\p{L}]/gu, "")
  return v ? sha256(v) : undefined
}

export interface CapiEvent {
  eventName: "PageView" | "ViewContent" | "Contact" | "Lead"
  eventId: string
  eventSourceUrl: string
  ip?: string
  userAgent?: string
  /** _fbp and _fbc cookies, read from the request. */
  fbp?: string
  fbc?: string
  email?: string
  phone?: string
  fullName?: string
  customData?: Record<string, unknown>
}

/** The request body Meta expects (exported so tests can inspect it). */
export function capiPayload(event: CapiEvent) {
  const [first, ...rest] = (event.fullName ?? "").trim().split(/\s+/)
  const em = hashEmail(event.email)
  const ph = hashPhone(event.phone)
  const fn = hashName(first)
  const ln = rest.length ? hashName(rest[rest.length - 1]) : undefined
  const userData = Object.fromEntries(
    Object.entries({
      em: em && [em],
      ph: ph && [ph],
      fn: fn && [fn],
      ln: ln && [ln],
      client_ip_address: event.ip,
      client_user_agent: event.userAgent,
      fbp: event.fbp,
      fbc: event.fbc,
    }).filter(([, v]) => v),
  )
  return {
    data: [
      {
        event_name: event.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: event.eventId,
        action_source: "website",
        event_source_url: event.eventSourceUrl,
        user_data: userData,
        ...(event.customData && Object.keys(event.customData).length ? { custom_data: event.customData } : {}),
      },
    ],
    ...(process.env.META_CAPI_TEST_EVENT_CODE ? { test_event_code: process.env.META_CAPI_TEST_EVENT_CODE } : {}),
  }
}

export async function sendCapiEvent(event: CapiEvent): Promise<void> {
  if (!capiEnabled) return
  const payload = capiPayload(event)
  if (DRY_RUN) {
    console.info(JSON.stringify({ meta_capi_dry_run: true, pixel: PIXEL_ID, ...payload }))
    return
  }
  try {
    const response = await fetch(`https://graph.facebook.com/${API_VERSION}/${PIXEL_ID}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, access_token: ACCESS_TOKEN }),
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) {
      console.warn(`[meta-capi] ${event.eventName} ${event.eventId} rejected: ${response.status} ${(await response.text()).slice(0, 300)}`)
    }
  } catch (error) {
    console.warn(`[meta-capi] ${event.eventName} ${event.eventId} failed:`, error instanceof Error ? error.message : error)
  }
}

/** Reads _fbp / _fbc from a Cookie header. */
export function metaCookies(cookieHeader: string | null): { fbp?: string; fbc?: string } {
  const out: { fbp?: string; fbc?: string } = {}
  for (const part of (cookieHeader ?? "").split(";")) {
    const [name, ...value] = part.trim().split("=")
    if (name === "_fbp") out.fbp = value.join("=").slice(0, 200)
    if (name === "_fbc") out.fbc = value.join("=").slice(0, 300)
  }
  return out
}

/**
 * fbc from a landing URL's fbclid, in Meta's documented format, for leads whose
 * browser had no _fbc cookie yet (e.g. the Pixel had not loaded before the form).
 */
export function fbcFromClickId(fbclid?: string, at?: string): string | undefined {
  if (!fbclid) return undefined
  const time = at ? Date.parse(at) : Date.now()
  return `fb.1.${Number.isFinite(time) ? time : Date.now()}.${fbclid.slice(0, 250)}`
}
