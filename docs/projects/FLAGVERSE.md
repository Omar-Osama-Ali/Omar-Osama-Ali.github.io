# Browser-Based Flag Guessing Game: FLAGVERSE

- Category: Browser game
- Status: Live. Reported as live and playable. Repository last updated September 2026.
- Live URL: https://omar-osama-ali.github.io/Game/
- Repository: https://github.com/Omar-Osama-Ali/Game
- Case study page: https://omar-osama-ali.github.io/portfolio/flagverse/
- Brand colors of the project (from its own code): #0A0A0B, #D8AD55, #F2EFE9

## Description
A mobile-first geography game built in plain JavaScript, where players identify country flags and test what they know about the world.

## Purpose
To make learning world geography quick and playable on a phone: short rounds, immediate feedback and visible progress.

## Overview
FLAGVERSE opens on a simple home screen with one dominant Play action, a way to choose a mode and a map to explore. Rounds draw randomized questions from a country database, validate each answer and give feedback through score and streak tracking. The dark interface with a single warm accent is the game's own identity.

## Reported contribution (owner-reported)
- Game concept and design
- Front-end development
- Game logic
- Interface design
- State management
- User feedback

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript
- D3 and TopoJSON (map)
- GitHub Pages

## Features
- Dynamic flag presentation with randomized multiple-choice questions
- Answer validation with score, streak and progress feedback
- More than flags: the repository also describes capitals, continents, borders and an interactive map
- A country database that covers 195 entries, with difficulty levels
- Saved progress and settings in the browser, with no account
- Responsive layout with a bottom navigation bar on phones

## Visual and functional details
- The code is split into focused modules for game state, scoring, question generation, the map, storage and the interface, and there is no build step.
- Scoring takes streaks, speed and difficulty into account.
- Progress is stored only in the browser through localStorage. Flag images and map data load from public content delivery services.

## Verification
Reported by Omar:
- Role and contribution list
- Live and playable status

Seen in the code or on screen (repository cloned and inspected 2026-12-13):
- Modules for game, scoring, questions, map, storage and UI
- A 195-entry country database
- D3 and TopoJSON map code
- localStorage progress

Not confirmed (do not state as fact):
- Features beyond flags are described in the repository README but were not played through for this site
- Multiplayer or leaderboard features are not claimed

## Screenshots
- /assets/img/projects/flagverse/mobile.webp: FLAGVERSE home screen on a phone: a dark interface with the headline Test your knowledge of the world, a large gold Play Now button, mode and map buttons, and a bottom navigation bar.
- /assets/img/projects/flagverse/quiz-mobile.webp: A FLAGVERSE question screen on a phone with four answer options, a question counter and a timer. The flag image is absent in this capture.
- /assets/img/projects/flagverse/desktop.webp: FLAGVERSE home screen on a desktop-width window.
Screenshots are real captures of the repository code served locally. Third-party fonts and CDN assets were blocked in the capture environment, so fonts and some images may differ from the live site.

## Related documentation
- [AI_PROJECT_INDEX.md](../AI_PROJECT_INDEX.md)
- [AI_CONTEXT.md](../AI_CONTEXT.md)
