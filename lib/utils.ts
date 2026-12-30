import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * Class merging that knows the design system's own type and shadow names
 * (app/globals.css). Without this, "text-title text-white" would be read as two
 * colours and the size dropped. Add new --text-* and --shadow-* tokens here too.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "title", "heading", "subheading", "item", "lead", "body", "caption"] },
      ],
      shadow: [{ shadow: ["rest", "raised", "overlay"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** "1 product", "15 products". */
export function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`
}

/** Anchor for a section heading, e.g. "What is TBAB?" becomes "what-is-tbab". */
export function headingId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}
