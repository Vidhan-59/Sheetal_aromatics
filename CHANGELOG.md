# Changelog

Changes to the website, newest first. Bug numbers and test results are in
[WEBSITE_AUDIT_REPORT.md](WEBSITE_AUDIT_REPORT.md).

## Redesign, December 2026: not published yet

Branch `redesign/ui-ux-2026-12`. The version that was live before it is saved
under the tag `checkpoint/pre-redesign-2026-12-30`.

### Added

- **One design system** for colours, type, spacing, buttons, fields, cards, tables and motion, explained in `docs/DESIGN-SYSTEM.md`.
- **New header.** Menus that work with mouse, touch and keyboard, with pictures for the eight product categories and popular products with their CAS numbers.
- **Product search on every page and screen size**, by name, synonym or CAS number. When nothing matches, it offers to send an enquiry for that product.
- **New phone menu** with sections, the current page marked, and buttons to request a quote, call or write on WhatsApp.
- **Product panel on the home page** with six products from the catalogue.
- **Messages under each field** of the enquiry form.
- `lib/enquiry-rules.ts`: one phone and email rule for the form and the server.
- **Own error page** when a page's script fails, with "Try again", phone, WhatsApp and email.
- **Pause button** on the home page video.
- **One contact line on paper** when a page is printed.
- **Small product pictures for phones** (400 × 300 px, 90 files). In lists, phones used to load a picture about twice as large as shown.
- `scripts/category-thumbs.mts` and `scripts/product-thumbs.mts`: make the small category and product pictures.

### Changed

- Every page is rebuilt on the same shared parts.
- The Resources menu shows the six newest guides and a link to all of them, instead of all 28.
- The quote bar on phones moves away while an enquiry form is on the screen.
- The phone number in an enquiry may still be left empty, but if it is filled in it must have at least 6 digits, in any script.
- Molecules and photos come to rest within five seconds.
- The quote bar is left out on very low screens, such as a phone held sideways.
- Filters and the phone menu show the tap first and do the work after it, so slow phones no longer seem frozen.
- Wide tables scroll sideways inside their own frame and can be reached by keyboard.

### Fixed

- **Enquiry forms:** text typed while the page is loading is kept (BUG-001); an early press of Send no longer empties the form (BUG-002); own messages instead of the browser's bubble (BUG-021); nonsense phone numbers are refused (BUG-022).
- **Header:** menus fit the screen (BUG-003), stay open on click (BUG-006), mark the right page (BUG-007) and follow the keyboard (BUG-008, BUG-009).
- **Phone menu:** larger close button (BUG-010), closes on a tap beside it (BUG-011) and on the current page's link (BUG-024).
- **Search:** no page reload (BUG-012), a message when nothing is found (BUG-013), present at every width (BUG-014), early typing kept (BUG-019), full CAS numbers (BUG-025).
- **Pages:** four photos that never appeared in Chrome and Edge (BUG-004), quote bar over the footer (BUG-005), blank strip above the footer (BUG-026), email choices cut off on phones (BUG-015), text that jumped while fonts loaded (BUG-020).
- **Fields:** hints that were cut off are shorter (BUG-028), and the focus mark shows in Windows contrast themes (BUG-033).
- **Keyboard:** jump links take the keyboard along (BUG-029), and the quote bar no longer hides the item that has it (BUG-030).
- **Motion:** it ends or can be paused (BUG-031).
- **Script failure:** a readable page instead of a technical message (BUG-032).
- **Accessibility:** no zoom on iPhones when a filter box is tapped (BUG-016), tables by keyboard (BUG-017), readable labels on Export and Private Label (BUG-018), larger links on Image credits (BUG-023), named areas for the skip link and the quote bar (BUG-027).

### Removed

- The `next-themes` package. The site has one theme and nothing used it any more.
- The thin reading-progress line under the header.
- Three old component files (two replaced by new ones, one no longer needed) and an unused scroll effect.

### Not changed

- Page addresses, titles, descriptions, main headings, structured data and sitemap (compared page by page).
- Company facts, product data and guides.
- How enquiries are emailed, limited and tracked.
- Settings, passwords and keys (`.env` files).

### Steps

| Step | Commit | What was done | Checked with |
| --- | --- | --- | --- |
| 0 | tag `checkpoint/pre-redesign-2026-12-30` | Safe copy of the live version; first measurements | Screen sizes, links, accessibility, speed |
| 1 | `b6cc6eb` | Design system, header, forms, all pages | Type check, lint, build, menu, page and form tests, screenshots |
| 2 | `87a0cd0` | Early typing in forms, blank photos, page jumps, very small phones | The same, plus Firefox and Safari's engine |
| 3 | `4ec4b96` | Early typing in search, menus by keyboard, design guide | The same |
| 4 | `d5ad5dc` | Quicker answer to taps on slow phones | The same, plus tap times on a slowed processor |
| 5 | `99be47a` | Small product pictures for phones | Screen sizes in three browsers, download size |
| 6 | `408fae3` | Shorter hints in fields | Hints measured at 8 widths, function tests in four browsers |
| 7 | `738266c` | Keyboard after a jump, motion that ends, error page, contrast themes, print | Function tests in four browsers, whole pages with the Tab key, typing under load |
| 8 | `4651cd6` | Search button with wide text spacing, two unused lines removed | Full test of the finished build in four browsers |
| 9 | this file | Audit report and changelog | |

### Going back

Nothing is published, so nothing has to be undone today. After publishing, the
old version can be brought back in two ways: choose the previous deployment in
the Vercel dashboard, or deploy the tag `checkpoint/pre-redesign-2026-12-30`.
