"use client"

import { useEffect, useId, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, CheckCircle2, ChevronDown, TriangleAlert } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { isUsablePhone, looksLikeEmail, PHONE_MESSAGE } from "@/lib/enquiry-rules"
import { productEnquiryMessage, siteConfig, whatsappLink } from "@/lib/site-config"
import { adsConsentGranted, newEventId, trackLead } from "@/lib/tracking/analytics"
import { readAttribution } from "@/lib/tracking/attribution"

type Kind = "quote" | "general" | "private-label"

export interface QuoteFormProps {
  /** Pre-fills the product field, e.g. from a product page. */
  defaultProduct?: string
  defaultMessage?: string
  kind?: Kind
  className?: string
  /** Pre-fill the product from ?product= after load, so the page itself can stay static. */
  prefillFromUrl?: boolean
  /**
   * Short form for product and ad landing pages: specification, Incoterm and
   * destination move into an optional "more details" section.
   */
  compact?: boolean
}

interface QuoteFormClientProps extends QuoteFormProps {
  /** Suggestions for the product field; supplied by the server wrapper in quote-form.tsx. */
  productOptions: { name: string; group: string }[]
}

/** Main trading destinations, alphabetical. Anything else goes through "Other" plus a text field. */
const COUNTRIES = [
  "Argentina", "Australia", "Austria", "Bahrain", "Bangladesh", "Belgium", "Brazil", "Bulgaria", "Canada",
  "Chile", "China", "Colombia", "Czech Republic", "Denmark", "Egypt", "Ethiopia", "France", "Germany", "Ghana",
  "Greece", "Hong Kong", "Hungary", "India", "Indonesia", "Ireland", "Israel", "Italy", "Japan", "Jordan",
  "Kenya", "Kuwait", "Malaysia", "Mexico", "Morocco", "Nepal", "Netherlands", "New Zealand", "Nigeria",
  "Norway", "Oman", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Saudi Arabia",
  "Singapore", "South Africa", "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland", "Taiwan",
  "Tanzania", "Thailand", "Turkey", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom",
  "United States", "Vietnam",
]
const OTHER_COUNTRY = "Other"
/** Must match the values accepted by the enquiry route. */
const INCOTERMS = ["EXW Ahmedabad", "FOB Indian port", "CFR", "CIF", "Not sure"]
const QUANTITY_UNITS = ["kg", "MT", "L", "drums"]

const initial = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  /** Free-text country, used when "Other" is selected. */
  countryOther: "",
  product: "",
  quantity: "",
  quantityUnit: "kg",
  incoterm: "",
  destination: "",
  specification: "",
  packaging: "",
  branding: "",
  message: "",
  website: "",
}

type Field = keyof typeof initial

/** Fields that can be rejected, in the order they appear on screen. */
const FIELD_ORDER: Field[] = [
  "name", "company", "email", "phone", "country", "product", "quantity", "packaging", "specification", "incoterm",
  "destination", "branding", "message",
]

