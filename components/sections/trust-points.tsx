import { BadgeCheck } from "lucide-react"

import { cn } from "@/lib/utils"
import { iecNumber, siteConfig } from "@/lib/site-config"

const gst = siteConfig.registrations.find((r) => r.label.startsWith("GST"))?.value

/**
 * Verifiable trust facts shown next to enquiry buttons: years in business,
 * statutory registrations and documents. Only facts from site-config; no
 * response-time promise until the owner confirms one.
 */
export function TrustPoints({
  documents,
  layout = "list",
  className,
}: {
  documents?: string
  /** `row` puts the points side by side from tablets up. */
  layout?: "list" | "row"
  className?: string
}) {
  const points = [
    `Supplying since ${siteConfig.establishedYear}, Ahmedabad`,
    [gst && `GST ${gst}`, iecNumber && `IEC ${iecNumber}`].filter(Boolean).join(" · "),
    documents ?? "COA and SDS on request",
  ].filter(Boolean)

  return (
    <ul
      className={cn(
        "flex flex-col gap-2 text-sm leading-snug text-muted-foreground",
        layout === "row" && "sm:flex-row sm:flex-wrap sm:gap-x-7",
        className,
      )}
    >
      {points.map((point) => (
        <li key={point} className="flex items-start gap-2.5">
          <BadgeCheck aria-hidden="true" className="mt-px size-4 shrink-0 text-accent" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}
