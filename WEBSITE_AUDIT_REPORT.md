# Website audit report

www.sheetalaromatics.com: redesign, repair and full test, 30–31 December 2026

**Status: finished and tested on a local copy. Not published.** The live site
stays as it is until the owner approves.

Two versions are compared:

- **Old:** the version that is live today, saved under the tag `checkpoint/pre-redesign-2026-12-30`
- **New:** the branch `redesign/ui-ux-2026-12`

Sections: [A Summary](#a-executive-summary) ·
[B Before and after](#b-before-and-after) ·
[C Bugs](#c-bug-report) ·
[D Files changed](#d-files-changed) ·
[E New components](#e-new-components) ·
[F Speed](#f-performance-report) ·
[G Testing](#g-testing-report) ·
[H Pending](#h-pending-issues) ·
[I Recommendations](#i-recommendations) ·
[Checklist](#final-checklist)

What changed, step by step, is in [CHANGELOG.md](CHANGELOG.md). How to use the
new design is in [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md).

## A. Executive summary

The whole site now uses one design: the same type, spacing, buttons, cards and
motion on every page. The logo, the brand colours, every page address, all
product data and all company facts are unchanged.

- **33 bugs were confirmed and fixed.** Three were serious: the enquiry forms could lose what a buyer had typed, pressing Send too early emptied the form, and the Resources menu ran off the screen.
- **A new header** works with mouse, touch and keyboard, and has product search on every page and screen size.
- **Phones answer at once.** On a processor slowed to phone speed, a tap on the menu is answered in 40 ms instead of 304 ms.
- **Desktop pages are 32 to 44 % smaller** to download.
- **Speed scores:** desktop 100 and phone 98 to 100, the same as before. On weaker phones 88 to 94, before 80 to 93.
- **Accessibility:** the automatic scan finds nothing on 44 scans. Before, three rules were broken.
- **All 160 function checks pass** in Chrome, Edge and Firefox. In Safari's engine 149 pass, and the other 11 are explained in section G.

Still open: a try on real phones, and one enquiry through the live form after
publishing. See [Pending](#h-pending-issues).

## B. Before and after

| | Before | After |
| --- | --- | --- |
| Header menus | A click closed them, the longest ran off the screen, some pages marked the wrong item | Open by hover, click, touch or keyboard, always fit the screen, mark one item |
| Product search | Only from 1280 px wide, silent when nothing matched | On every page and screen size, with a message and an enquiry button |
| Phone menu | Covered the whole screen, 16 px close button | Leaves a strip to tap beside it, 44 px buttons, call and WhatsApp |
| Home page on a phone | 13,784 px long, large photos missing in Chrome and Edge | 11,174 px long, every photo shown, product panel at the top |
| Enquiry forms | Could lose early typing, one browser bubble for all errors | Keep what is typed, a message under each field |
| End of each page on a phone | Quote bar over the last footer links | Footer fully readable |
| Buttons, type, spacing, cards | Set page by page | One set, explained in the design guide |
| Labels on the Export and Private Label photo | Contrast 2.8 to 3.4:1 | 9:1 |
| Accessibility scan | 3 rules broken | 0 |
| Keyboard use | "Skip to content" left the keyboard at the top; items could hide behind the quote bar | The keyboard moves with the page, and its place can always be seen |
| Motion | Never stopped | Comes to rest within five seconds; the video has a pause button |
| When a page's script fails | "Application error" on a white page | An own page with "Try again" and contact details |
| Pages that move while loading | 10 to 15 of 242 loads, up to 0.156 | 0 to 3 of 242, up to 0.041 |
| Tap on the phone menu, slow phone | Answered after 304 ms | After 40 ms |
| Size of the catalogue page's HTML | 724 KB | 552 KB |

## C. Bug report

Every bug below was reproduced on a copy of the live version, or read directly in
its code. All 33 are fixed on the redesign branch. Nothing met the "Critical"
level (crash, data loss, security hole).

File and line numbers under **Cause** refer to the old version, tag
`checkpoint/pre-redesign-2026-12-30`.

| Bug ID | Page | Issue | Severity | Status |
| --- | --- | --- | --- | --- |
| BUG-001 | All enquiry forms | Text typed while the page is still loading is lost | High | Fixed |
| BUG-002 | All enquiry forms | Pressing Send too early reloads the page and empties the form | High | Fixed |
| BUG-003 | Header, every page | Resources menu is taller than the screen; its last links cannot be reached | High | Fixed |
| BUG-004 | Home, About | Four large photos never appear in Chrome and Edge | Medium | Fixed |
| BUG-005 | Every page, phones and tablets | The fixed quote bar covers the end of the footer | Medium | Fixed |
| BUG-006 | Header, every page | Clicking a menu that opened on hover closes it | Medium | Fixed |
| BUG-007 | Contact, Private Label, Request a Quote | Wrong menu item, or two items, marked as current | Medium | Fixed |
| BUG-008 | Header, every page | Escape closes a menu but loses the keyboard position | Medium | Fixed |
| BUG-009 | Header, every page | A menu stays open after the keyboard has moved past it | Medium | Fixed |
| BUG-010 | Phone menu | The close button is only 16 px | Medium | Fixed |
| BUG-011 | Phone menu | The menu fills the screen, so there is nothing beside it to tap | Medium | Fixed |
| BUG-012 | Header search | Choosing a suggestion reloads the whole page | Medium | Fixed |
| BUG-013 | Header search | No message when nothing matches | Medium | Fixed |
| BUG-014 | Header, 1024–1279 px | No product search at all | Medium | Fixed |
| BUG-015 | Product pages, phones | The Email choices are cut off at the screen edge | Medium | Fixed |
| BUG-016 | Catalogue and category pages | Filter boxes use 14 px text, which makes iPhones zoom in | Medium | Fixed |
| BUG-017 | Buyer guides, phones | Wide tables cannot be scrolled with the keyboard | Medium | Fixed |
| BUG-018 | Export, Private Label | Small labels on the top photo are too faint to read easily | Medium | Fixed |
| BUG-019 | Catalogue and category pages | Search text typed while the page is loading is ignored or erased | Medium | Fixed |
| BUG-020 | Several pages | Text and menu jump while the fonts load | Medium | Fixed |
| BUG-021 | All enquiry forms | An empty form shows only the browser's own small bubble | Medium | Fixed |
| BUG-022 | All enquiry forms | The phone field accepts any text | Low | Fixed |
| BUG-023 | Image credits | 12 links are too small to tap | Low | Fixed |
| BUG-024 | Phone menu | Tapping the link of the current page leaves the menu open | Low | Fixed |
| BUG-025 | Header search | CAS numbers are cut off in the suggestion list | Low | Fixed |
| BUG-026 | Every page, phones and tablets | Empty 64 px strip above the footer | Low | Fixed |
| BUG-027 | Every page | Skip link and quote bar sit outside the page's named areas | Low | Fixed |
| BUG-028 | Header search, catalogue, enquiry forms | Hints inside the fields are cut off | Low | Fixed |
| BUG-029 | Every page, computers | "Skip to content" and other jump links move the page but not the keyboard | Medium | Fixed |
| BUG-030 | Every page, phones and tablets | The item with the keyboard can hide behind the quote bar | Medium | Fixed |
| BUG-031 | Home and pages with large photos | Motion never stops and cannot be paused | Medium | Fixed |
| BUG-032 | Every page | When a page's script fails, only a technical message is left | Low | Fixed |
| BUG-033 | All enquiry forms | No focus mark on fields in Windows contrast themes | Low | Fixed |

"Four browsers" below means Chrome, Edge, Firefox and WebKit (the engine of
Safari). See [Testing](#g-testing-report) for versions and limits.

### BUG-001: Text typed while the page is still loading is lost

- **Page / component:** Contact, Private Label, Request a Quote and all product pages; enquiry form
- **Severity:** High
- **Steps to reproduce:** Open `/request-a-quote` on a slow connection. Type a name as soon as the form shows, before the page has finished loading. Wait.
- **Expected:** The text stays.
- **Actual:** The text is gone or ignored once the page has loaded. Happened on 5 of 5 form pages tried.
- **Cause:** The form's script started with empty values and never looked at what was already in the fields (`components/forms/quote-form-client.tsx:90`).
- **Affected files:** `components/forms/quote-form-client.tsx`
- **Recommended and implemented fix:** When the script starts, it first takes over whatever has been typed.
- **Testing:** Text kept on 5 of 5 form pages in Chrome, Firefox and WebKit.
- **Status:** Fixed and tested

### BUG-002: Pressing Send too early reloads the page and empties the form

- **Page / component:** Same forms as BUG-001
- **Severity:** High
- **Steps to reproduce:** On a slow connection, fill in the form and press Send before the page has finished loading.
- **Expected:** Nothing is lost.
- **Actual:** The page reloads at `/request-a-quote?website=` and the form is empty.
- **Cause:** Without its script, the browser sent the form by itself, to the page's own address (`components/forms/quote-form-client.tsx:224`).
- **Affected files:** `components/forms/quote-form-client.tsx`
- **Recommended and implemented fix:** The button only becomes a Send button when the script is ready. Visitors without JavaScript see a line with the company's email address.
- **Testing:** An early press no longer reloads the page, the text stays, and the next press sends it with a reference number. Chrome, Firefox and WebKit.
- **Status:** Fixed and tested

### BUG-003: Resources menu is taller than the screen

- **Page / component:** Header menu, laptop and desktop
- **Severity:** High
- **Steps to reproduce:** On a screen 720, 768 or 900 px high, open Resources.
- **Expected:** Every link can be reached.
- **Actual:** The menu ran down to 1,071 px. Scrolling the page did not help, because the header stays in place.
- **Cause:** The menu listed all 28 guides and had no height limit (`lib/navigation.ts:107`).
- **Affected files:** `lib/navigation.ts`, `components/layout/header/mega-panel.tsx`
- **Recommended and implemented fix:** The menu shows the six newest guides and a link to all of them. No menu can be taller than the screen; if one ever is, it scrolls inside.
- **Testing:** All four menus fit at 1024×768, 1280×720 and 1440×900 in four browsers.
- **Status:** Fixed and tested

### BUG-004: Four large photos never appear in Chrome and Edge

- **Page / component:** Home (quality-lab video, warehouse photo), About (plant and laboratory photos)
- **Severity:** Medium
- **Steps to reproduce:** In Chrome or Edge, open the home page and scroll to the quality section, or open About and scroll down.
- **Expected:** The photos slide into view.
- **Actual:** An empty space stays where each photo should be. Chrome and Edge showed 0 of 4; Firefox and Safari's engine showed all four.
- **Cause:** The entrance animation starts with the photo's frame cut down to nothing. Chrome and Edge report a frame with nothing visible as "not on screen", so the animation never started (`app/globals.css:418`, used at `app/page.tsx:331, 363` and `app/about/page.tsx:186, 225`).
- **Affected files:** `app/globals.css`, `app/page.tsx`, `app/about/page.tsx`
- **Recommended and implemented fix:** The picture inside the frame is animated, never the frame.
- **Testing:** All four photos appear in Chrome, Edge, Firefox and WebKit. They are also there in print, with reduced motion and without JavaScript.
- **Status:** Fixed and tested

### BUG-005: The quote bar covers the end of the footer

- **Page / component:** Every page below 1024 px; fixed quote bar
- **Severity:** Medium
- **Steps to reproduce:** Open any page on a phone and scroll to the very end.
- **Expected:** The last footer lines are readable.
- **Actual:** The bar lies over the copyright, privacy and cookie links, unless it is closed first. Seen in 132 of 132 page loads below 1024 px.
- **Cause:** The space kept free for the bar was added above the footer instead of below it (`app/layout.tsx:114`).
- **Affected files:** `app/layout.tsx`, `components/layout/site-footer.tsx`
- **Recommended and implemented fix:** The footer itself now leaves room for the bar.
- **Testing:** 0 of 132 loads covered in Chrome; also 0 in Firefox (320 and 820 px) and WebKit (320, 390 and 820 px).
- **Status:** Fixed and tested

### BUG-006: Clicking a menu that opened on hover closes it

- **Page / component:** Header menus, laptop and desktop
- **Severity:** Medium
- **Steps to reproduce:** Point at Products until the menu opens, then click Products.
- **Expected:** The menu stays open.
- **Actual:** It closes.
- **Cause:** Pointing opened the menu, and the click then switched it off again (`components/layout/site-header.tsx:144, 149`).
- **Affected files:** `components/layout/header/site-header.tsx` (replaces the old header)
- **Recommended and implemented fix:** The first click keeps a hovered menu open, the second closes it.
- **Testing:** Hover, click, second click, click elsewhere and touch, in four browsers.
- **Status:** Fixed and tested

### BUG-007: Wrong menu item, or two items, marked as current

- **Page / component:** Header, on Contact, Private Label and Request a Quote
- **Severity:** Medium
- **Steps to reproduce:** Open `/contact` and look at the menu.
- **Expected:** One marked item: Contact.
- **Actual:** Company and Contact were both marked. `/private-label` marked Company and Private Label; `/request-a-quote` marked Resources.
- **Cause:** Every menu that contained a link to the page was marked (`components/layout/site-header.tsx:17`).
- **Affected files:** `components/layout/header/active-entry.ts`, `site-header.tsx`
- **Recommended and implemented fix:** One rule picks a single item. A page's own link wins over a menu that also lists it.
- **Testing:** Nine addresses, four browsers.
- **Status:** Fixed and tested

### BUG-008: Escape closes a menu but loses the keyboard position

- **Page / component:** Header menus, keyboard use
- **Severity:** Medium
- **Steps to reproduce:** Open a menu with Enter, move into it with Tab, press Escape, then Tab again.
- **Expected:** The keyboard is back on the menu's button.
- **Actual:** The position is lost, because the link that had it is now hidden.
- **Cause:** Escape only closed the menu (`components/layout/site-header.tsx:42`).
- **Affected files:** `components/layout/header/site-header.tsx`
- **Recommended and implemented fix:** Escape closes the menu and returns to its button.
- **Testing:** Chrome, Edge and Firefox. In WebKit the Tab key skips links by default, a Safari setting, so this step could not be repeated there.
- **Status:** Fixed and tested

### BUG-009: A menu stays open after the keyboard has moved past it

- **Page / component:** Header menus, keyboard use
- **Severity:** Medium
- **Steps to reproduce:** Open Company with Enter and press Tab until past its last link.
- **Expected:** The menu closes.
- **Actual:** It stays open and covers the page.
- **Cause:** The check only noticed the keyboard leaving the whole menu bar, not a single menu (`components/layout/site-header.tsx:137`).
- **Affected files:** `components/layout/header/site-header.tsx`
- **Recommended and implemented fix:** Each menu closes when the keyboard leaves that menu.
- **Testing:** Four browsers.
- **Status:** Fixed and tested

### BUG-010: The phone menu's close button is only 16 px

- **Page / component:** Phone menu
- **Severity:** Medium
- **Steps to reproduce:** Open the menu on a phone and measure or tap the close button.
- **Expected:** At least 24 px (WCAG 2.2), better 44 px for a finger.
- **Actual:** 16 px.
- **Cause:** The button was only as big as its icon (`components/ui/sheet.tsx:76`).
- **Affected files:** `components/ui/sheet.tsx`, `components/layout/header/mobile-nav.tsx`
- **Recommended and implemented fix:** A 44 px button.
- **Testing:** Size measured in four browsers.
- **Status:** Fixed and tested

### BUG-011: The phone menu fills the whole screen

- **Page / component:** Phone menu
- **Severity:** Medium
- **Steps to reproduce:** Open the menu at 375 px and try to close it by tapping beside it.
- **Expected:** A tap outside closes it.
- **Actual:** There was no outside: the menu was as wide as the screen.
- **Cause:** Full width set on the panel (`components/layout/site-header.tsx:203`).
- **Affected files:** `components/layout/header/mobile-nav.tsx`
- **Recommended and implemented fix:** A 48 px strip of the page stays visible.
- **Testing:** 320, 375, 430, 768 and 820 px; closing by tap outside, close button, Escape and link.
- **Status:** Fixed and tested

### BUG-012: Choosing a search suggestion reloads the whole page

- **Page / component:** Header search
- **Severity:** Medium
- **Steps to reproduce:** Type "menthol" in the header search and click the suggestion.
- **Expected:** The product opens at once, like every other link on the site.
- **Actual:** The browser loads the whole page again.
- **Cause:** A plain link instead of the site's own link component (`components/product/product-quick-search.tsx:126`).
- **Affected files:** `components/layout/header/header-search.tsx` (replaces `product-quick-search.tsx`)
- **Recommended and implemented fix:** The site's link component is used.
- **Testing:** Four browsers.
- **Status:** Fixed and tested

### BUG-013: No message when the search finds nothing

- **Page / component:** Header search
- **Severity:** Medium
- **Steps to reproduce:** Type a name that is not in the catalogue.
- **Expected:** A message and a way forward.
- **Actual:** Nothing happens, as if the search were broken.
- **Cause:** The list only opened when there were results (`components/product/product-quick-search.tsx:45`).
- **Affected files:** `components/layout/header/header-search.tsx`
- **Recommended and implemented fix:** A message, and a button that opens the quote form with the name filled in.
- **Testing:** Four browsers.
- **Status:** Fixed and tested

### BUG-014: No product search between 1024 and 1279 px

- **Page / component:** Header on small laptops and tablets held sideways
- **Severity:** Medium
- **Steps to reproduce:** Open any page 1024–1279 px wide and look for the search.
- **Expected:** Search is there.
- **Actual:** The header field appeared from 1280 px, and the phone menu with its own search only below 1024 px.
- **Cause:** `hidden … xl:block` (`components/layout/site-header.tsx:189`).
- **Affected files:** `components/layout/header/site-header.tsx`, `header-search.tsx`
- **Recommended and implemented fix:** One search button at every width.
- **Testing:** Phone, 1024 px and desktop widths.
- **Status:** Fixed and tested

### BUG-015: The Email choices are cut off on phones

- **Page / component:** Product pages, "Email" button
- **Severity:** Medium
- **Steps to reproduce:** Open a product page at 375 px and tap Email.
- **Expected:** All choices are visible.
- **Actual:** The box ran from 177 to 465 px on a 375 px screen.
- **Cause:** Fixed width, always lined up with the button's left edge (`components/forms/email-enquiry-button.tsx:92`).
- **Affected files:** `components/forms/email-enquiry-button.tsx`
- **Recommended and implemented fix:** The box is placed so that it stays inside the screen.
- **Testing:** 320, 375 and 1440 px, four browsers.
- **Status:** Fixed and tested

### BUG-016: Filter boxes make iPhones zoom in

- **Page / component:** Search boxes on the catalogue and category pages
- **Severity:** Medium
- **Steps to reproduce:** Tap the filter box on an iPhone.
- **Expected:** The page keeps its size.
- **Actual:** The text in the box measured 14 px. Safari on iPhones zooms in on any field below 16 px. The zoom itself was not watched, because no iPhone was available.
- **Cause:** `text-sm` on both fields (`components/product/category-grid.tsx:64`, `product-explorer.tsx:78`).
- **Affected files:** `components/product/filter-controls.tsx`, `category-grid.tsx`, `product-explorer.tsx`, `app/globals.css`
- **Recommended and implemented fix:** All fields use 16 px text.
- **Testing:** Text size measured on phone widths.
- **Status:** Fixed; to be confirmed once on a real iPhone

### BUG-017: Wide tables cannot be scrolled with the keyboard

- **Page / component:** Buyer guides on phones
- **Severity:** Medium
- **Steps to reproduce:** Open the potassium sorbate guide at 390 px and try to scroll a table sideways with the keyboard.
- **Expected:** It scrolls.
- **Actual:** The keyboard cannot reach the table. The axe scan reported 4 tables (serious).
- **Cause:** The scrolling box could not take keyboard focus (`app/guides/[slug]/page.tsx:141`; product and category pages used the same code).
- **Affected files:** `components/layout/layout-primitives.tsx` (`ScrollTable`), the guide, product, category and credits pages
- **Recommended and implemented fix:** One table component, reachable by keyboard, used everywhere.
- **Testing:** axe: 0 findings on 44 scans.
- **Status:** Fixed and tested

### BUG-018: Labels on the top photo are too faint

- **Page / component:** Export and Private Label, facts under the heading
- **Severity:** Medium
- **Steps to reproduce:** Measure the contrast of the small labels ("GST", "Export reach") against the photo behind them.
- **Expected:** At least 4.5:1 (WCAG AA).
- **Actual:** 2.83:1 to 3.42:1.
- **Cause:** 60 % see-through text on a photo (`app/export/page.tsx:179–187`, `app/private-label/page.tsx:204–214`).
- **Affected files:** `components/sections/photo-hero.tsx`, both pages
- **Recommended and implemented fix:** The text now sits on solid green beside the photo.
- **Testing:** Measured 9.04:1.
- **Status:** Fixed and tested

### BUG-019: Search text typed while the page is loading is ignored or erased

- **Page / component:** Search boxes on the catalogue and category pages
- **Severity:** Medium
- **Steps to reproduce:** On a slow connection, open `/products/ayurvedic-products` and type "amla" before the page has finished loading.
- **Expected:** Only the matching products show.
- **Actual:** All 29 products stayed. On `/products` the typed word was erased.
- **Cause:** As in BUG-001 (`components/product/product-explorer.tsx`, `category-grid.tsx`).
- **Affected files:** `components/product/filter-controls.tsx`, `product-explorer.tsx`, `category-grid.tsx`
- **Recommended and implemented fix:** The box applies what is already typed when its script starts.
- **Testing:** 5 of 5 cases in four browsers. Links such as `/products?q=benzyl` still work.
- **Status:** Fixed and tested

### BUG-020: Text and menu jump while the fonts load

- **Page / component:** Several pages, at different widths
- **Severity:** Medium
- **Steps to reproduce:** Open a page with an empty browser cache and watch the text while the fonts arrive.
- **Expected:** Nothing moves.
- **Actual:** 10 to 15 of 242 page loads, depending on the run, moved by more than 0.02 (Google's layout-shift score), at worst 0.156.
- **Cause:** The stand-in font is slightly wider or narrower than the real one, so the logo, the menu and some lines changed size.
- **Affected files:** `components/brand/logo.tsx`, `components/forms/enquiry-reference.tsx`, `app/thank-you`, `app/about`, `app/privacy-policy`, `app/chemical-supplier-ahmedabad-gujarat`, `app/globals.css`
- **Recommended and implemented fix:** The logo keeps a fixed width, paragraphs are written as one piece of text, and the space for the enquiry reference is kept free.
- **Testing:** The same 242 loads, three times. None was above 0.02 in the final run, 3 in each of the two runs before it, the highest 0.041 (404 page at 375 px). Google's limit is 0.1.
- **Status:** Fixed; small movements can remain on a slow computer, all far below the limit

### BUG-021: An empty form shows only the browser's own bubble

- **Page / component:** All enquiry forms
- **Severity:** Medium
- **Steps to reproduce:** Press Send on an empty form.
- **Expected:** A message beside every field that needs attention.
- **Actual:** One small browser bubble on the first field, gone after a few seconds.
- **Cause:** The form relied on the browser's built-in check (`components/forms/quote-form-client.tsx:228`).
- **Affected files:** `components/forms/quote-form-client.tsx`
- **Recommended and implemented fix:** The form shows its own message under each field, moves to the first one and announces the problem to screen readers.
- **Testing:** Empty form, wrong email, missing quantity, wrong phone number; four browsers.
- **Status:** Fixed and tested

### BUG-022: The phone field accepts any text

- **Page / component:** All enquiry forms and the enquiry API
- **Severity:** Low
- **Steps to reproduce:** Enter "abc!!" as the phone number and send.
- **Expected:** The form asks for a real number.
- **Actual:** The enquiry was accepted and emailed.
- **Cause:** Only the length was checked (`app/api/enquiry/route.ts:37`).
- **Affected files:** `lib/enquiry-rules.ts`, `app/api/enquiry/route.ts`, `components/forms/quote-form-client.tsx`
- **Recommended and implemented fix:** The field may stay empty, but if it is filled in it must hold at least 6 digits. The browser and the server use the same rule.
- **Testing:** "abc!!" is rejected, "+49 (0)30 1234-5678 ext. 12" is accepted; four browsers.
- **Status:** Fixed and tested

### BUG-023: Links on the image credits page are too small to tap

- **Page / component:** Image credits
- **Severity:** Low
- **Steps to reproduce:** Measure the licence and source links.
- **Expected:** At least 24 px high (WCAG 2.2).
- **Actual:** 12 links were 15–17 px high (axe, serious).
- **Cause:** Links had only the height of their text (`app/image-credits/page.tsx:99, 106`).
- **Affected files:** `app/image-credits/page.tsx`
- **Recommended and implemented fix:** Every link has at least 24 px of height.
- **Testing:** axe: 0 findings.
- **Status:** Fixed and tested

### BUG-024: Tapping the current page's link leaves the phone menu open

- **Page / component:** Phone menu
- **Severity:** Low
- **Steps to reproduce:** On `/contact`, open the menu and tap Contact.
- **Expected:** The menu closes.
- **Actual:** Nothing happens.
- **Cause:** The menu only closed when the address changed (`components/layout/site-header.tsx:37`).
- **Affected files:** `components/layout/header/mobile-nav.tsx`
- **Recommended and implemented fix:** Choosing any link closes the menu.
- **Testing:** Four browsers.
- **Status:** Fixed and tested

### BUG-025: CAS numbers are cut off in the suggestion list

- **Page / component:** Header search
- **Severity:** Low
- **Steps to reproduce:** Search for a product with a long name in the header.
- **Expected:** Name and full CAS number are readable.
- **Actual:** The number ran past the edge of the narrow list and was cut off.
- **Cause:** The list was only as wide as the search field, 224 px (`components/product/product-quick-search.tsx:120`).
- **Affected files:** `components/layout/header/header-search.tsx`
- **Recommended and implemented fix:** Results use a wide panel under the header.
- **Testing:** Screenshots at phone and desktop width.
- **Status:** Fixed and tested

### BUG-026: Empty strip above the footer

- **Page / component:** Every page below 1024 px
- **Severity:** Low
- **Steps to reproduce:** Scroll to the point where the page meets the footer on a phone.
- **Expected:** The last section touches the footer.
- **Actual:** A blank 64 px strip between them.
- **Cause, files, fix:** The same line as BUG-005.
- **Testing:** Screenshots at 375 and 820 px.
- **Status:** Fixed and tested

### BUG-027: Skip link and quote bar sit outside the page's named areas

- **Page / component:** Every page
- **Severity:** Low
- **Steps to reproduce:** Run the axe scan, or jump from area to area with a screen reader.
- **Expected:** Every control belongs to a named area.
- **Actual:** axe reported it on 44 of 44 scans (moderate).
- **Cause:** Both were plain elements between the named areas (`app/layout.tsx:107, 118`).
- **Affected files:** `app/layout.tsx`, `components/layout/header/mobile-quote-bar.tsx`
- **Recommended and implemented fix:** The quote bar is now its own named area, "Quick enquiry", and the skip link is the first thing on the page.
- **Testing:** axe: 0 findings on 44 scans.
- **Status:** Fixed and tested

### BUG-028: Hints inside the fields are cut off

- **Page / component:** Header search from 1280 px; on narrow screens the catalogue search and the product, packaging and destination fields
- **Severity:** Low
- **Steps to reproduce:** Look at the search field in the header at 1280 px or wider.
- **Expected:** The whole hint can be read.
- **Actual:** "Search products or CAS number" needs 214 px and had 123 px. Four more hints were cut off at 320 to 1024 px: in the catalogue search and in the product, packaging and destination fields.
- **Cause:** The hints were longer than their fields (`components/product/product-quick-search.tsx:98`, `product-explorer.tsx:83`, `components/forms/quote-form-client.tsx:363, 419, 474, 583`).
- **Affected files:** `components/layout/header/header-search.tsx`, `components/product/product-explorer.tsx`, `category-grid.tsx`, `components/forms/quote-form-client.tsx`
- **Recommended and implemented fix:** Shorter hints, for example "Name or CAS number".
- **Testing:** 176 hints measured at 8 widths from 320 to 1920 px: none cut off.
- **Status:** Fixed and tested

### BUG-029: Jump links move the page but not the keyboard

- **Page / component:** Every page, on computers with a mouse; "Skip to content", and the enquiry buttons on product pages and Private Label
- **Severity:** Medium
- **Steps to reproduce:** Open the home page on a laptop. Press Tab, then Enter on "Skip to content", then Tab again.
- **Expected:** The keyboard is at the first link of the content.
- **Actual:** The page moves, but the keyboard stays in the header. The skip link does nothing for the people it is made for.
- **Cause:** The script for smooth scrolling stopped the browser's own jump and moved only the page (`components/layout/smooth-scroll.tsx:47`).
- **Affected files:** `components/layout/smooth-scroll.tsx`
- **Recommended and implemented fix:** The script moves the keyboard together with the page.
- **Testing:** Skip link, quote button, contents list of a guide and "Back to top": 7 checks in four browsers.
- **Status:** Fixed and tested

### BUG-030: The item with the keyboard can hide behind the quote bar

- **Page / component:** Every page below 1024 px; fixed quote bar
- **Severity:** Medium
- **Steps to reproduce:** At 390 px, go through a page with the Tab key.
- **Expected:** The item that has the keyboard can always be seen (WCAG 2.2, rule 2.4.11).
- **Actual:** 384 of 7,342 Tab stops on 14 pages were hidden (390, 820 and 1440 px, forwards and backwards).
- **Cause:** When the page scrolls to an item, it kept space free for the header but not for the quote bar (`app/globals.css:225`).
- **Affected files:** `app/globals.css`
- **Recommended and implemented fix:** The same space is now kept free above the bar.
- **Testing:** 14 pages at 390, 820 and 1440 px, 7,652 Tab stops: none hidden or covered, every one with a visible mark (commit `738266c`).
- **Status:** Fixed and tested

### BUG-031: Motion that never stops and cannot be paused

- **Page / component:** Home (molecules behind the heading, quality-lab video), large photos, the pattern at the top of the list pages, the light behind the quote call at the end of pages
- **Severity:** Medium
- **Steps to reproduce:** Open the home page and wait.
- **Expected:** Anything that moves by itself for more than five seconds can be paused (WCAG 2.2, rule 2.2.2).
- **Actual:** The molecules were still moving after 8 seconds. Photos, pattern, light and video moved for as long as they were on the screen, and there was no way to pause them.
- **Cause:** Endless animations (`app/globals.css:342, 375, 403`, `components/sections/molecular-field.tsx:197`, `components/layout/motion.tsx:122`).
- **Affected files:** `app/globals.css`, `components/sections/molecular-field.tsx`, `components/layout/motion.tsx`
- **Recommended and implemented fix:** Molecules and photos come to rest within five seconds, the video has a pause button, and the pattern and the light are gone.
- **Testing:** Molecules at rest after 4.8 seconds. Pause, play, scrolling away and back, reduced motion and no JavaScript: four browsers.
- **Status:** Fixed and tested

### BUG-032: When a page's script fails, visitors see only a technical message

- **Page / component:** Every page
- **Severity:** Low
- **Steps to reproduce:** Make the page's script fail. In the test, a function of the browser was replaced by one that raises an error.
- **Expected:** A readable message and a way to reach the firm.
- **Actual:** A white page with "Application error: a client-side exception has occurred" and nothing else.
- **Cause:** The site had no error page of its own.
- **Affected files:** `app/global-error.tsx` (new)
- **Recommended and implemented fix:** A plain page with "Try again", a link to the home page, phone, WhatsApp and email.
- **Testing:** Two kinds of failure and the "Try again" button: four browsers.
- **Status:** Fixed and tested

### BUG-033: Fields show no focus mark in Windows contrast themes

- **Page / component:** Enquiry forms
- **Severity:** Low
- **Steps to reproduce:** Switch on a contrast theme in Windows and move into a form field with the Tab key.
- **Expected:** A clear mark around the field.
- **Actual:** None.
- **Cause:** The mark was drawn as a shadow, and Windows removes shadows in these themes (`components/forms/quote-form-client.tsx:207, 209`).
- **Affected files:** `app/globals.css`
- **Recommended and implemented fix:** An outline that only shows in these themes.
- **Testing:** Contrast theme simulated in Chrome, Edge and Firefox: a clear 2 px outline.
- **Status:** Fixed and tested

### Problems caused by the redesign itself, found and fixed before finishing

- Long product names pushed cards past the edge of small phones.
- The FAQ page was 27 px and the Private Label page 8 px too wide at 320 px.
- The filter box on the guides page was squeezed, and the timeline on About had lost its markers.
- On a busy computer, Tab could miss a menu that had just opened.
- Photos with an entrance animation stayed hidden in print and with reduced motion.
- The first version of the phone menu answered slowly on slow phones.
- The search hint on the catalogue page was cut off on laptops.
- Printed guides had lost their title, and printed pages their contact details.
- The new rule for phone numbers refused numbers typed in Arabic or Hindi digits.
- With the wide text spacing some readers need, the header was 73 px too wide at 1280 px.
- A second error page inside the page frame could disturb the start of a page when someone typed at once. It was taken out again.
- Phone lists showed more products at once and so downloaded more: 778 KB instead of 582 KB on the Ayurvedic page. With small pictures it is 613 KB, for ten pictures instead of four.

### Potential risks (not bugs, nothing was changed)

| No. | Risk | Why it matters | Suggestion |
| --- | --- | --- | --- |
| R1 | Enquiries exist only as email. The live host keeps no copy. | If the email service fails, the buyer sees an error and has to write or call. The enquiry is not saved anywhere. | Add a small database or a second channel |
| R2 | An enquiry sent within 2 seconds of opening the page is dropped, while the visitor sees the normal thank-you. | This is a deliberate rule against robots. A real visitor with autofill who is that fast would not know the enquiry was lost. | Keep it, or email such enquiries marked "possible robot" |
| R3 | The security policy only reports; it does not block. | It gives no protection yet, and its reports go nowhere. | Collect reports for two weeks, then switch it on |
| R4 | The code repository on GitHub is public. | Anyone can read the code and these reports. | Make it private |
| R5 | The privacy policy says the Google map loads on the contact page. It also loads on the Ahmedabad page. | The text is incomplete. | One sentence, to be approved by the owner |
| R6 | A small internal address that records visits has no limit on how often it can be called. | It does nothing on the live host, so there is no effect today. | Limit or remove it |
| R7 | Two packages, `zod` and `postcss`, have published security notices. | No practical way to use them against this site was found: the enquiry check uses no lists, and `postcss` only runs while the site is being built. | Both fixes need a new major version. Do them with the next Next.js upgrade and test again |

One code weakness without any visible effect was fixed on the way: buttons made
with the shared button component had no type, so inside a form they would have
sent it.

### Optional design improvements (not done, your choice)

- Real photographs of the firm's own premises, packing and materials instead of illustrative pictures.
- A downloadable product list or company profile as a PDF.
- Filters by form (liquid, powder, oil) in the catalogue.

## D. Files changed

185 files: 62 changed, 120 new (98 of them small pictures) and 3 removed. No page
address, API address or environment variable was added, renamed or removed.

| File | What changed and why |
| --- | --- |
| **Design base** | |
| `app/globals.css` | All colours, type sizes, spacing, buttons, fields, cards, tables and motion in one place |
| `app/layout.tsx` | New header, skip link first on the page, no theme script (the site has one theme) |
| `lib/utils.ts` | Knows the new type and shadow names; helper for heading anchors |
| `components/ui/button.tsx` | One button with all variants, sizes and states |
| `components/ui/sheet.tsx` | Sliding panel used by the phone menu and the search |
| `components/layout/layout-primitives.tsx` | Shared page parts: section, heading, data row, steps, scrolling table |
| `components/layout/reveal.tsx`, `motion.tsx`, `smooth-scroll.tsx` | Entrances that stop for reduced motion and never hide content; pause button for the video; jump links that take the keyboard along |
| `components/layout/breadcrumbs.tsx`, `legal-page.tsx`, `site-footer.tsx` | New look; the footer leaves room for the quote bar |
| `components/brand/logo.tsx` | Fixed width while its font loads; the logo itself is unchanged |
| `lib/navigation.ts` | Menu entries; six newest guides instead of all 28 |
| **Forms** | |
| `components/forms/quote-form-client.tsx` | Keeps early typing, own messages, safe Send button |
| `components/forms/email-enquiry-button.tsx` | Choices stay on screen |
| `components/forms/enquiry-reference.tsx` | Keeps its space free, so the thank-you page does not jump |
| `app/api/enquiry/route.ts` | One added rule for phone numbers. Emails, limits and replies are unchanged |
| **Products** | |
| `components/product/product-card.tsx`, `product-image.tsx`, `product-visual.tsx` | New card and picture frame; phones load a smaller picture |
| `components/product/product-explorer.tsx`, `category-grid.tsx`, `filterable-product-list.tsx` | Filters that answer at once and keep early typing |
| `lib/catalogue/list-filter.ts` | Lets the browser draw the tap before the list is filtered |
| `app/products/page.tsx`, `[category]/page.tsx`, `[category]/[slug]/page.tsx` | New layout; every product fact kept |
| **Other pages** | |
| `app/page.tsx`, `about`, `contact`, `export`, `private-label`, `faq`, `guides`, `guides/[slug]`, `industries`, `industries/[slug]`, `request-a-quote`, `thank-you`, `chemical-supplier-ahmedabad-gujarat`, `image-credits`, `privacy-policy`, `not-found` | Rebuilt on the shared parts |
| `components/sections/` (`cta-band`, `faq-list`, `how-we-quote`, `site-media`, `trust-points`) | New look, same content |
| `components/sections/molecular-field.tsx` | The molecules behind the home page heading come to rest within five seconds |
| `components/analytics/analytics.tsx` | One shadow style on the cookie banner; tracking is unchanged |
| **Project files** | |
| `package.json`, `package-lock.json` | `next-themes` removed, because nothing used it any more |
| `lib/catalogue/images.ts` | Only the note on how to add a picture; no picture or credit changed |
| `lib/seo/index.ts`, `lib/site-config.ts` | One line that nothing used removed from each; no company fact, title or description changed |
| `scripts/add-product-images.mts` | Also makes the new small picture size |
| `README.md`, `docs/HANDOVER.md` | How to add a photo, with the new size |
| `AGENTS.md`, `.claude/skills/sheetal-growth-plan/` (2 files) | File paths updated after the move |
| **Removed** | |
| `components/layout/site-header.tsx`, `components/product/product-quick-search.tsx` | Replaced by the files in `components/layout/header/` |
| `components/layout/theme-provider.tsx` | Not needed: the site has one theme |

`WEBSITE_AUDIT_REPORT.md` and `CHANGELOG.md` are new as well and are not in the count.

## E. New components

| File | Purpose |
| --- | --- |
| `components/layout/header/site-header.tsx` | The header bar and its menus |
| `components/layout/header/mega-panel.tsx` | One open menu: links, pictures, contact details |
| `components/layout/header/mobile-nav.tsx` | Phone and tablet menu |
| `components/layout/header/header-search.tsx` | Product search on every page |
| `components/layout/header/mobile-quote-bar.tsx` | Quote bar on phones; moves away while a form is on screen |
| `components/layout/header/active-entry.ts` | Decides which menu item is marked as current |
| `components/product/category-tile.tsx` | Category card |
| `components/product/filter-controls.tsx` | Search box and filter buttons for product and guide lists |
| `components/product/cas-text.tsx` | Keeps a CAS number on one line |
| `components/sections/hero-showcase.tsx` | Product panel at the top of the home page |
| `components/sections/photo-hero.tsx` | Dark page top with a photo beside the text |
| `components/sections/guide-tile.tsx`, `industry-list.tsx` | Guide card, list of industries |
| `components/sections/contact-channels.tsx`, `office-map.tsx` | Phone, WhatsApp and email list; Google map |
| `components/brand/hex-icon.tsx`, `whatsapp-icon.tsx` | Icons |
| `app/global-error.tsx` | The page visitors see when a script fails: "Try again" and contact details |
| `lib/enquiry-rules.ts` | Rules shared by the form and the server |
| `public/images/categories/` (8 pictures) | Small category pictures for the menus, made from the existing cover pictures |
| `scripts/category-thumbs.mts` | Makes those pictures again when a cover changes |
| `public/images/products/*-400.webp` (90 pictures) | Small version of each product picture for lists on phones, made from the existing ones |
| `scripts/product-thumbs.mts` | Makes that small version for new products |
| `docs/DESIGN-SYSTEM.md` | How to use the design, for whoever changes the site next |

## F. Performance report

All figures were measured with Lighthouse 13.9 on the same laptop, on mains power,
on production builds of both versions, with the tracking scripts blocked and
nothing else running. Old and new took turns. The figures are good for comparing
the two. Speed for real visitors has to be watched after publishing.

In short: both versions are fast. On a normal phone and on desktop they score the
same. The new one is quicker in the catalogue on weak phones, answers taps sooner
and downloads 32 to 44 % less on desktop.

### Phones

Lighthouse's standard phone: slow 4G and a processor slowed down 4 times. Middle
value of 5 runs.

| Page | Score | Main content visible (LCP) | Blocked time (TBT) | Movement (CLS) | Download |
| --- | --- | --- | --- | --- | --- |
| Home | 100 → **99** | 0.95 → 0.96 s | 38 → 127 ms | 0.033 → 0.000 | 626 → 567 KB |
| Catalogue | 98 → **98** | 1.13 → 1.12 s | 176 → 162 ms | 0.000 → 0.000 | 740 → 663 KB |
| Category (Metals) | 100 → **100** | 0.91 → 0.91 s | 66 → 81 ms | 0.000 → 0.000 | 473 → 478 KB |
| Product (Benzyl Alcohol) | 99 → **99** | 0.95 → 0.95 s | 102 → 108 ms | 0.020 → 0.000 | 450 → 446 KB |
| Request a Quote | 100 → **100** | 0.91 → 0.91 s | 46 → 45 ms | 0.000 → 0.000 | 330 → 334 KB |
| Buyer guide | 99 → **100** | 1.10 → 0.97 s | 115 → 75 ms | 0.000 → 0.000 | 395 → 408 KB |

Single runs were between 94 and 100, so a difference of up to about 5 points between old and new means nothing. Accessibility, best practices and SEO score 100 on all six pages, in both versions, on phone and desktop.

### Weaker phones

The same connection, with the processor slowed down 8 times. Middle value of 5
runs.

| Page | Score | Blocked time (TBT) |
| --- | --- | --- |
| Home | 90 → **90** | 407 → 398 ms |
| Catalogue | 80 → **90** | 873 → 409 ms |
| Category (Metals) | 88 → **94** | 493 → 293 ms |
| Product (Benzyl Alcohol) | 89 → **88** | 428 → 481 ms |
| Request a Quote | 89 → **89** | 453 → 442 ms |
| Buyer guide | 93 → **92** | 309 → 353 ms |

Single runs were between 78 and 99. Only the catalogue and the category page show a real difference.

### Desktop

Middle value of 3 runs.

| Page | Score | Main content visible (LCP) | Movement (CLS) | Download |
| --- | --- | --- | --- | --- |
| Home | 100 → **100** | 0.69 → 0.31 s | 0.002 → 0.001 | 2,021 → 1,323 KB |
| Catalogue | 100 → **100** | 0.32 → 0.31 s | 0.001 → 0.000 | 2,244 → 1,268 KB |
| Category (Metals) | 100 → **100** | 0.27 → 0.26 s | 0.001 → 0.000 | 1,753 → 1,192 KB |
| Product (Benzyl Alcohol) | 100 → **100** | 0.31 → 0.31 s | 0.001 → 0.000 | 1,667 → 1,075 KB |
| Request a Quote | 100 → **100** | 0.25 → 0.25 s | 0.000 → 0.000 | 1,592 → 1,059 KB |
| Buyer guide | 100 → **100** | 0.30 → 0.26 s | 0.000 → 0.000 | 1,597 → 1,061 KB |

### Answer to a tap or key

Time until the page visibly reacts, on a phone-size screen with the processor
slowed down 4 times. Middle value of 3 tries. Google's limit for a good value is
200 ms.

| Action | Before | After |
| --- | --- | --- |
| Open the phone menu | 304 ms | 40 ms |
| Filter the catalogue by category | 120 ms | 104 ms |
| Type in the catalogue search | 216 ms | 104 ms |
| Open a question | 40 ms | 40 ms |
| Type in the quote form | 56 ms | 40 ms |

### Against the targets in the brief

| Target | Result |
| --- | --- |
| Performance 90 or more | Desktop: 100, reached on every page. Phone: 98 to 100, reached on 6 of 6 pages (old version: 6 of 6) |
| Accessibility, best practices and SEO 95 or more | Reached: 100, 100 and 100 |
| Main content visible (LCP) within 2.5 s | Reached: 1.12 s at most, on phones |
| Movement (CLS) at most 0.1 | Reached: 0.001 at most on these pages; 0.041 at most on all 22 page types and 11 widths |
| Answer to a tap or key (INP) within 200 ms | Reached in the test: 40 to 104 ms. The real value comes from visitors after publishing |

## G. Testing report

Unless a row says otherwise, everything below ran on a production build of the
finished code (commit `4651cd6`) on a Windows 11 laptop. Commit `738266c`, named
in some rows, differs only in the look of the search button with very wide text
spacing and in two unused lines. Test enquiries went to a mail catcher on the
same computer, so no real email was sent. Google, Clarity and Meta were blocked.

### Functions, by browser

One test set of 160 checks: menus and search (70), page features (31), enquiry
forms (26), jump links (7), motion, video and print (21), error page, contrast
theme and paper (5).

| Browser | Passed | Notes |
| --- | --- | --- |
| Chrome 159 | 160 of 160 | |
| Edge 159 | 160 of 160 | |
| Firefox 162 | 160 of 160 | |
| WebKit 27.2 (engine of Safari) | 149 of 160 | The other 11 are explained below; none is a fault of the site |

- **WebKit, 6 checks:** Safari writes a note in its console because the security policy only reports. The live version does the same (risk R3).
- **WebKit, 2 checks:** in Safari the Tab key skips links unless a setting is switched on. Same on the live version.
- **WebKit, 2 checks:** the test looked too early. Timed on their own, the filtered list shows after 0.6 to 1.3 seconds and the pre-filled product after 0.7 seconds.
- **WebKit, 1 check:** Safari has no contrast themes to switch on.
- **Earlier rounds:** many checks allow only half a second to one second. With several browsers open at once, a few ran out of time, in different places on each run. In this final series the browsers ran one after the other, and nothing had to be repeated in Chrome, Edge and Firefox.

### What the 160 checks cover

| Area | Checked |
| --- | --- |
| Header | Hover, click, touch, keyboard, Escape, click outside, current page, height of every menu on three screen sizes, sticky header |
| Phone menu | Opens and closes by button, link, tap outside and Escape; page behind does not scroll; keyboard stays inside; fits at 320, 375, 430, 768 and 820 px |
| Search | Suggestions, CAS numbers, arrow keys and Enter, no result, no page reload |
| Moving around | Logo, breadcrumbs, back and forward, refresh, direct addresses, contents links stop below the header |
| Product pages | Filters, clearing a filter, filtered links, quote button jumps to the form, email choices, pre-filled product |
| Forms | Empty, wrong email, wrong phone number, missing quantity, sending state, double click, no connection, server failure, thank-you page with reference, team email and buyer confirmation, limit of five enquiries in ten minutes, robots, other websites |
| Keyboard after a jump | Skip link, quote button, contents list, "Back to top" |
| Motion | Molecules and photos come to rest; the video can be paused and stays paused |
| Without extras | No JavaScript, scripts that fail to load, a script failure, reduced motion, contrast theme, print |

### Screen sizes

22 page types at 11 widths: 320, 375, 390, 430, 768, 820, 1024, 1280, 1440,
1920 and 2560 px.

| Browser | Page loads | Sideways scrolling | Cut-off elements | Broken or distorted pictures | Covered footer | Failed requests |
| --- | --- | --- | --- | --- | --- | --- |
| Chrome, all 11 widths | 242 | 0 | 0 | 0 | 0 | 0 |
| Firefox, 320, 820, 1440 px | 66 | 0 | 0 | 0 | 0 | 0 |
| WebKit, 320, 390, 820, 1440 px | 88 | 0 | 0 | 0 | 0 | 0 |

### Other checks

| Check | Result |
| --- | --- |
| Content, old against new | All 148 public addresses are the same. Titles, descriptions, main headings, canonical addresses and structured data are identical on every page. No sentence of the old pages is missing, apart from form hints and counters that were reworded |
| Links and files | 151 pages, 714 different links, 420 pictures and files: none broken |
| Links to other websites | 263 checked on an earlier build, no missing page. The links are still the same. Three gave no answer from here (see [Pending](#h-pending-issues)) |
| Accessibility scan (axe, WCAG 2.2 AA and good practice) | 44 scans, 0 findings. Before: 3 rules broken |
| Whole pages with the Tab key, forwards and backwards | 14 pages at 390, 820 and 1440 px, 7,652 Tab stops: none hidden or covered, every one with a visible mark (commit `738266c`) |
| Wide text spacing (WCAG 1.4.12) | 22 page types at 5 widths: nothing cut off; from 1280 px the search button then shows only its icon. At 1024 px the header needs 86 px of sideways scrolling (old version: 126 px) |
| Typing while the page loads, with random delays | 360 loads of form pages with random delays: no text lost. 336 loads under heavy load: no script errors (commit `738266c`) |
| Hints inside fields | 176 at 8 widths, none cut off |
| Page titles, descriptions, canonical addresses, structured data | Complete on every page in the sitemap |
| Developer mode, 26 pages | No warnings from React |
| Tracking | Tags load only after consent. Product view, call, WhatsApp, email and enquiry events are sent, and campaign tags arrive with the enquiry |
| Google map on the contact page | Loads |
| Type check, lint, production build, guide check | All pass, 0 errors |

### Not tested

- **No real iPhone or Android phone.** Phone sizes were tested in desktop browsers, and WebKit on Windows stands in for Safari.
- **No screen reader session.** Only the axe scan and the keyboard.
- **No email through the real service.** The code that sends email was not changed.
- **No speed figures from the live network.** All figures come from this laptop.
- **No real tracking servers.** Events were read in the browser before sending.

## H. Pending issues

| No. | What | Who |
| --- | --- | --- |
| 1 | Approval to publish. The redesign is not on the live site. | Owner |
| 2 | Try the form, the menu and the filter boxes once on a real iPhone and a real Android phone. | Anyone, 10 minutes |
| 3 | The brief calls the firm "Manufacturer, Trader and Exporter". The site says trader, supplier and exporter, with custom manufacturing to a buyer's specification. The brief also says not to change business information, so the wording was kept. | Owner, if it should change |
| 4 | The privacy policy names only the contact page for the Google map (risk R5). | Owner approves one sentence |
| 5 | Three links to other websites gave no answer from here and need a look in a browser: `bitrex.com`, one article on `koreascience.kr` and one PDF on `cbn.gov.in`. | Anyone, 2 minutes |

## I. Recommendations

**First**

1. Right after publishing, send one enquiry through the live form and check that both emails arrive.
2. Keep a copy of every enquiry outside email (risk R1).
3. Make the GitHub repository private (risk R4).
4. Replace the illustrative pictures with photographs of the firm's own premises, packing and materials.

**Next**

5. Watch Google Search Console and its Core Web Vitals for four weeks. It shows the speed real visitors get.
6. Test with a screen reader (NVDA is free).
7. Collect reports from the security policy for two weeks, then let it block (risk R3).

**Later**

8. Delete pictures no page uses any more, after checking them one by one.
9. Consider the optional design ideas at the end of section C.

## Final checklist

Ticked only where the point was tested on the finished build.

- [x] Header menus work with mouse, touch and keyboard
- [x] Phone menu opens, closes and fits at every size tested
- [x] Buttons share one style, with hover, focus, pressed, disabled and loading states
- [x] One design system, documented in `docs/DESIGN-SYSTEM.md`
- [x] Type sizes and spacing come from one scale
- [x] All 11 screen widths without sideways scrolling
- [x] Product pages, filters and search
- [x] Contact, quote, private-label and product enquiry forms, up to the test mailbox
- [x] No broken links or missing files on the site
- [x] No build, type or lint errors
- [x] No script errors in Chrome, Edge and Firefox (Safari's engine only notes the report-only policy)
- [x] Keyboard use and visible focus
- [x] Every picture loads, undistorted
- [x] Page titles, descriptions, canonical addresses and structured data
- [x] Existing functions kept
- [x] Production build tested
- [ ] Real iPhone and Android phone
- [ ] Screen reader
- [ ] Enquiry through the real email service
- [ ] Live site after publishing
