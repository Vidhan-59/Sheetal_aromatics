/**
 * Single source of truth for verified company information.
 *
 * Everything in this file is taken from information the business has already
 * published (previous site content, statutory registration numbers) or was
 * supplied directly by the company. Nothing here is estimated or inferred.
 * If a fact is not confirmed it is simply absent — pages are written so that
 * missing information degrades gracefully rather than being invented.
 */

export const siteConfig = {
  name: "Sheetal Aromatics",
  legalName: "Sheetal Aromatics",
  /** Constitution of the business. */
  legalForm: "Partnership Firm",
  /**
   * Preferred (canonical) origin. Vercel serves the site on www and redirects
   * the bare domain to it, so canonicals, the sitemap and structured data must
   * use www too — otherwise every canonical URL points at a redirect.
   * Override with NEXT_PUBLIC_SITE_URL if the primary domain changes in Vercel.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sheetalaromatics.com").replace(/\/$/, ""),
  domain: "sheetalaromatics.com",

  establishedYear: 2005,

  /**
   * Scale figures supplied by the company (October 2026). The portfolio figure
   * covers products sourced on request; the online catalogue lists fewer, so it
   * is always labelled that way next to the catalogue count.
   */
  productPortfolio: "500+",
  productPortfolioLabel: "Products sourced on request",
  /** Confirmed by the company (November 2026). Use this figure, never "worldwide". */
  exportCountries: "5+",
  /**
   * Trade terms quoted for export, in the words used across the site (FAQ, export
   * page, guides, quote form). One source so copy never disagrees again.
   */
  incoterms: "EXW, FOB, CFR or CIF",

  /** Last substantive content update — used as the sitemap lastmod. Update when pages change. */
  contentUpdated: "2026-12-01",

  tagline: "Supplier & Exporter of Aromatic & Specialty Chemicals",
  shortDescription:
    "Trader, supplier and exporter of aromatic chemicals, essential oils, Ayurvedic products, metals, pharma intermediates, phase transfer catalysts and specialty chemicals, with custom manufacturing, custom packaging and private labelling to buyer specification. Ahmedabad, India.",

  address: {
    line1: "A/7, Tirth Industrial Park 3A",
    line2: "Old Ahmedabad Bhavnagar Highway",
    line3: "Paldi Kankaj, Nr. Kamod Circle",
    line4: "Tal. Daskroi",
    city: "Ahmedabad",
    postalCode: "382425",
    state: "Gujarat",
    country: "India",
    countryCode: "IN",
  },

  contact: {
    /** Public company mailbox (Zoho Mail on the company domain, set up November 2026). */
    email: "info@sheetalaromatics.com",
    /** Primary number, also used for WhatsApp deep links. */
    phonePrimary: {
      display: "+91 98241 69906",
      e164: "+919824169906",
      digits: "919824169906",
      contactName: "Shailesh Shah",
    },
    phoneSecondary: {
      display: "+91 94260 05911",
      e164: "+919426005911",
      digits: "919426005911",
      contactName: "Vidhan Shah",
    },
  },

  businessHours: {
    summary: "Monday – Saturday, 9:00 AM – 6:00 PM IST (UTC+5:30)",
    closed: "Sunday: Closed",
    /** schema.org openingHours format */
    schema: ["Mo-Sa 09:00-18:00"],
  },

  /** Statutory registration numbers already published by the business. */
  registrations: [
    { label: "GST No.", value: "24ABEFS0254K1Z9" },
    { label: "IEC No.", value: "0805014608" },
  ],

  /** `slug` is the anchor on the About page (/about#<slug>) and the Person @id used for guide authors. */
  partners: [
    { slug: "shailesh-shah", name: "Shailesh Shah", role: "Partner", phone: "+91 98241 69906" },
    { slug: "vidhan-shah", name: "Vidhan Shah", role: "Partner", phone: "+91 94260 05911" },
  ],

  /** Official company profiles confirmed by the business. Feeds the footer, Organization sameAs and llms.txt. */
  social: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/sheetal-aromatic/" }] as {
    label: string
    href: string
  }[],
} as const

export const addressLines = [
  siteConfig.address.line1,
  siteConfig.address.line2,
  siteConfig.address.line3,
  `${siteConfig.address.line4}, ${siteConfig.address.city} ${siteConfig.address.postalCode}`,
  `${siteConfig.address.state}, ${siteConfig.address.country}`,
]

export const addressSingleLine = [
  siteConfig.address.line1,
  siteConfig.address.line2,
  siteConfig.address.line3,
  siteConfig.address.line4,
  `${siteConfig.address.city} ${siteConfig.address.postalCode}`,
  siteConfig.address.state,
  siteConfig.address.country,
].join(", ")

/** Street portion used for schema.org PostalAddress. */
export const streetAddress = [
  siteConfig.address.line1,
  siteConfig.address.line2,
  siteConfig.address.line3,
  siteConfig.address.line4,
].join(", ")

export const yearsOfExperience = new Date().getFullYear() - siteConfig.establishedYear

/** Importer Exporter Code, looked up by its label ("IEC No."). */
export const iecNumber = siteConfig.registrations.find((r) => /^(IEC|Importer)/i.test(r.label))?.value

/* -------------------------------------------------------------------------- */
/* Location                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Coordinates of the office pin, taken from the company's own Google Maps
 * link (https://maps.app.goo.gl/TjPKrPcCSKfzE6bz6), which resolves to
 * Tirth Industrial Park - 3, Paldi Kankaj, Ahmedabad 382425.
 *
 * Links are built from the coordinates rather than from a text search of the
 * address, so the pin cannot drift onto a different result.
 */
export const geo = { latitude: 22.9097292, longitude: 72.528589 }

const geoPair = `${geo.latitude},${geo.longitude}`

/** The short link the company shares directly; deep-links into the Maps app. */
export const mapsShortLink = "https://maps.app.goo.gl/TjPKrPcCSKfzE6bz6"

/** Opens the pin. */
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${geoPair}`

/** Opens turn-by-turn directions from wherever the visitor is. */
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${geoPair}&travelmode=driving`

/** Embedded map frame on the contact page. */
export const mapsEmbed = `https://www.google.com/maps?q=${geoPair}&z=16&hl=en&output=embed`

export const mapsQuery = encodeURIComponent(`${siteConfig.name}, ${addressSingleLine}`)

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.contact.phonePrimary.digits}?text=${encodeURIComponent(message)}`
}

/**
 * Clean mailto: link compliant with RFC 6068 (uses %20 for spaces instead of
 * '+' so email clients like Outlook, Apple Mail and Gmail web don't display
 * literal '+' signs in subject and body).
 */
export function mailtoLink(subject?: string, body?: string) {
  const parts: string[] = []
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`)
  if (body) parts.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${siteConfig.contact.email}${parts.length ? `?${parts.join("&")}` : ""}`
}

/** Direct compose link in Gmail web with prefilled recipient, subject and body. */
export function gmailLink(subject?: string, body?: string) {
  const params = new URLSearchParams()
  params.set("view", "cm")
  params.set("fs", "1")
  params.set("to", siteConfig.contact.email)
  if (subject) params.set("su", subject)
  if (body) params.set("body", body)
  return `https://mail.google.com/mail/?${params.toString()}`
}

/** Standard enquiry wording reused by product pages, WhatsApp and mailto links. */
export function productEnquiryMessage(productName: string) {
  return `Hello, I am interested in purchasing ${productName}. Please share availability, specification, MOQ, packaging and quotation.`
}

