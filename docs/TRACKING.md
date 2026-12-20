# Tracking: GA4, Microsoft Clarity, Meta Pixel and Conversions API

How the site measures visits and enquiries, how to switch on Meta ads tracking, and how to test it. Code: `lib/tracking/analytics.ts` (consent and events), `components/analytics/analytics.tsx` (banner and loaders), `lib/tracking/meta-capi.ts` + `app/api/meta-capi/route.ts` (server events), `lib/tracking/attribution.ts` (campaign source), `app/thank-you/page.tsx` (conversion page).

## Consent comes first

The cookie banner offers **Accept all**, **Analytics only** and **Decline** (Analytics only appears once the Meta Pixel is configured; before that the banner offers Accept analytics / Decline).

| Category | Tools | Loaded when |
|---|---|---|
| Analytics | Google Analytics 4 (`G-Y9H1FPN5JL`), Microsoft Clarity | Accept all, Analytics only |
| Advertising | Meta Pixel + Meta Conversions API | Accept all |

Nothing loads before a choice. Declining (or changing the choice later via **Cookie settings** in the footer) removes the `_ga*`, `_clck/_clsk`, `_fbp` and `_fbc` cookies. The cookie and privacy policies switch their wording automatically when the Pixel is configured.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Where it's used | Notes |
|---|---|---|
| `NEXT_PUBLIC_META_PIXEL_ID` | Browser + server | Pixel / dataset ID (digits). Turns on the Pixel and the advertising choice. **Redeploy after setting.** |
| `META_CAPI_ACCESS_TOKEN` | Server only | Events Manager → dataset → Settings → Conversions API → Generate access token. Never `NEXT_PUBLIC_`. |
| `META_CAPI_TEST_EVENT_CODE` | Server only | From Events Manager → Test events, only while testing; remove afterwards. |
| `META_GRAPH_API_VERSION` | Server only | Optional; defaults to `v27.0` (latest at Dec 2026). |
| `META_CAPI_DRY_RUN` | Server only | `1` logs payloads instead of sending (local testing). Never set in production. |
| `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` | `<head>` | The `content` value of Meta's `facebook-domain-verification` tag. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Browser | Optional override of the GA4 stream; `off` disables GA. |
| `NEXT_PUBLIC_CLARITY_PROJECT_ID` | Browser | Optional override; `off` disables Clarity. |

Without the Meta variables everything Meta-related is a no-op: no script, no banner option, no server calls.

## Events

| User action | GA4 event (params) | Meta event (params) | Conversions API |
|---|---|---|---|
| Any page / route change | page_view (GA4 default, enhanced measurement) | `PageView` | Same event, same `event_id`, via `/api/meta-capi` |
| Product page view | `view_item` (`items[0].item_id` = slug, `item_name`, `item_category`) | `ViewContent` (`content_ids` = [slug], `content_name`, `content_category`, `content_type: product`) | Same event, same `event_id` |
| WhatsApp / call / email click | `contact` (`method`: whatsapp, phone, email); the old `whatsapp_click`, `click_to_call`, `email_click` still fire so existing key events keep counting | `Contact` (`method`) | Same event, same `event_id` |
| Enquiry delivered | `generate_lead` (`form_kind`, `product`) | `Lead` (`content_name`, `form_kind`) | Sent **by `/api/enquiry` after the email is delivered**, with the browser's `event_id`; hashed `em`, `ph`, `fn`, `ln`, plus `fbp`, `fbc` (or one built from the landing `fbclid`), IP and user agent |
| Lands on `/thank-you` | page_view of `/thank-you` | `PageView` of `/thank-you` | — |

Deduplication: the browser Pixel and the server send the same `event_name` + `event_id`, so Meta counts one event. The Lead is sent server-side only when the visitor accepted advertising (`adsConsent` in the form payload).

### Campaign source on every enquiry

`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `fbclid`, `gclid`, the landing page and external referrer are captured on arrival (first and last touch). Each enquiry email to the team shows two rows, **Source (first visit)** and **Source (this visit)**, e.g. `meta / paid_social / preservatives · click id: fbclid · landed on /products/food-pharma-ingredients/sodium-benzoate`. Without consent this record lasts for the visit only.

**Tag every ad link**, for example:
`https://www.sheetalaromatics.com/products/food-pharma-ingredients/sodium-benzoate?utm_source=meta&utm_medium=paid_social&utm_campaign=preservatives_dec26&utm_content=drums_photo`

## Set-up in Meta (owner)

1. **Business portfolio → Events Manager → Connect data → Web → Meta Pixel / dataset.** Copy the dataset ID into `NEXT_PUBLIC_META_PIXEL_ID`.
2. **Generate a Conversions API access token** (dataset → Settings) into `META_CAPI_ACCESS_TOKEN`. Redeploy.
3. **Verify the domain**: Business Settings → Brand safety → Domains → add `sheetalaromatics.com` → meta-tag method → put the `content` value in `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` → redeploy → Verify.
4. **Event priority**: if Events Manager asks you to configure web events (Aggregated Event Measurement), put **Lead** first, then Contact, ViewContent, PageView.
5. **Custom conversion**: Events Manager → Custom conversions → Create → rule *URL contains* `/thank-you` → category **Lead**. (The `Lead` standard event is also sent directly; use one or the other as the campaign's optimisation event, normally the standard `Lead`.)

## Testing

**Meta Test events.** Set `META_CAPI_TEST_EVENT_CODE`, redeploy, open Events Manager → Test events, then on the site: accept **Accept all**, open a product page, click WhatsApp, send a test enquiry (use your own email). You should see PageView, ViewContent, Contact and Lead, each marked *Browser* and *Server* with "Deduplicated". Remove the test code and redeploy afterwards.

**GA4 DebugView.** Install Google's "Tag Assistant" (or the GA Debugger extension), accept analytics, and watch Admin → DebugView for `page_view`, `view_item`, `contact` and `generate_lead`. In Admin → Events, mark `generate_lead` (and optionally `contact`) as key events.

**Locally without touching Meta.** Build with a fake ID and log server events instead of sending them:

```bash
NEXT_PUBLIC_META_PIXEL_ID=1234567890 npm run build
META_CAPI_DRY_RUN=1 META_CAPI_ACCESS_TOKEN=dummy npx next start
```

Server logs then print each Conversions API payload (`"meta_capi_dry_run": true`, hashed user data, the `event_id`). Note `.env.local` holds a live Resend key: start the server with `RESEND_API_KEY=` (empty) and a local SMTP sink if you submit test enquiries, so no real email goes out.

## What is deliberately not tracked or advertised

- Hazardous and regulated products stay out of Meta ads (owner decision, 13 Dec 2026): Nickel Spent Catalyst, Sodium Metal, Selenium and Iodine. First campaign: Sodium Benzoate, Potassium Sorbate, Calcium Propionate (Sorbitol 70% as alternate), see `docs/reports/AUDIT.md`.
- No advertising cookies or Meta calls without "Accept all"; no plain-text personal data is ever sent to Meta.
- The Content-Security-Policy (report-only) allows `connect.facebook.net` and `www.facebook.com` for the Pixel.
