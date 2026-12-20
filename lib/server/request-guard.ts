/**
 * Shared protections for the POST routes (/api/enquiry, /api/meta-capi):
 * a best-effort rate limiter, the client IP, and a same-site origin check.
 */
import type { NextRequest } from "next/server"
import { siteConfig } from "@/lib/site-config"

/**
 * Per-process, in-memory throttle. Enough to stop casual abuse, but on Vercel
 * each serverless instance has its own memory (and instances are recycled), so
 * these limits are best-effort only. Real limits need a durable shared store
 * such as Upstash Redis (@upstash/ratelimit).
 */
export function createLimiter(maxPerWindow: number, windowMs: number) {
  const hits = new Map<string, number[]>()
  return function limited(key: string): boolean {
    const now = Date.now()
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
    if (recent.length >= maxPerWindow) {
      hits.set(key, recent)
      return true
    }
    recent.push(now)
    hits.set(key, recent)

    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k)
    }
    return false
  }
}

export function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")
  return (forwarded?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "unknown").trim()
}

function hostOf(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    return new URL(url).host.toLowerCase()
  } catch {
    return null
  }
}

const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/

/**
 * Rejects cross-site POSTs (another website scripting a visitor's browser into
 * submitting the form). Accepts the site's own host (with and without www) and
 * the host the request was served on, which covers Vercel preview URLs, plus
 * localhost outside production. A request without an Origin header must carry
 * a same-site Referer instead. Non-browser clients can send any header, so this
 * does not stop scripts; the rate limits and honeypot cover those.
 */
export function sameSiteRequest(request: NextRequest): boolean {
  const allowed = new Set<string>()
  const siteHost = hostOf(siteConfig.url)
  if (siteHost) {
    allowed.add(siteHost)
    allowed.add(siteHost.startsWith("www.") ? siteHost.slice(4) : `www.${siteHost}`)
  }
  const servedHost = (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))
    ?.split(",")[0]
    .trim()
    .toLowerCase()
  if (servedHost) allowed.add(servedHost)

  const isAllowed = (host: string | null): boolean =>
    host !== null && (allowed.has(host) || (process.env.NODE_ENV !== "production" && LOCAL_HOST.test(host)))

  const origin = request.headers.get("origin")
  if (origin) return isAllowed(hostOf(origin))
  return isAllowed(hostOf(request.headers.get("referer")))
}

/** True when `url` is an absolute URL on one of the hosts sameSiteRequest accepts for this request. */
export function sameSiteUrl(request: NextRequest, url: string): boolean {
  const host = hostOf(url)
  if (!host) return false
  const siteHost = hostOf(siteConfig.url)
  const servedHost = (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))?.split(",")[0].trim().toLowerCase()
  const bare = (h: string | null | undefined) => (h ?? "").replace(/^www\./, "")
  return bare(host) === bare(siteHost) || host === servedHost || (process.env.NODE_ENV !== "production" && LOCAL_HOST.test(host))
}
