# Animation and logo asset mapping (redesign branch)

Source: the 20 official archive parts (see `ANIMATION_INVENTORY.md`). All files were verified by SHA-256 against the library manifest before use. Files are copied unchanged: no re-encode, no crop, no recolor.

| Location | File used | Why | Behavior |
|---|---|---|---|
| Homepage intro, landscape | `03_LOGO_REVEALS/.../Omar_Osama_Signature_Reveal_16x9.mp4` (1920x1080, 3.0 s, 93 KB) | Official Signature Reveal of the primary lockup (icon, divider, name) on Warm Ivory | Plays once per browsing session, muted, `object-fit: contain` so nothing is cropped or stretched |
| Homepage intro, portrait | `Omar_Osama_Signature_Reveal_9x16.mp4` (1080x1920, 3.0 s, 104 KB) | Same animation composed for phones held upright | Chosen by `(orientation: portrait)` |
| Intro fallback | `..._16x9_Final_Frame.png` and `..._9x16_Final_Frame.png`, converted losslessly to WebP | Official final frames | Shown for 1.3 s if the video cannot start or fails |
| Hero icon | `02_BRAND_ICON/Seamless_Loop/Transparent/Omar_Osama_Brand_Icon_Loop_512px_Transparent.webm` (512x512, 4 s, 207 KB) | Official subtle icon loop; same artwork as the static icon | Layered over the static icon, plays twice then rests on its first frame, only after the intro, never in Safari or iOS, never with reduced motion |
| Header | `Omar_Osama_primary` light logo, static | Brief: keep header readable and professional | Static |
| Footer | Dark-background logo, static | Same | Static |
| Favicons | `10_FAVICON/Static/`: 16, 32, 192, 512 PNG, `favicon.ico`, `apple-touch-icon.png` | Official static set | Replaced the earlier ones. `site.webmanifest` rewritten to use them |

## Considered and not used
| Asset | Reason |
|---|---|
| Website loader (SVG, Lottie, GIF) | The reveal already is the first-visit moment. A loader before it would add a second screen. |
| Animated favicon GIF | Firefox only, and a moving tab icon distracts. Static stays primary. |
| Signature Reveal 1x1, transparent MOV files | Not web formats (very large, not decodable in browsers). |
| Brand icon sting, combination mark, wordmark, secondary, compact, monochrome, reversed, social, outro, watermark, Gmail loop | Made for video, presentations and social. Using them on the site would add motion without purpose. |
| Icon loop 1080px, MP4 and GIF loops | Larger than needed. The transparent MP4 variants have a solid background that does not match the hero panel. |

## Compatibility notes
- MP4 (H.264) plays in every current browser. The reveal needs no transparency.
- The icon loop uses VP9 with alpha: Chrome, Edge, Firefox and Android Chrome. Safari and iOS keep the static icon (published reports say VP9 transparency is not supported there). This is not tested on those devices.
- Official brand note: the guidelines name icon + divider + name as the Primary Logo, which is what the reveal shows.
