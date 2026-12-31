import type React from "react"
import { Suspense } from "react"
import type { Metadata, Viewport } from "next"
import { Archivo, Inter, Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { SiteHeader } from "@/components/layout/header/site-header"
import { MobileQuoteBar } from "@/components/layout/header/mobile-quote-bar"
import { navEntries } from "@/lib/navigation"
import { SiteFooter } from "@/components/layout/site-footer"
import { JsonLd } from "@/components/seo/json-ld"
import { VisitorTracker } from "@/components/analytics/visitor-tracker"
import { Analytics } from "@/components/analytics/analytics"
import { consentBootstrapScript } from "@/lib/tracking/analytics"
import { BackToTop, SmoothScroll } from "@/components/layout/smooth-scroll"
import { BASE_URL, organizationSchema, websiteSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site-config"

// The fallback faces are defined in globals.css, sized to match these fonts so text does not jump when they load.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: false,
  fallback: ["Inter Fallback Arial", "Inter Fallback Roboto", "system-ui", "sans-serif"],
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  adjustFontFallback: false,
  fallback: ["Jakarta Fallback Arial", "Jakarta Fallback Roboto", "system-ui", "sans-serif"],
})

/** Wordmark only — the nearest webfont match to the original logo lettering. */
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  weight: ["900"],
  style: ["italic"],
  variable: "--font-archivo",
  // Logo wordmark only: not worth a preload competing with the hero image and body fonts.
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Sheetal Aromatics | Aromatic Chemicals Supplier & Exporter, Ahmedabad",
    template: "%s | Sheetal Aromatics",
  },
  description: siteConfig.shortDescription,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: BASE_URL }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Chemicals",
  // Next writes "=no" for every key present, so list only what to disable.
  formatDetection: { address: false },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  // Search-console ownership tokens, set in the hosting environment (never hard-coded).
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    other: {
      ...(process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : {}),
      // Meta Business Settings → Brand safety → Domains → meta-tag method: paste only the content value.
      ...(process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION
        ? { "facebook-domain-verification": process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION }
        : {}),
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png" }],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A241A",
  colorScheme: "light",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Before first paint: marks the page as able to run scripts and animations, and hides
            the server-rendered cookie banner when a choice is already stored. If the page's own
            JavaScript has not started after 4 seconds (<SmoothScroll> sets the flag), animations
            are switched off so no content waits, hidden, for a script that may never arrive. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `var d=document.documentElement;d.classList.add('js','motion');setTimeout(function(){window.__started||d.classList.remove('motion')},4000);${consentBootstrapScript}`,
          }}
        />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {/* First in the page, so it is the first thing a keyboard reaches. */}
        <a
          href="#main"
          className="btn btn-primary btn-md sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:h-11 focus:px-5"
        >
          Skip to content
        </a>
        <Suspense fallback={null}>
          <VisitorTracker />
        </Suspense>
        <Analytics />
        <SmoothScroll />
        <SiteHeader entries={navEntries} />
        {/* On paper only: header and footer are left out there (globals.css), so say who to contact. */}
        <p className="hidden border-b border-border px-4 pb-3 text-sm sm:px-6 lg:px-8 print:block">
          {`${siteConfig.name} · ${siteConfig.contact.phonePrimary.display} · ${siteConfig.contact.email} · ${siteConfig.domain}`}
        </p>
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileQuoteBar />
        <BackToTop />
      </body>
    </html>
  )
}
