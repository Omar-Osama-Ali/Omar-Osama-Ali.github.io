# Website architecture
Static multi-page site on GitHub Pages. Clean directory routes: each route is a folder with an index.html, so direct links and refresh work without rewrites.

| Route | Purpose |
|---|---|
| / | Personal introduction only: centered name, short description, two actions (About me, Get in touch), then areas, approach, tools, a quiet "Projects I Have Built" link and a contact prompt. No project names, thumbnails or cards. |
| /about/ | Background and interests |
| /what-i-do/ | Five areas with evidence levels |
| /approach/ | Seven principles |
| /portfolio/ | "Projects I have built": an index and six identical cards in fixed order |
| /portfolio/{bio-community, bustan-al-daad, flagverse, local-chess, ahmed-myriam, elsayed-ellakka}/ | Case studies, same order as the portfolio |
| /contact/ | Phone, WhatsApp, email, LinkedIn and GitHub as large tappable rows |
| /links/ | Served by the separate Omar-Osama-Ali/links repository, which overrides the links/ folder here |
| /404.html, /401.html | Custom error pages in the shared layout (noindex) |
| /privacy.html, /terms.html, /cookies.html, /refund.html | Policy pages, same URLs as before, rewritten to match this site (no analytics, no cookies, one session-storage flag for the intro, self-hosted fonts) |
| /now/ | Not built: there is no supplied information about current learning to support it |

Navigation: Home, About, What I Do, Approach, Portfolio, Contact (primary action). The menu collapses below 60rem. The footer is compact: Home, About, Portfolio, Contact, LinkedIn, GitHub, plus a small policy link row.

## Brand assets
`assets/brand/logo/` (header and footer logos), `assets/brand/favicon/` (16 and 32px PNG), `favicon.ico` and `apple-touch-icon.png` at the root, originals in `_src/brand-originals/`.

## Portfolio rules
Order is fixed: Bio Community, Bustan Al-Daad, FLAGVERSE, Local Chess, Ahmed & Myriam, ElSayed Ellakka. Every card has the same size, 16:10 image crop, type and link set. The primary heading is a descriptive title (for example Educational Biology Platform) and the project name is a secondary label. Case studies follow one structure: category, descriptive title, project name, overview, purpose, main features, contribution, technologies, visual evidence, live and source links, verification notes, related projects.
Decision: a small Python generator (no dependencies) was chosen over a framework. It produces plain HTML from JSON data, which keeps pages crawlable, removes duplicated header/footer markup and needs no build service on GitHub Pages.
