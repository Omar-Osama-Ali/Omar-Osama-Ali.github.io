# Technical documentation
## Structure
- `_src/build.py` builds every page, sitemap.xml, robots.txt, llms.txt, llms-full.txt, docs/AI_PROJECT_INDEX.md and docs/projects/*.md.
- `_src/data/site.json`, `projects.json`, `contact.json` hold all content.
- `assets/css/site.css`, `assets/js/site.js` (about 1 KB, menu and year only), `assets/fonts/`, `assets/img/`.
- Generated HTML sits at the repository root. `_src/node_modules` is only for fonts and axe-core and must not be committed.
## Commands
`python3 _src/build.py` regenerates everything. The build fails if an em dash appears in any output.
## Update project content
Edit `_src/data/projects.json`, run the build, commit.
## Replace screenshots
Put a WebP file in `assets/img/projects/{slug}/`, update `file`, `w`, `h`, `alt` in projects.json, rebuild. Optionally add `assets/img/og/{slug}.jpg` at 1200x630.
## Update contact details
Edit `_src/data/contact.json`: set `value` and `approved: true` for a channel. It then appears on the contact page, home contact band, footer, structured data (GitHub and LinkedIn only) and llms files.
## Deploy
This is a user site (omar-osama-ali.github.io). Copy the folder contents (excluding `_src/node_modules`) to the repository root, commit, push. Settings, Pages, deploy from branch main, root.
## Logo and icons
The header logo is preloaded and not lazy-loaded; the footer logo is lazy-loaded. Head links: favicon.ico, 32px and 16px PNG, apple-touch-icon. There is no SVG favicon because the supplied logo files are PNG only. To replace a logo, put the new transparent PNG in `assets/brand/logo/` under the same name, or update the paths in `_src/build.py`.

## Privacy
No analytics, cookies, forms, third-party requests or API keys. Fonts are self-hosted.
`.nojekyll` must stay in the repository root so GitHub Pages serves the files as they are. Keep it when uploading through the web interface.
## Testing performed (2026-12-26, local copy)
`python3 _src/check.py` passes. axe-core at 360px and 1366px: no violations. No horizontal overflow at 320, 360, 768 and 1366px. Internal links resolve. Lighthouse on 13 pages: accessibility, best practices and SEO 100; performance 99 minimum on mobile and 100 on desktop. These are lab results on a local server, not field data.
