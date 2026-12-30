"use client"

import { useSearchParams } from "next/navigation"

/** The enquiry reference from ?ref= on /thank-you (format SA-YYMMDD-XXXX). */
export function EnquiryReference() {
  const ref = useSearchParams().get("ref") ?? ""
  if (!/^SA-\d{6}-[A-Z0-9]{4}$/.test(ref)) return null
  return (
    <p className="surface mt-6 px-5 py-4 text-body">
      Your reference: <span className="ident font-semibold">{ref}</span>. Please quote it if you
      contact us about this enquiry.
    </p>
  )
}
