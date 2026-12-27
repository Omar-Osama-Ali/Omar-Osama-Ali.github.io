# Inventory of the 20 animation archives

All 20 ZIP files opened without errors. 335 files extracted, 738 MB. Every one of the 348 files the library manifest lists from the parts was found and its SHA-256 matched. No corrupted media: all 172 video, GIF and WebM files and all Lottie files probed cleanly. The full per-file list (format, size, dimensions, duration, SHA-256, purpose, placement) is in `animation-inventory.csv`.

## Per archive

| Part | Files | Size | Formats |
|---|---|---|---|
| Part 01 | 20 | 27.7 MB | csv 1, md 7, mov 2, mp4 3, png 7 |
| Part 02 | 8 | 30.6 MB | gif 1, md 1, mov 2, mp4 3, png 1 |
| Part 03 | 8 | 36.4 MB | mov 3, mp4 3, png 2 |
| Part 04 | 7 | 33.3 MB | gif 3, md 1, mov 1, png 1, webm 1 |
| Part 05 | 3 | 34.7 MB | mov 2, webm 1 |
| Part 06 | 8 | 28.6 MB | md 1, mov 2, mp4 3, png 1, webm 1 |
| Part 07 | 11 | 34.1 MB | md 1, mov 3, mp4 3, png 4 |
| Part 08 | 3 | 30.2 MB | mov 2, png 1 |
| Part 09 | 7 | 28.2 MB | gif 1, md 1, mov 2, mp4 3 |
| Part 10 | 26 | 40.3 MB | gif 4, mov 5, mp4 7, png 10 |
| Part 11 | 26 | 43.8 MB | gif 3, md 2, mov 6, mp4 8, png 7 |
| Part 12 | 8 | 43.8 MB | mov 7, png 1 |
| Part 13 | 10 | 46.0 MB | mov 8, png 2 |
| Part 14 | 10 | 44.7 MB | mov 8, png 2 |
| Part 15 | 59 | 39.4 MB | gif 7, html 2, ico 1, json 2, md 3, mov 5, mp4 11, png 25, svg 2, webmanifest 1 |
| Part 16 | 6 | 41.6 MB | mov 6 |
| Part 17 | 6 | 46.7 MB | mov 6 |
| Part 18 | 13 | 48.6 MB | mov 7, mp4 2, png 4 |
| Part 19 | 37 | 46.1 MB | mov 8, mp4 8, png 21 |
| Part 20 | 59 | 46.9 MB | jpg 1, json 1, md 9, mov 6, mp4 5, pdf 1, png 23, py 13 |

## Extra files not in the library manifest
- Part 04 and Part 05 each hold one MOV half (`Half_1_of_2`, `Half_2_of_2`) of the 1080px transparent icon loop. Together they rebuild one file. Not used on the web.
- Part 01 holds five older documentation files from the earlier motion package, and Part 15 an older loader snippet. Reference only.

## Duplicates
9 files appear more than once with identical content (for example final-frame PNGs repeated in several folders). No conflicting versions were found: files that share a name share content. Duplicates were used once.

## What each folder is for

| Folder | Content | Website decision |
|---|---|---|
| 01_SIGNATURE_LOGO | Original logo PNGs (13) plus tokens | Source artwork. Header and footer already use these. |
| 03_LOGO_REVEALS | Signature Logo Reveal, primary lockup, 3.0 s | USED: homepage intro (16x9 and 9x16 MP4, final frames as fallback). 1x1, MOV: not used on web. |
| 02_BRAND_ICON | Brand icon sting (2.2 s) and 4 s seamless loop | USED: hero icon loop (512 transparent WebM). Others not used. |
| 04_LOGO_OUTROS | Logo outro, video end card | Not used (video use only). |
| 05_WORDMARK | Wordmark reveal | Not used. |
| 06_COMBINATION_MARK | Combination mark animation, presentations | Not used (intro uses the Signature Reveal). |
| 07_SECONDARY_AND_COMPACT | Secondary and compact logo animations | Not used. |
| 08_SOCIAL_MEDIA | Social intro, outro, icon reveal, static hold | Not used (social video). |
| 09_WEBSITE_ANIMATIONS | Website loader (SVG, Lottie, GIF) | Not used: the intro covers the loading moment, a loader would add a second screen. |
| 10_FAVICON | Static and animated favicons | USED: static favicons, apple-touch icon, ICO. Animated GIF favicon not used (Firefox only). |
| 11_WATERMARK | Video watermark | Not used (video use only). |
| 12_MONOCHROME_AND_REVERSED | Signature Motion on monochrome and reversed logos | Not used. |
| 13_GMAIL_PROFILE | Gmail avatar loop | Not used (not a website intro). |
| 19_PREVIEWS | Storyboards and previews | Reference only. |
| 18_EDITABLE_SOURCE_FILES | Python source and notes | Reference only. |
| 20_DOCUMENTATION_AND_REPORTS | Documentation | Reference only. |
| OMAR_OSAMA_COMPLETE_MOTION_IDENTITY_SYSTEM | Package documentation, loader snippet, two MOV halves of the 1080px icon loop | Reference only. The two MOV halves rebuild one 1080px transparent MOV. |
