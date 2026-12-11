# Website architecture
Static multi-page site on GitHub Pages. Clean directory routes: each route is a folder with an index.html, so direct links and refresh work without rewrites.

| Route | Purpose |
|---|---|
| / | Introduction, areas, selected work, approach, tools, contact |
| /about/ | Background and interests |
| /what-i-do/ | Five areas with evidence levels |
| /approach/ | Seven principles |
| /portfolio/ | Index and six project tiles |
| /portfolio/{elsayed-ellakka, bio-community, flagverse, bustan-al-daad, local-chess, ahmed-myriam}/ | Case studies |
| /contact/ | Public contact routes |
| /404.html | Custom not-found page (noindex) |
| /now/ | Not built: there is no supplied information about current learning to support it |

Navigation: Home, About, What I Do, Portfolio, Contact (primary action). Footer repeats site, portfolio and external links.
Decision: a small Python generator (no dependencies) was chosen over a framework. It produces plain HTML from JSON data, which keeps pages crawlable, removes duplicated header/footer markup and needs no build service on GitHub Pages.
