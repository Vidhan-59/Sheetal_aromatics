"use client"

import { useSearchParams } from "next/navigation"

import { cn } from "@/lib/utils"

function ReferenceBox({ reference, className }: { reference: string; className?: string }) {
  return (
    <p className={cn("surface mt-6 px-5 py-4 text-body", className)}>
      Your reference: <span className="ident font-semibold">{reference}</span>. Please quote it if you
      contact us about this enquiry.
    </p>
  )
}

/** The enquiry reference from ?ref= on /thank-you (format SA-YYMMDD-XXXX). */
export function EnquiryReference() {
  const ref = useSearchParams().get("ref") ?? ""
  if (!/^SA-\d{6}-[A-Z0-9]{4}$/.test(ref)) return null
  return <ReferenceBox reference={ref} />
}

/** Holds the same space until the browser has read the address, so the text below does not jump. */
export function EnquiryReferencePlaceholder() {
  return <ReferenceBox reference="SA-000000-0000" className="invisible" />
}
