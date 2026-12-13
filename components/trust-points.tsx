import { BadgeCheck } from "lucide-react"

import { cn } from "@/lib/utils"
import { iecNumber, siteConfig } from "@/lib/site-config"

const gst = siteConfig.registrations.find((r) => r.label.startsWith("GST"))?.value

/**
 * Verifiable trust facts shown next to enquiry buttons: years in business,
 * statutory registrations and documents. Only facts from site-config; no
 * response-time promise until the owner confirms one.
 */
export function TrustPoints({ documents, className }: { documents?: string; className?: string }) {
  const points = [
    `Supplying since ${siteConfig.establishedYear}, Ahmedabad`,
    [gst && `GST ${gst}`, iecNumber && `IEC ${iecNumber}`].filter(Boolean).join(" · "),
    documents ?? "COA and SDS on request",
  ].filter(Boolean)

  return (
    <ul className={cn("flex flex-col gap-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm", className)}>
      {points.map((point) => (
        <li key={point} className="flex items-start gap-2">
          <BadgeCheck aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent sm:h-4 sm:w-4" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}
