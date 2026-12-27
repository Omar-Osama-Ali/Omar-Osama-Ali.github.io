# Redesign report: Signature Experience (branch redesign/signature-experience)

Main is untouched. Nothing here is live until the branch is merged.

## What changed
- Homepage rebuilt: header, hero (headline "Building ideas into digital experiences.", Explore My Work, About Me), About, What I Do (editorial rows that expand on hover or focus, always open on touch), Selected Work (Bio Community, Bustan Al-Daad, FLAGVERSE with a preview that follows hover or focus, Explore All Projects), My Approach (Understand, Plan, Create, Refine, Deliver, sticky numeral follows scroll), Technology and tools (unchanged content, no ratings), Contact ("Have an idea worth building?", all six verified channels), Footer (logo, pages, social, contact, copyright, "Created by Omar Osama.").
- Intro: plays once per browsing session on the homepage, about 3 seconds, Skip intro button and Escape, never shown with reduced motion or without JavaScript, auto-hides after 8 seconds even if the script fails.
- Header: transparent at top, solid after scrolling, four items (Home, About, Work, Contact). Mobile menu is a full-screen panel with numbered links, a secondary list and staggered entrance, scroll lock, Escape and focus loop.
- Footer now on every page. Source: `_src/build.py`, `assets/css/site.css`, `assets/js/site.js`, `_src/data/site.json` (nav).
- No new dependencies. No GSAP, Lottie or WebGL: CSS plus about 150 lines of vanilla JS.
- No analytics, cookies or cursor effects. The only pointer effect is a small hero icon parallax on fine pointers.

## Decisions to know
- SATPilot was not used: it appears nowhere in the site, repo or brand files.
- Student and location line stays off the homepage (earlier instruction). The About section uses verified site text only.
- Intro phase 3 shows the headline only; the supporting sentence appears in the hero.
- "Rotating three" was read as three featured projects, not an auto-rotating carousel.
- What I Do and Approach pages remain, reached from the mobile menu, the footer and the homepage sections.

## Tests (Chromium only, local)
- `_src/check.py`: PASS (18 pages, 16 sitemap entries).
- Widths 320, 360, 375, 384, 390, 430, 768, 1024, 1440, 1920, 2560, 3840: no horizontal overflow, no broken images, no console errors or warnings.
- axe (WCAG 2.0 to 2.2 A/AA and best practices) on 18 pages at 1440: 0 violations after fixes (a dimmed-text contrast failure and a 320px overflow were found and fixed).
- Intro: plays, skip works, not replayed on reload, header and main inert during the intro and released after, logo lands in the header.
- Reduced motion: intro never shown, content fully visible. JavaScript off: intro never shown, content visible.
- Mobile menu: opens, shows links, Escape closes.
- Lighthouse 12 (local, mobile, first visit with intro): performance 95, accessibility 100, best practices 100, SEO 100. LCP 2.9 s because the first visit includes the intro; repeat visits skip it. Previous homepage scored 100 performance.

## Not tested
Live deployment, Firefox, Safari, real phones, old browsers, screen readers, the official animation files (missing).
