# Design system

How the site looks and behaves, and which piece to reach for. All values live in
[`app/globals.css`](../app/globals.css); this file explains how to use them.
Writing style is in [`VOICE.md`](VOICE.md), brand facts in [`BRAND.md`](BRAND.md).

## The idea

A well-set specification sheet: warm paper, charcoal text, thin rules, deep
forest green and one brass accent. The hexagon comes from the logo and is the
only decoration. Facts (CAS, GST, IEC) are set so they can be checked digit by
digit. If a new element would look at home in a product data sheet, it fits.

The logo colours (`#CC3300` wordmark, `#6C6CFF` hexagons) belong to the logo.
Never use them in the interface.

## Colour

Use the semantic names. Reach for the raw scales (`forest-*`, `brass-*`,
`ink-*`) only when no semantic name fits.

| Name | Use |
| --- | --- |
| `background` | Page (warm paper) |
| `muted` | Alternate section band |
| `card` | White surface: cards, forms, tables |
| `foreground` / `muted-foreground` | Main text / secondary text |
| `primary` | Main actions and links on light surfaces |
| `accent` | Small brass labels (brass-700, the lightest brass that passes AA as text) |
| `border` / `line-strong` | Rules and card edges / outline buttons and chips |
| `input` | Form-control borders (3:1 against white is required) |
| `destructive` | Errors and hazard lines |

A dark green section gets `on-dark`; a white card inside it gets `on-light`.
Those two classes switch the focus ring, links, labels and hexagon icons, so
components need no dark variants.

## Type

Plus Jakarta Sans for headings, Inter for text, Archivo for the wordmark only.
Sizes scale between phone and desktop by themselves; do not add breakpoint sizes.

| Class | Use |
| --- | --- |
| `text-display` | Home hero only |
| `text-title` | The page's `h1` |
| `text-heading` | Section `h2` |
| `text-subheading` | `h3`, panel titles |
| `text-item` | Card and list titles |
| `text-lead` | Introduction under a title |
| `text-base` / `text-body` (15 px) / `text-sm` | Running text / compact text / tables |
| `text-caption` (13 px) | Labels, notes |

- A new size must also be listed in `lib/utils.ts`, or class merging drops it.
- A size may not share its name with a colour: Tailwind reads the colour first.
- Write a paragraph that contains a value as one template string
  (`` {`Since ${year} we …`} ``), not as text with `{year}` in the middle. The
  pieces are separate text boxes, and they jump when the font loads.

## Space, corners, shadow, motion

- `Container` sets the page width, `Section` the vertical rhythm (`default` or
  `tight`) and the band (`paper`, `muted`, `card`). Do not hand-set section padding.
- Corners: `rounded-md` controls, `rounded-lg` cards, `rounded-xl` large photos.
- Shadows: `shadow-rest`, `shadow-raised` (hover), `shadow-overlay` (menus, dialogs).
- Motion: 150 ms colour, 200 ms controls, 300 ms panels, 600 ms section
  entrances. Move only `transform` and `opacity`. Everything stops for visitors
  who prefer reduced motion.
- Nothing moves by itself for more than five seconds (WCAG 2.2.2). The one
  exception is the looping video on the home page, which has a pause button.
- `Reveal` fades a block in on scroll. Add `reveal-image` to wipe a photo in: the
  picture inside is clipped, never the frame (a frame clipped to nothing is never
  "on screen", so it would never appear).

## Buttons

One component: [`components/ui/button.tsx`](../components/ui/button.tsx). Hover,
focus, pressed, disabled and loading states come with it.

| Where | Main action | Second action |
| --- | --- | --- |
| Light surface | `primary` | `outline` |
| Dark green | `brass` | `outline-inverted` |
| Toolbars, quiet actions | `ghost` | |

- One main action per view. "Request a Quote" is always the main action.
- Sizes: `lg` (48 px) for page actions and forms, `md` (44 px) inside cards,
  `sm` (36 px) in dense rows, `icon` (44 px square; needs an `aria-label`).
- Links that look like buttons: `<Button asChild><Link …>`.
- `loading` shows the spinner. The button stays focusable, so the handler must
  ignore a second press.
- Text links use `link-underline`; add an arrow icon and it moves on hover.

## Components

| Need | Use |
| --- | --- |
| Page heading | `PageHeader` (light) or `PhotoHero` (dark, with a photo and facts) |
| Section heading | `SectionHeading` |
| Card that is a link | `tile` with one `cover-link` inside, or `CategoryTile`, `ProductCard`, `GuideTile` |
| List row that is a link | `tile-row` with one `cover-link` inside |
| Plain card | `surface` |
| Icon beside a point | `HexIcon` |
| Bullet list / small facts in a row | `dot-list` / `tag` |
| Label and value | `DataRow` |
| Process or timeline | `Steps` |
| Wide table | `ScrollTable` with `table-site`; it scrolls sideways on phones, by keyboard too |
| CAS, GST, IEC, HS numbers | `ident`; `CasText` inside a sentence |
| Questions | `FaqList` |
| Filterable list | `CategoryGrid` with `FilterInput` and `FilterChip` |
| Form control | `field` (16 px text: iPhones zoom in on anything smaller) |
| Policies and guides | `prose-site` |
| Closing call to action | `CtaBand` |

## Header and menus

Everything is in `components/layout/header/`; the entries come from
`lib/navigation.ts`.

- The bar keeps one height, so nothing moves on scroll. `--header-h` holds that
  height; sticky panels and page anchors use it.
- Menus open on hover, click, tap and keyboard. A click pins them open. Escape
  closes them and returns to the button.
- The product catalogue loads only when search is opened. Keep it out of header props.
- After changing a category's `cover`, rebuild the menu pictures:
  `node scripts/blog/run-ts.mjs scripts/category-thumbs.mts`

## Checks before shipping a visual change

1. 320, 375, 768, 1024, 1440 and 1920 px: nothing leaves the screen sideways.
2. The keyboard alone: every control is reachable, its focus ring is visible, and
   on small screens it is never behind the quote bar.
3. Reduced motion on, and JavaScript off: all content is still there.
4. On phones, the quote bar covers nothing at the end of the page.
5. `npm run typecheck`, `npm run lint`, `npm run build`.
