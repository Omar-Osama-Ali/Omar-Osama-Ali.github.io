# Local Two-Player Chess Game: Local Chess

- Category: Browser game
- Status: Live. Reported as completed. Repository last updated September 2026.
- Live URL: https://omar-osama-ali.github.io/Chess/
- Repository: https://github.com/Omar-Osama-Ali/Chess
- Case study page: https://omar-osama-ali.github.io/portfolio/local-chess/
- Brand colors of the project (from its own code): #0E0E0C, #C9A24B, #E8DFC9

## Description
A two-player chess game for one device. You set up the board, hand over the screen and play, with no accounts and no connection to an opponent required.

## Purpose
To provide a simple pass-and-play chess board that works anywhere a browser does, without sign-up or an online opponent.

## Overview
Local Chess opens with a plain statement of what it is: two players, one board. A setup screen lets players enter optional names and choose a board theme, a piece set and a time control before the game starts. The whole game is a single self-contained HTML file.

## Reported contribution (owner-reported)
- Front-end development
- Board rendering
- Move validation
- Turn management
- Interface and board styling

## Technologies
- HTML5
- CSS3
- JavaScript
- GitHub Pages

## Features
- Chessboard interface with turn switching
- Move validation and move highlighting
- Check and checkmate detection (checkmate confirmed in a test game), plus draw handling
- The code also contains logic for castling, en passant, promotion, stalemate, insufficient material and repetition
- Six board themes and five piece sets
- Optional time controls and optional player names
- Responsive layout

## Visual and functional details
- Everything lives in one index.html file of about 70 KB, with inline CSS and JavaScript and no external game dependencies.
- An automatic pass-and-play option rotates the board after each move, so each player sees it from their own side.
- The interface is dark and quiet, so the board is the only strong visual element.

## Verification
Reported by Omar:
- Role and contribution list
- Completed status
- Check, checkmate and draw detection

Seen in the code or on screen (repository cloned and inspected 2026-12-13):
- Single index.html file
- Code for castling, en passant, promotion, stalemate, insufficient material and repetition
- Board theme, piece set and time control setup screen
- Played through in a browser on 2026-12-11: a fool's mate sequence ended with check and then a checkmate result screen

Not confirmed (do not state as fact):
- Draw rules, castling, en passant and promotion exist in the code but were not play-tested
- No computer opponent, online play or advanced features are claimed

## Screenshots
- /assets/img/projects/local-chess/desktop.webp: Local Chess landing screen: a small checkered board above the headline Two players. One board. and a gold Play local chess button on a near-black background.
- /assets/img/projects/local-chess/setup.webp: Local Chess game setup screen listing optional player names, six board themes, five piece sets and time control options.
Screenshots are real captures of the repository code served locally. Third-party fonts and CDN assets were blocked in the capture environment, so fonts and some images may differ from the live site.

## Related documentation
- [AI_PROJECT_INDEX.md](../AI_PROJECT_INDEX.md)
- [AI_CONTEXT.md](../AI_CONTEXT.md)
