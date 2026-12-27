# Animation and logo asset mapping (redesign branch)

Status of the official animation library: the files that hold the animations (Signature Reveal MP4, SVG and Lottie loaders, icon loop, animated favicons) sit in archive parts 01, 03, 04, 05, 06, 15 and 20. They were not available in this session. The uploaded add-on and update archives hold only snippets, notes and reports. Nothing below pretends otherwise.

| Location | Asset used now | Official animation intended | Status |
|---|---|---|---|
| Intro, phase 1 | Official dark-background logo (PNG supplied by Omar, converted losslessly to WebP, 720x90, not resized) revealed with a CSS mask | 16x9 / 1x1 / 9x16 Signature Logo Reveal (03_LOGO_REVEALS) | Slot only. Not activated, files missing. |
| Intro, phases 2 and 3 | Live text (Manrope): OMAR OSAMA letters, then the headline | none | Implemented |
| Intro, phase 4 | The same logo travels to the header position, then the header logo appears | none | Implemented |
| Header | Official primary light logo, static | none (brief: static) | Implemented |
| Footer | Official dark-background logo, static | none | Implemented |
| Hero | Official Brand Icon (transparent PNG, tight crop of empty margin, native size) with a small pointer parallax on fine-pointer devices | Icon loop WebM (02_BRAND_ICON/Seamless_Loop) | Static now. Loop not activated, files missing. |
| Loading state | None needed. The intro is the loading moment | 09_WEBSITE_ANIMATIONS SVG loader | Not activated |
| Favicons | Existing static favicons | 10_FAVICON | Unchanged |

To activate the official reveal later: upload the extracted 25-file ZIP, verify SHA-256, then add the correct aspect-ratio MP4 as phase 1 with the static final-frame PNG as poster and reduced-motion fallback.

Not used: Gmail profile loop (not a website intro, per the brief rules). No logo was recolored, stretched or redrawn.

Brand notes: logo hierarchy follows the 2.0 guidelines (icon + divider + name is Primary), as chosen by Omar. Lora is not used.
