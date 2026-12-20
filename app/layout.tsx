import type React from "react"
import { Suspense } from "react"
import type { Metadata, Viewport } from "next"
import { Archivo, Inter, Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/layout/theme-provider"
import { SiteHeader, MobileQuoteBar } from "@/components/layout/site-header"
import { navLinks, navMenus } from "@/lib/navigation"
import { SiteFooter } from "@/components/layout/site-footer"
import { JsonLd } from "@/components/seo/json-ld"
import { VisitorTracker } from "@/components/analytics/visitor-tracker"
import { Analytics } from "@/components/analytics/analytics"
import { consentBootstrapScript } from "@/lib/tracking/analytics"
import { BackToTop, SmoothScroll } from "@/components/layout/smooth-scroll"
import { BASE_URL, organizationSchema, websiteSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site-config"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#12432F" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F0D" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks the document as JS-capable so scroll-reveal can hide content
            safely (without JS the class never lands and everything stays visible),
            and hides the server-rendered cookie banner before first paint when a
            choice is already stored. */}
        <script
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js');${consentBootstrapScript}` }}
        />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Suspense fallback={null}>
          <VisitorTracker />
        </Suspense>
        <Analytics />
        <SmoothScroll />
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false} disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only z-[100] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader menus={navMenus} links={navLinks} />
          <main id="main" className="pb-16 lg:pb-0">
            {children}
          </main>
          <SiteFooter />
          <MobileQuoteBar />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
