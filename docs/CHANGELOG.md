# Changelog
## 2026-12-29 production release
- Positioning updated everywhere (homepage meta, About, schema, site.json, llms.txt, llms-full.txt, AI_CONTEXT.md): "a digital creator working across website development, front-end development, visual identity, interactive experiences and AI-assisted creative workflows". The student wording was removed from public positioning.
- Privacy, Cookies and Contact wording corrected: no cookies, analytics, advertising or forms, but one session-storage entry (oo-intro) for the intro and ordinary GitHub Pages server logs.
- Displayed phone numbers use non-breaking spaces.
- check.py now fails if the old student positioning reappears.
- Added docs/CONTACT_PRIVACY_REVIEW.md and docs/WEBSITE_FINAL_PRODUCTION_REPORT.md. Contact details were not changed.
## 2026-12-27
- Removed /links/ from the sitemap and llms.txt: that address is served by the separate links repository, not by this one.
- Terms and Refund pages now match the homepage: no paid services are offered.

## 2026-12-26 audit and optimization
- Removed the public site archive omar-osama-site.zip (still present in git history).
- Links page brought into line with the site: canonical, share tags, icons, official logo, structured data, readable contrast and text size. Added it to the sitemap (17 URLs) and llms.txt.
- Fixed the Portfolio index on phones, where project titles broke into single letters.
- Sharper titles for Home, About, What I Do, Approach and Contact. About page gained a short question and answer section.
- Structured data: ProfilePage on About, SoftwareSourceCode for each project.
- Smaller responsive WebP images and a WebP logo.
- Fixed build.py and check.py skipping every page when the folder name contained ".git".
- .nojekyll, missing from the earlier upload, is now in the repository.

## 2026-12-11
- Initial build from scratch: 12 pages, custom 404, design system, six case studies, generated AI-readable files and documentation.

## 2026-12-12 revision
- Homepage rebuilt as a personal introduction: centered name, short description, two actions, no project content. Portfolio reachable through a quiet link.
- Portfolio is a separate page with six uniform cards in a fixed order. Descriptive titles are primary and project names secondary. Case studies restructured.
- Contact page completed with phone, WhatsApp, email, LinkedIn and GitHub. Second email pending. Contact links also in navigation and footer.
- Navigation now includes Approach; footer made compact.
- Chess checkmate verified by playing a test game; case study updated.
- Mobile layout re-tested at 320, 360, 375, 390, 412, 430, 768, 1024 and 1440px.
- llms.txt, llms-full.txt, AI_PROJECT_INDEX.md and project docs regenerated.

## 2026-12-12 logo integration
- Official logo system integrated: header (primary logo), footer (dark background logo), favicon set and ICO, Apple touch icon and default social image.
- Replaced the placeholder favicon and the text wordmark. Originals stored in `_src/brand-originals/`.
- Tested at 320, 360, 375, 390, 412, 430, 768, 1024 and 1440px.

## 2026-12-12 audit and repair
- Audit found the published repository still had the first build (ElSayed Ellakka first, contact page with GitHub only, header text on some pages) plus legacy files from the older site.
- Legacy policy pages (privacy, terms, cookies, refund) and 401 page rebuilt in the shared layout. They had old navigation anchors that no longer exist, old branding, missing favicon paths and claimed Google Analytics and Google Fonts, which this site does not use.
- Case-study order now follows the brief: contribution before features, with a separate Project status section.
- Favicon links verified to return 200 from every page.

## 2026-12-12 Priority corrections
- Removed the student/location line from the homepage hero. The homepage has no project index; Portfolio stays in the main navigation.
- Internal links, images, CSS, JS and icons are now document-relative (`./`, `../`), so the site works from any path and from file://. Added `.nojekyll`.
- Logo images carry realistic intrinsic sizes (202x26 header, 192x24 footer) so they stay small even if the stylesheet fails to load.
- Hero rescaled: name `clamp(2.4rem,12.5vw,3.4rem)` on phones, buttons stack full width, no forced full-height hero.
- Added second email omar.osama.ali2011@gmail.com as its own mailto link (site, llms.txt, llms-full.txt, AI_CONTEXT).
- UI/UX audit pass: fixed an unclosed CSS media block (left by an earlier edit) that limited later rules to small screens; links in cards, rows and section heads now meet the 44px touch target and the WCAG 2.2 target-size check.

## 2026-12-13 Recovery, synchronization and QA
- Audit finding: the published repo (4118e15) references `assets/brand/logo/*` and favicon PNGs that do not exist in the repo, so the logo shows as a broken image. Other uploaded files are older than the source. The recovery package contains every missing file.
- Sitemap `lastmod` now comes from `_src/lastmod.json` (changes only when a page changes). SEO documentation rewritten to match the 16-entry sitemap.
- CSS and JS links carry a content hash (`?v=`) for cache busting.
- `MediaQueryList` listener falls back to `addListener`; hero heading has a non-clamp fallback size.
- Large displays: root font size scales at 100rem, 140rem and 200rem so 2560 and 3840 wide screens stay balanced.
- Added `_src/check.py` (file integrity, ids, metadata, contact, portfolio order versus JSON-LD, sitemap versus canonicals, robots, CSS references, em dash).

## 2026-12-27 Audit and optimization
- Google Search Console verification tag set in `_src/data/site.json` and emitted on the homepage only.
- Stylesheet inlined at build time (source stays `assets/css/site.css`): removes the render-blocking request and the CSS to font request chain. Pages render pixel-identically (compared at 320, 390, 768 and 1440px).
- Added a meta Content Security Policy and a referrer policy to every page.
- Logo WebP kept lossless: re-encoding the flat artwork lossy would save about 5 KB but alter the official artwork.
- Added WEBSITE_AUDIT_AND_OPTIMIZATION_REPORT.md.

## 2026-12-27 (branch redesign/signature-experience)
- Homepage redesign with once-per-session skippable intro, new header and mobile menu, new footer, selected-work preview, approach scroll story. See docs/redesign/.
