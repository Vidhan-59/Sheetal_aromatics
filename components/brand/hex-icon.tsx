import type { ComponentType } from "react"

import { cn } from "@/lib/utils"

/** An icon on the logo's hexagon: the site's one style for icons that introduce a point. */
export function HexIcon({
  icon: Icon,
  className,
}: {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  className?: string
}) {
  return (
    <span aria-hidden="true" className={cn("hex-icon", className)}>
      <Icon strokeWidth={1.75} />
    </span>
  )
}
