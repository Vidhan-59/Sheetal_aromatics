import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { LoaderCircle } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * The one button of the site. Look and states (hover, focus, pressed, disabled,
 * loading) live in app/globals.css under "Buttons"; this maps names to them.
 *
 * On light surfaces: `primary` for the main action, `outline` for the second,
 * `ghost` for toolbars. On dark green: `brass` for the main action,
 * `outline-inverted` for the second.
 */
const buttonVariants = cva("btn", {
  variants: {
    variant: {
      primary: "btn-primary",
      secondary: "btn-secondary",
      outline: "btn-outline",
      ghost: "btn-ghost",
      destructive: "btn-destructive",
      brass: "btn-brass",
      inverted: "btn-inverted",
      "outline-inverted": "btn-outline-inverted",
    },
    size: {
      sm: "btn-sm",
      md: "btn-md",
      lg: "btn-lg",
      icon: "btn-icon",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
})

export interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  /** Renders the child element (usually a link) with the button's look. */
  asChild?: boolean
  /** Shows a spinner and marks the button busy. It stays focusable; guard the action in its handler. */
  loading?: boolean
}

function Button({ className, variant, size, asChild = false, loading = false, children, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className)
  if (asChild) {
    return (
      <Slot className={classes} {...props}>
        {children}
      </Slot>
    )
  }
  return (
    <button
      // A form's own button passes type="submit"; no other button may send a form by accident.
      type="button"
      className={classes}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      {...props}
    >
      {loading && <LoaderCircle aria-hidden="true" className="animate-spin" />}
      {children}
    </button>
  )
}

export { Button, buttonVariants }