export function QuoteFormClient({
  defaultProduct = "",
  defaultMessage = "",
  kind = "quote",
  className,
  productOptions,
  prefillFromUrl = false,
  compact = false,
}: QuoteFormClientProps) {
  const uid = useId()
  const router = useRouter()
  const privateLabel = kind === "private-label"
  const quote = kind === "quote"
  const mountedAt = useRef(Date.now())
  /** What the form was pre-filled with, so a reset restores it and an untouched message can be spotted. */
  const prefill = useRef({ product: defaultProduct, message: defaultMessage })
  const [values, setValues] = useState({ ...initial, product: defaultProduct, message: defaultMessage })
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [feedback, setFeedback] = useState("")
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [reference, setReference] = useState("")
  /** False until this script runs. An earlier press of the send button would only reload the page. */
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // On a slow connection a buyer can fill in the form before this script arrives. The text is in the
    // fields, but React does not know it and would erase it on the next change, so take it over.
    const start = { ...initial, ...prefill.current }
    const typed: Partial<typeof initial> = {}
    for (const field of [...FIELD_ORDER, "quantityUnit"] as Field[]) {
      const control = document.getElementById(`${uid}-${field}`)
      if (
        (control instanceof HTMLInputElement ||
          control instanceof HTMLTextAreaElement ||
          control instanceof HTMLSelectElement) &&
        control.value &&
        control.value !== start[field]
      ) {
        typed[field] = control.value
      }
    }
    // They have been here since the page opened: counting from now, a quick send would look like a bot.
    if (Object.keys(typed).length > 0) mountedAt.current = Math.round(performance.timeOrigin)

    const product = prefillFromUrl
      ? new URLSearchParams(window.location.search).get("product")?.slice(0, 200)
      : undefined
    if (product) prefill.current = { product, message: productEnquiryMessage(product) }
    setValues((prev) => ({ ...prev, ...prefill.current, ...typed }))
    setReady(true)
  }, [prefillFromUrl, uid])

  function update(field: Field, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    // The server reports the "Other" country text under `country`.
    const key = field === "countryOther" ? "country" : field
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
    }
  }

  function showFieldErrors(errors: Record<string, string>, summary: string) {
    setStatus("error")
    setFieldErrors(errors)
    setFeedback(Object.keys(errors).length > 1 ? "Please correct the highlighted fields." : summary)
    // Move to the first problem in the order the fields appear on screen.
    const first = FIELD_ORDER.find((key) => errors[key]) ?? Object.keys(errors)[0]
    if (first) document.getElementById(`${uid}-${first}`)?.focus()
  }

  /** The same rules as the API, so problems show next to the field without a round trip. */
  function findErrors(): Record<string, string> {
    const errors: Record<string, string> = {}
    if (values.name.trim().length < 2) errors.name = "Please enter your name"
    if (!looksLikeEmail(values.email)) errors.email = "Please enter a valid business email"
    if (!isUsablePhone(values.phone)) errors.phone = PHONE_MESSAGE
    if (quote && !values.country) errors.country = "Please select your country"
    if (quote && values.country === OTHER_COUNTRY && !values.countryOther.trim()) errors.country = "Please enter your country"
    if (privateLabel && values.branding.trim().length < 10) {
      errors.branding = "Please describe your branding requirements in a sentence or two"
    }
    if (!privateLabel && values.message.trim().length < 10) {
      errors.message = "Please describe your requirement in a sentence or two"
    }
    // A quote with the pre-filled message left as is and no quantity gives the team nothing to price.
    const untouched = prefill.current.message.trim() !== "" && values.message.trim() === prefill.current.message.trim()
    if (quote && untouched && !values.quantity.trim()) {
      errors.quantity = "Please add the quantity you need, or describe your requirement in the message"
    }
    return errors
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return

    const errors = findErrors()
    const [message] = Object.values(errors)
    if (message) {
      showFieldErrors(errors, message)
      return
    }

    setStatus("sending")
    setFeedback("")
    setFieldErrors({})

    const { countryOther, ...rest } = values
    const country = values.country === OTHER_COUNTRY ? countryOther.trim() || OTHER_COUNTRY : values.country
    // One ID for the browser Pixel Lead and the server Conversions API Lead (sent only with ad consent).
    const adsConsent = adsConsentGranted()
    const metaEventId = adsConsent ? newEventId("lead") : undefined

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...rest,
          country,
          quantityUnit: values.quantity.trim() ? values.quantityUnit : "",
          kind,
          page: window.location.pathname,
          elapsed: Date.now() - mountedAt.current,
          attribution: readAttribution(),
          adsConsent,
          metaEventId,
        }),
      })
      const result = await response.json()

      if (response.ok && result.ok) {
        setStatus("sent")
        setFeedback(result.message)
        setReference(result.reference ?? "")
        // GA4 generate_lead + Meta Lead (browser; the server sends the matching Conversions API event).
        trackLead({ kind, product: values.product, eventId: metaEventId })
        setValues({ ...initial, ...prefill.current })
        // The confirmation page is the conversion URL for Meta custom conversions and GA4.
        const params = new URLSearchParams({ kind })
        if (result.reference) params.set("ref", result.reference)
        router.push(`/thank-you?${params.toString()}`)
      } else if (result.fieldErrors && Object.keys(result.fieldErrors).length > 0) {
        showFieldErrors(result.fieldErrors, result.error ?? "Please check the form and try again.")
      } else {
        setStatus("error")
        setFeedback(result.error ?? "Something went wrong. Please try again.")
      }
    } catch {
      setStatus("error")
      setFeedback(`We could not reach the server. Please email ${siteConfig.contact.email} directly.`)
    }
  }

  if (status === "sent") {
    return (
      <div className={cn("surface p-8 text-center sm:p-10", className)} role="status">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-10 text-forest-500" />
        <h3 className="mt-4 text-subheading font-semibold">Enquiry received</h3>
        <p className="mx-auto mt-2 max-w-sm text-body text-muted-foreground">{feedback}</p>
        {reference && (
          <p className="mx-auto mt-5 inline-block rounded-md border border-border bg-muted px-4 py-2 text-sm">
            Your reference: <span className="ident font-semibold">{reference}</span>
          </p>
        )}
        <div className="mt-6">
          <Button variant="outline" onClick={() => setStatus("idle")}>
            Send another enquiry
          </Button>
        </div>
      </div>
    )
  }

  /** Value, change handler and error state for one control. */
  const bind = (key: Field) => ({
    id: `${uid}-${key}`,
    className: "field",
    value: values[key],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      update(key, event.target.value),
    ...(fieldErrors[key] ? { "aria-invalid": true as const, "aria-describedby": `${uid}-${key}-error` } : {}),
  })
  /** Label, id and error message for the wrapper around that control. */
  const wrap = (key: Field, label: string) => ({ id: `${uid}-${key}`, label, error: fieldErrors[key] })
  const hasFieldErrors = Object.keys(fieldErrors).length > 0
  const sending = status === "sending"

  const specification = (
    <FormField {...wrap("specification", "Required specification")}>
      <input {...bind("specification")} placeholder="Grade, assay, packing" />
    </FormField>
  )
  const shipping = (
    <>
      <FormField {...wrap("incoterm", "Incoterm")}>
        <select {...bind("incoterm")}>
          <option value="">Select (optional)</option>
          {INCOTERMS.map((term) => (
            <option key={term} value={term}>
              {term}
            </option>
          ))}
        </select>
      </FormField>
      <FormField {...wrap("destination", "Destination port or city")}>
        <input {...bind("destination")} maxLength={160} placeholder="e.g. Jebel Ali, Rotterdam, Houston" />
      </FormField>
    </>
  )

  return (
    <form
      onSubmit={onSubmit}
      aria-label={privateLabel ? "Private label enquiry" : quote ? "Request a quote" : "General enquiry"}
      data-enquiry-form=""
      className={cn("surface p-5 sm:p-8", className)}
      // The browser's own bubbles show one problem at a time and vanish; the form lists them next to the fields.
      noValidate
    >
      {/* Honeypot: hidden from users and assistive tech, attractive to bots. `inert` also keeps
          AI browsing agents (which read the accessibility tree) from filling it in. No visible
          label, so no stray text ends up in the page content. */}
      <div aria-hidden="true" inert className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-label="Website"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <p className="mb-5 text-caption text-muted-foreground">
        Fields marked <span className="text-destructive">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField {...wrap("name", "Name")} required>
          <input {...bind("name")} required autoComplete="name" />
        </FormField>
        <FormField {...wrap("company", "Company name")}>
          <input {...bind("company")} autoComplete="organization" />
        </FormField>
        <FormField {...wrap("email", "Business email")} required>
          <input {...bind("email")} type="email" required autoComplete="email" inputMode="email" />
        </FormField>
        <FormField {...wrap("phone", "Phone / WhatsApp")}>
          <input {...bind("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="Include country code" />
        </FormField>

        <FormField {...wrap("country", "Country")} required={quote}>
          <select {...bind("country")} required={quote} autoComplete="country-name">
            <option value="">Select your country</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
            <option value={OTHER_COUNTRY}>Other</option>
          </select>
          {values.country === OTHER_COUNTRY && (
            <input
              {...bind("countryOther")}
              aria-label="Country name"
              className="field mt-2"
              required={quote}
              maxLength={80}
              placeholder="Your country"
            />
          )}
        </FormField>
        <FormField {...wrap("product", privateLabel ? "Product requirement" : "Product")}>
          <input {...bind("product")} list={`${uid}-products`} placeholder="Start typing, or describe what you need" />
          {/* datalist takes flat options — optgroup is not supported inside it. The category goes in
              `label` rather than as text, so the page text doesn't repeat category names 87 times. */}
          <datalist id={`${uid}-products`}>
            {productOptions.map((option) => (
              <option key={option.name} value={option.name} label={option.group} />
            ))}
          </datalist>
        </FormField>

        <FormField {...wrap("quantity", privateLabel ? "Estimated quantity" : "Quantity required")}>
          <div className="flex gap-2">
            <input {...bind("quantity")} className="field min-w-0 flex-1" placeholder="e.g. 500" />
            <select {...bind("quantityUnit")} aria-label="Quantity unit" className="field w-24 shrink-0">
              {QUANTITY_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
        </FormField>
        {privateLabel ? (
          <FormField {...wrap("packaging", "Packaging preference")}>
            <input {...bind("packaging")} placeholder="e.g. 1 kg jars, 25 kg bags, 200 L drums" />
          </FormField>
        ) : (
          !compact && specification
        )}

        {quote && !compact && shipping}

        {privateLabel && (
          <FormField {...wrap("branding", "Branding requirements")} required className="sm:col-span-2">
            <textarea
              {...bind("branding")}
              rows={3}
              required
              placeholder="Your brand name, label content, languages and any regulatory text your market needs."
            />
          </FormField>
        )}

        <FormField
          {...wrap("message", privateLabel ? "Additional details" : "Message")}
          required={!privateLabel}
          className="sm:col-span-2"
        >
          <textarea
            {...bind("message")}
            rows={privateLabel ? 3 : 5}
            required={!privateLabel}
            placeholder={
              privateLabel
                ? "Target market, timelines, samples you need, or anything else we should know."
                : "Tell us about your requirement, intended application and destination."
            }
          />
        </FormField>

        {compact && !privateLabel && (
          <details
            className="accordion group rounded-md border border-border bg-muted/60 sm:col-span-2"
            open={Boolean(
              values.specification || values.incoterm || values.destination ||
                fieldErrors.specification || fieldErrors.incoterm || fieldErrors.destination,
            )}
          >
            <summary className="px-4 !py-3 text-sm !items-center">
              Add grade, Incoterm and destination (optional)
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
              />
            </summary>
            <div className="grid gap-5 border-t border-border p-4 sm:grid-cols-2">
              <div className="sm:col-span-2">{specification}</div>
              {quote && shipping}
            </div>
          </details>
        )}
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-md border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <p>
            {feedback}
            {/* Delivery failures (not field errors): offer WhatsApp as the direct fallback. */}
            {!hasFieldErrors && (
              <>
                {" "}
                <a
                  href={whatsappLink("Hello, I tried to send an enquiry from your website.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline underline-offset-2"
                >
                  Message us on WhatsApp
                </a>
              </>
            )}
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <Button type={ready ? "submit" : "button"} size="lg" loading={sending} className="sm:min-w-48">
          {sending ? (
            "Sending…"
          ) : (
            <>
              {quote ? "Request a Quote" : privateLabel ? "Send Private-Label Enquiry" : "Send Enquiry"}
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="text-caption text-muted-foreground">
          Your details are used only to answer this enquiry. See our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-foreground">
            privacy policy
          </Link>
          .
        </p>
      </div>
      <noscript>
        <p className="mt-4 text-sm text-destructive">
          This form needs JavaScript. Please write to{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="underline underline-offset-2">
            {siteConfig.contact.email}
          </a>{" "}
          instead.
        </p>
      </noscript>
    </form>
  )
}

/** Label, control and error message, spaced and linked the same way for every field. */
function FormField({
  id,
  label,
  required = false,
  error,
  className,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {required && (
          <span aria-hidden="true" className="text-destructive">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-caption text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
