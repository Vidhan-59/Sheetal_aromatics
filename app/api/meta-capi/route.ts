/**
 * Browser → server relay for Meta Conversions API events (PageView,
 * ViewContent, Contact). The browser calls it only after the visitor accepted
 * advertising cookies, with the same event_id it gave the Pixel, so Meta
 * deduplicates the pair. Lead is not accepted here: /api/enquiry sends it once
 * the enquiry has actually been delivered.
 *
 * Always answers 204 quickly and never reports errors to the browser:
 * measurement must not affect the visitor.
 */
import { after, type NextRequest } from "next/server"
import { z } from "zod"

import { capiEnabled, metaCookies, sendCapiEvent } from "@/lib/tracking/meta-capi"
import { clientKey, createLimiter, sameSiteRequest, sameSiteUrl } from "@/lib/server/request-guard"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const limited = createLimiter(60, 60 * 1000)

const scalar = z.union([z.string().max(200), z.number(), z.boolean()])
const eventSchema = z.object({
  eventName: z.enum(["PageView", "ViewContent", "Contact"]),
  eventId: z.string().max(80).regex(/^[\w-]+$/),
  url: z.string().url().max(500),
  customData: z.record(z.string().max(40), z.union([scalar, z.array(z.string().max(120)).max(10)])).optional(),
})

const noContent = () => new Response(null, { status: 204 })

export async function POST(request: NextRequest) {
  if (!capiEnabled || !sameSiteRequest(request) || limited(clientKey(request))) return noContent()

  const length = Number(request.headers.get("content-length") ?? 0)
  if (length > 4000) return noContent()

  let body: unknown
  try {
    body = JSON.parse(await request.text())
  } catch {
    return noContent()
  }
  const parsed = eventSchema.safeParse(body)
  if (!parsed.success || !sameSiteUrl(request, parsed.data.url)) return noContent()

  const { eventName, eventId, url, customData } = parsed.data
  const cookies = metaCookies(request.headers.get("cookie"))
  const event = {
    eventName,
    eventId,
    eventSourceUrl: url,
    ip: clientKey(request),
    userAgent: request.headers.get("user-agent") ?? undefined,
    fbp: cookies.fbp,
    fbc: cookies.fbc,
    customData,
  }
  after(() => sendCapiEvent(event))
  return noContent()
}
