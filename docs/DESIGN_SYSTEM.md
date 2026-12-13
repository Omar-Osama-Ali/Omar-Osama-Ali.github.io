# Design system
All tokens live at the top of `assets/css/site.css`.

## Color
| Token | Hex | Role |
|---|---|---|
| --petrol | #294653 | headings, primary buttons, anchors, dark sections |
| --teal | #668A87 | accents: underlines, rules, markers (not small text, contrast is about 3.4:1 on ivory) |
| --ivory | #F5F3ED | page background |
| --slate | #78858A | defined, used sparingly; too light for small text |
| --charcoal | #30383B | body text, footer, hover state |
| --sage | #DCE5DF | quiet surfaces, alternate sections |
| --ink-soft | #4C595E | derived darker slate for small metadata so contrast passes 4.5:1 |
The only non-brand color is --ink-soft, a darkened Soft Slate added because Soft Slate itself fails contrast for small text.

## Logo
Official logo images replace the text wordmark in the header (primary, light) and footer (dark background). Sizes: header 26px high, 21px under 30rem; footer 24px. Class `.brand`. The logo files carry their own two-tone colors, which sit alongside the site palette without adding any new site colors. See BRAND_OVERVIEW.md.

## Type
Manrope 600/800 headings, DM Sans 400/500/700 body and interface, IBM Plex Mono 400/500 for metadata. Fluid scale: --t-xs to --t-display.

## Spacing and layout
4px-based scale --s1 to --s9, max width 76rem, fluid gutter, reading measure 38rem. Section rhythm uses rules, numbered rows and a two-column label/content split instead of card grids.

## Components
Buttons (6px radius, 52px tall, press scale 0.97), text links with teal underline, numbered rows, project tiles (five layout variants), hero index, case-study meta list, evidence columns, contact list.

## Motion
Hero text masks reveal on load (700ms, ease-out, 90ms stagger) and short fade-ins; mobile menu 200ms in and 160ms out (about 20% shorter); hover and press feedback; cross-document view-transition fade. Only transform and opacity animate. No scroll-triggered effects, no parallax, no blocking preloader. All motion is off under prefers-reduced-motion.

## Accessibility
Skip link, visible focus ring, 44px minimum targets, semantic landmarks, one H1 per page, alt text on every image. axe-core reports no violations on all pages.
