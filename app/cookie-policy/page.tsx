import type { Metadata } from "next"
import { LegalPage } from "@/components/layout/legal-page"
import { pageMetadata } from "@/lib/seo"
import { siteConfig } from "@/lib/site-config"
import {
  analyticsEnabled,
  analyticsToolNames,
  clarityEnabled,
  consentEnabled,
  gaEnabled,
  metaEnabled,
} from "@/lib/tracking/analytics"

/*
 * Every statement here follows the tools actually configured (lib/tracking/analytics.ts),
 * so the policy changes by itself when the Meta Pixel ID is added or removed.
 */
const description = metaEnabled
  ? `What this website stores in your browser: ${analyticsToolNames || "analytics"} cookies and, only if you accept advertising, the Meta Pixel.`
  : analyticsEnabled
    ? `What this website stores in your browser, including the ${analyticsToolNames} cookies ${siteConfig.name} uses to measure visits.`
    : `What this website stores in your browser. ${siteConfig.name} sets no advertising or analytics cookies.`

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description,
  path: "/cookie-policy",
})

const acceptAnalytics = metaEnabled ? "“Accept all” or “Analytics only”" : "“Accept analytics”"

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      path="/cookie-policy"
      updated="December 2026"
      intro={
        metaEnabled
          ? `With your consent, this site uses ${analyticsToolNames ? `${analyticsToolNames} to understand how visitors find and use it and, only if you also accept advertising, ` : ""}the Meta Pixel to measure our Facebook and Instagram ads, as described below. Nothing is set until you choose.`
          : analyticsEnabled
            ? `This site sets no advertising cookies. With your consent, it uses ${analyticsToolNames} to understand how visitors find and use the site, as described below.`
            : "A short page, because there is not much to report: this site sets no advertising or analytics cookies."
      }
    >
      <section>
        <h2>What we store</h2>
        <p>For its own use, this site keeps two small records in your browser:</p>
        <ul>
          {consentEnabled && (
            <li>
              <strong>Your cookie choice</strong>, so you are not asked again on every page. It contains no identifier
              and is not shared with anyone.
            </li>
          )}
          <li>
            <strong>How you reached the site</strong>: the campaign tags in the link you followed (such as utm_source),
            any ad click identifier (fbclid or gclid) and the referring website. Without your consent it lasts only for
            your visit; if you accept cookies it is kept in your browser so a later enquiry can show which campaign
            first brought you. It is sent to us only inside an enquiry you choose to submit.
          </li>
        </ul>
      </section>

      <section>
        <h2>What we do not do</h2>
        <ul>
          {metaEnabled ? (
            <li>No advertising cookies unless you choose &quot;Accept all&quot;.</li>
          ) : (
            <>
              <li>No advertising or retargeting cookies.</li>
              <li>No cross-site tracking or profiling.</li>
            </>
          )}
          <li>No selling or sharing of browsing data.</li>
        </ul>
        {!consentEnabled && (
          <p>Because nothing here requires consent, this site does not interrupt you with a cookie banner.</p>
        )}
      </section>

      {analyticsEnabled && (
        <section>
          <h2>Analytics</h2>
          <p>
            Nothing below is loaded until you choose {acceptAnalytics}. The data is used only to improve this site
            {metaEnabled ? "." : " and is not used for advertising."}
          </p>
          {gaEnabled && (
            <p>
              <strong>Google Analytics</strong> counts visits and shows which pages and enquiry options are used. It
              sets first-party cookies (named _ga and _ga_*) that last up to two years. Reports are aggregated.
            </p>
          )}
          {clarityEnabled && (
            <p>
              <strong>Microsoft Clarity</strong> shows how pages are used, through heatmaps and recordings of clicks,
              scrolling and mouse movement, so we can find what is confusing. Text you type into forms is masked and
              not recorded. It sets first-party cookies (named _clck and _clsk, lasting up to a year), and Microsoft
              may set cookies on its own domains.
            </p>
          )}
        </section>
      )}

      {metaEnabled && (
        <section>
          <h2>Advertising</h2>
          <p>
            Nothing in this section is loaded until you choose &quot;Accept all&quot;. It measures our Facebook and
            Instagram ads; we do not use it to profile you on this site.
          </p>
          <p>
            <strong>Meta Pixel</strong> tells Meta which pages of this site were viewed and whether an enquiry was sent,
            so we can see which ads bring buyers and show our ads to people likely to need our products. It sets
            first-party cookies named _fbp and, after you click one of our ads, _fbc, lasting up to 90 days. Meta may
            also set cookies on its own domains under its own policies.
          </p>
          <p>
            <strong>Meta Conversions API</strong>: with the same consent, our server sends the same events to Meta, so
            measurement still works when a browser blocks the Pixel. For a submitted enquiry this includes your email
            address, phone number and name in hashed (SHA-256) form, never as plain text.
          </p>
        </section>
      )}

      {consentEnabled && (
        <section>
          <h2>Changing your choice</h2>
          <p>
            You can change your choice at any time with &quot;Cookie settings&quot; in the footer. Declining stops
            further measurement and removes these cookies.
          </p>
        </section>
      )}

      <section>
        <h2>Third-party content</h2>
        <p>
          The contact page embeds a Google Maps frame. If you load that page, Google may set its own cookies through
          that frame under its own policies. The rest of the site loads no third-party embeds. Web fonts are served
          from this site&apos;s own domain rather than from a font provider.
        </p>
      </section>

      <section>
        <h2>Clearing it</h2>
        <p>
          You can clear site data for this domain at any time through your browser settings. The site will continue to
          work exactly as before.
        </p>
      </section>
    </LegalPage>
  )
}
