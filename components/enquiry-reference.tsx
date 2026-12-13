"use client"

import { useSearchParams } from "next/navigation"

/** The enquiry reference from ?ref= on /thank-you (format SA-YYMMDD-XXXX). */
export function EnquiryReference() {
  const ref = useSearchParams().get("ref") ?? ""
  if (!/^SA-\d{6}-[A-Z0-9]{4}$/.test(ref)) return null
  return (
    <p className="mt-6 inline-block rounded-md border border-border bg-muted px-3 py-1.5 text-sm">
      Your reference: <span className="font-mono font-semibold tabular-nums">{ref}</span>. Please quote it if you
      contact us about this enquiry.
    </p>
  )
}
