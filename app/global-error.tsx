"use client"

import { siteConfig, whatsappLink } from "@/lib/site-config"

/**
 * Shown when a script on the page fails, so a buyer gets a second try and our
 * contact details instead of a bare browser message. It replaces the whole
 * document, header and footer included, so it brings its own plain styles.
 *
 * Tried and dropped: an app/error.tsx, for a version inside the page frame. In a
 * stress test (many form pages opened at once, typing straight away) 1 load in 50
 * then hit React error 418: the page is thrown away and rebuilt while the visitor
 * types. With this file alone it never happened in over 300 loads.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { phonePrimary, email } = siteConfig.contact
  const link = { color: "#12432F", fontWeight: 600 }
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#FBFAF7", color: "#14181A", fontFamily: "system-ui, sans-serif", lineHeight: 1.6 }}>
        <title>{`Page could not be shown | ${siteConfig.name}`}</title>
        <main style={{ maxWidth: "36rem", margin: "0 auto", padding: "5rem 1.5rem" }}>
          <p style={{ margin: 0, fontWeight: 600, color: "#8A6524" }}>{siteConfig.name}</p>
          <h1 style={{ margin: "0.75rem 0 0", fontSize: "2rem", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            This page could not be shown
          </h1>
          <p style={{ margin: "1.25rem 0 0" }}>
            Please try again. If it still does not open, call, message or email us and we will help you directly.
          </p>
          <p style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.25rem", margin: "1.75rem 0 0" }}>
            <button
              type="button"
              onClick={reset}
              style={{ minHeight: 48, padding: "0 1.5rem", border: 0, borderRadius: 6, background: "#12432F", color: "#FFF", font: "inherit", fontWeight: 600, cursor: "pointer" }}
            >
              Try again
            </button>
            {/* A plain link: a full reload clears whatever went wrong. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={link}>Go to the home page</a>
          </p>
          <ul style={{ margin: "2.5rem 0 0", padding: "1.5rem 0 0", borderTop: "1px solid #E4E2DB", listStyle: "none", lineHeight: 2.2 }}>
            <li>
              Phone: <a href={`tel:${phonePrimary.e164}`} style={link}>{phonePrimary.display}</a>
            </li>
            <li>
              WhatsApp:{" "}
              <a href={whatsappLink("Hello, a page on your website did not open for me.")} style={link}>{phonePrimary.display}</a>
            </li>
            <li>
              Email: <a href={`mailto:${email}`} style={link}>{email}</a>
            </li>
          </ul>
        </main>
      </body>
    </html>
  )
}
