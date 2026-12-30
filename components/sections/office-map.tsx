import { Navigation } from "lucide-react"

import { directionsLink, mapsEmbed, siteConfig } from "@/lib/site-config"

/** Google map of the office with a directions link. Loads only when scrolled near. */
export function OfficeMap({ note }: { note?: string }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="text-heading font-semibold">Find us</h2>
        <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="link-underline min-h-8">
          <Navigation aria-hidden="true" className="size-4" />
          Get directions
        </a>
      </div>
      <div className="surface mt-6 overflow-hidden bg-muted">
        <iframe
          title={`Map showing the location of ${siteConfig.name} in Ahmedabad, Gujarat`}
          src={mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full border-0 sm:h-96"
        />
      </div>
      {note && <p className="mt-3 text-caption text-muted-foreground">{note}</p>}
    </>
  )
}
