# Website audit and optimization report

Date: 2026-12-27. Scope: https://omar-osama-ali.github.io/ built from this repository.

## A. Executive summary
The site was already in very good shape: Lighthouse 98 to 100 in every category on a local mobile and desktop run, no console errors, no horizontal overflow, no axe violations. The audit found no P0 issues. Two changes were justified and made: the stylesheet is now inlined (removes the render-blocking request) and every page has a Content Security Policy. Several findings from the PageSpeed report cannot be changed on GitHub Pages and are listed in section I.

## B. Original audit (local, before changes)
Method: Lighthouse 12 with Chrome 158 against a local static server, home, portfolio and contact pages. Local results are not the same as PageSpeed Insights (different network and CPU model, no GitHub Pages cache headers).
- Performance 98 to 100, Accessibility 100, Best Practices 100, SEO 100.
- Mobile: FCP 1.5 s, LCP 1.8 to 2.2 s, TBT 0 ms, CLS 0.
- Flagged: render-blocking CSS (mobile estimate 570 ms), image sizing (9 KiB), cache lifetime, network dependency chain.
- Checked and fine: 18 pages, one H1 each, unique titles and descriptions, canonical URLs, 16-entry sitemap equal to the canonical set, robots.txt, JSON-LD order equal to the visible portfolio order, contact links, logos, favicons, 44px touch targets, reduced motion, keyboard menu.

## C. Issues found
| # | Priority | Issue | File | Evidence | Solution | Effort |
|---|---|---|---|---|---|---|
| 1 | P1 | Render-blocking stylesheet and CSS to font chain | `_src/build.py` | Lighthouse render-blocking 570 ms mobile, 140 ms desktop | Inline CSS at build | Low |
| 2 | P2 | No Content Security Policy | `_src/build.py` | Lighthouse best-practice note | Meta CSP with hash for the one inline script | Low |
| 3 | P2 | Homepage verification tag was emitted on every page by the existing mechanism | `_src/build.py` | Generated HTML | Emit on the homepage only | Low |
| 4 | P3 | Logo WebP 17 KB for 404x52 artwork | assets/brand/logo | Lighthouse 15 to 17 KiB estimate | Not changed: file is lossless, lossy re-encode would save about 5 KB and alter the official artwork | None |
| 5 | Not fixable here | Cache lifetime 10 minutes | GitHub Pages | Lighthouse cache insight | Needs HTTP headers or a CDN | n/a |
| 6 | Not fixable here | HSTS, COOP, frame protection | GitHub Pages | Lighthouse | Need HTTP response headers | n/a |

## D. Improvements implemented
1. `build.py` strips comments and whitespace from `assets/css/site.css`, rewrites font URLs per page depth and writes it into a `<style>` element. The source CSS file is unchanged and remains the file to edit.
2. Meta CSP: scripts from the site plus the hashed boot script, styles from the site and inline, images from the site and `data:`, fonts from the site, no objects, no forms. A test script injected by the test tool was blocked, which shows the policy is active. Page loads produced no violations.
3. Referrer policy `strict-origin-when-cross-origin`.
4. Google Search Console tag (see section H).

Not changed on purpose: design, content, animations, fonts, logo files, preloads, portfolio order and sitemap.

## E. Files
Modified: `_src/build.py`, `_src/data/site.json`, `_src/lastmod.json`, `sitemap.xml`, all generated HTML pages (CSS now inline, CSP and referrer meta), `docs/TECHNICAL_DOCUMENTATION.md`, `docs/CHANGELOG.md`. Added: this report. Removed: none.

## F. Testing (actual results)
- Build: succeeded, 16 pages. `_src/check.py`: PASS (18 pages, 16 sitemap entries, JSON-LD order matches).
- Visual comparison before and after: pixel-identical on 9 pages at 320, 390, 768 and 1440px (full-page screenshots, lazy images loaded).
- 17 pages at 320, 375, 430, 768, 1440 and 3840px: no horizontal overflow, no broken images, no console errors or warnings, no failed requests.
- axe-core (WCAG 2.0 to 2.2 A and AA plus best practices) at 1440px on 17 pages: no violations.
- Mobile menu at 375px: opens by tap, closes with Escape, aria-expanded updates.
- Lighthouse (local): see section G.
- Tested only in Chromium. Not tested: Firefox, Safari, real devices, the live site.

## G. Before and after (local Lighthouse)
| Page, device | Performance before | after | FCP before | after | LCP before | after |
|---|---|---|---|---|---|---|
| Home, mobile | 99 | 100 | 1.5 s | 1.4 s | 1.8 s | 1.6 s |
| Portfolio, mobile | 98 | 99 | 1.5 s | 1.4 s | 2.2 s | 1.9 s |
| Contact, mobile | 99 | 99 | 1.5 s | 1.4 s | 1.9 s | 1.8 s |
| Home, desktop | 100 | 100 | 0.4 s | 0.3 s | 0.4 s | 0.4 s |
Accessibility, Best Practices and SEO stay at 100 on every run. TBT 0 ms and CLS 0 throughout. The render-blocking audit no longer appears. The PageSpeed Insights numbers you supplied (100, FCP 0.9 s, LCP 0.9 s) were not reproduced here and were not re-measured after deployment.

## H. Search Console tag
The tag `<meta name="google-site-verification" content="d8xp49iDJRPOH874S7yu4ANa8-JZJnpKT1_MMtCuPiw">` is in `_src/data/site.json`, emitted once in the homepage head, absent from other pages. Public availability on the deployed site and Google's confirmation are not verified by this audit.

## I. Remaining recommendations
- Cache lifetime (10 minutes) and security headers (HSTS, COOP, frame protection) cannot be changed on GitHub Pages. Fixing them means putting a CDN such as Cloudflare in front, which was not done.
- Re-run PageSpeed Insights on the live site after deployment and compare with the report you supplied.
- Verify the site in Search Console and submit the sitemap.
- Test on Firefox, Safari and real phones.
