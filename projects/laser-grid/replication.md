---
name: "Laser Grid — משחק חשיבה של לייזרים, מראות ופורטלים"
one_liner: "משחק פאזל בדפדפן שבו מכוונים קרני לייזר למטרות באמצעות מראות, מפצלי קרן ופורטלים, כולל אתגרים יומיים."
what_it_does: "משחק חשיבה בדפדפן (במחשב ובנייד) שפרסם tommygamedev ב-Show HN. בכל שלב מסובבים מראות, מפצלי קרן ופורטלים כדי להוביל קרן לייזר לכל המטרות ולהשתמש בכל החלקים על הלוח כדי להשיג 3 כוכבים. כולל שלבי היכרות ואתגר יומי ב-3 מצבים (רגיל, מהירות ו-Hardcore). גרסת הבנייה מחדש עובדת בחינם לגמרי בדפדפן עם גרפיקת SVG/Canvas וצלילי Web Audio."
problem: "משחק חשיבה קצר ונקי שאפשר לשחק ישר בדפדפן ובנייד בלי התקנה, ובמקביל דוגמה מעולה לבניית משחק פאזל שלם עם מחולל שלבים."
models:
  - "Claude"
tools:
  - "Claude Code"
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "Web Audio API"
models_detail: "בפוסט ב-Show HN (11.12.2026) היוצר ציין שהקוד נכתב ב-Claude Code (גרסת המודל לא צוינה). במקור הוא השתמש גם ב-ChatGPT Image Generator לאיורים, ElevenLabs לסאונד ו-Google Flow Music למוזיקה; קובץ הבנייה מחדש כאן בונה את המשחק המלא בחינם עם גרפיקת SVG/Canvas וצלילי Web Audio API ב-0 ש״ח."
category: "כיף ומשחקים"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. גרסת הבנייה מחדש רצה בחינם לגמרי בדפדפן, בלי מפתחות API ובלי כלים בתשלום."
screenshot_files:
  - "images/laser-grid-desktop-level1.png"
  - "images/laser-grid-iphone13-level1.png"
screenshot_captions:
  - "צילום מסך אמיתי של Laser Grid שנבנה מהפרומפט במחשב (שלב 1)."
  - "צילום מסך אמיתי של Laser Grid ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "tommygamedev"
link_website: "https://lasergrid.app/"
verification_status: "נבדק"
verification_note: "נבנה מחדש ונבדק במחשב וב-iPhone (Safari), בחינם, ללא סודות או מפתחות."
source_url: "https://news.ycombinator.com/item?id=50854572"
source_home: "https://lasergrid.app/"
facts_checked_on: "17.12.2026"
order: 10
---

## 1. Goal and expected result

Build a free, standalone browser logic puzzle game inspired by Laser Grid (`https://lasergrid.app/`). Players rotate mirrors, beam splitters, and portals on a grid to guide laser beams to every target crystal. Completing a level while routing the beam through all movable pieces awards full stars. Includes a curated progression of handcrafted/verified solvable levels plus a seeded **Daily Puzzle** with **Standard**, **Speed** (timed), and **Hardcore** (simplified compared to the original game: the laser emitter starts disabled until you test-fire, without hiding the emitter's initial direction) modes.

Success means a crisp, zero-cost HTML/CSS/JS game served locally that plays smoothly with mouse clicks on desktop (16:9) and touch taps on mobile (iPhone Safari, 390×844), with zero paid APIs or external asset dependencies.

## 2. Models and tools

- Original creator stack (from Show HN, 11 Dec 2026): Code written with Claude Code (model version not stated); original artwork used ChatGPT Image Generator, sound effects used ElevenLabs, and music used Google Flow Music.
- Rebuild stack (100% free): Plain HTML5, CSS3, vanilla JavaScript, SVG/Canvas rendering for glowing laser beams and pieces, and synthesized Web Audio API sound effects (with mute toggle).

## 3. Prerequisites and accounts

- Python 3 (for local static server) or any static server.
- Modern browser (desktop Chrome/Safari and mobile iPhone Safari).
- No accounts, no API keys, no paid image/audio services.

## 4. Architecture

Client-side game engine and UI with deterministic ray-tracing and local progress saving:

```
laser-grid-app/
  index.html      Game shell, level selector, daily puzzle tabs, win modal, controls
  styles.css      Dark jewel-toned responsive board layout (desktop + mobile touch)
  game.js         Grid ray-tracer (lasers, mirrors, splitters, portals), 12+ verified solvable levels, seeded Daily Puzzle generator, Web Audio synthesizer, localStorage stats
```

## 5. Build steps

Step 1. Goal: create a clean working directory.
Command:

```bash
mkdir -p laser-grid-app && cd laser-grid-app
```

Expected result: empty directory `laser-grid-app`.

Step 2. Goal: generate `index.html`, `styles.css`, and `game.js` using the prompt in Section 6.
Run the prompt in Section 6 with your AI coding assistant so it writes all three files inside `laser-grid-app/`.
Expected result: `index.html`, `styles.css`, and `game.js` exist with zero external dependencies.

Step 3. Goal: serve the game locally and play-test.
Command:

```bash
python3 -m http.server 8103
```

Expected result: `http://localhost:8103` returns HTTP 200 with zero console errors.

Step 4. Goal: check with the user right after building and improve the result from their answers.
Rule for the assistant: right after building and verifying the project, ask the user exactly these two questions, in the user's language, and nothing else:
1. Does it work? If not, write what is not right.
2. What would you like to add or change so it fits you?
In Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?"
When the user answers, fix what is not right first, then make their changes, and give the full updated result again.
Expected result: the user receives the working project followed immediately by those two questions, and any fixes or changes are applied in the next reply.

## 6. Key prompts and instruction files

Paste this prompt into your AI coding assistant inside `laser-grid-app/`:

> Build a polished, 100% client-side browser logic puzzle game called "Laser Grid" using plain HTML, CSS, and vanilla JavaScript (`index.html`, `styles.css`, `game.js`) with zero external libraries or paid APIs.
>
> Requirements:
> 1. **Core mechanics:** A grid board (4×4 up to 6×6) containing:
>    - Laser emitters (pointing N/E/S/W)
>    - Rotatable 45° mirrors (`/` and `\`) — tap/click to rotate 90°
>    - Beam splitters (splits beam perpendicular + straight)
>    - Paired portals (beam enters portal A and exits portal B in the same direction)
>    - Target crystals (light up when hit by a laser) and walls
>    - Infinite-loop guard in the ray-tracer so beams bouncing between portals/mirrors never hang the browser.
> 2. **Star & win rules:** Lighting all target crystals completes the level; routing a laser through every interactive mirror/splitter on the board awards all 3 stars.
> 3. **Levels:** Include at least 12 verified solvable levels that progressively introduce mirrors, splitters, and portals. Every level must be verified solvable by a small self-check function on startup (or designed with a known valid rotation solution) so no broken levels exist.
> 4. **Daily Puzzle:** Include a Daily tab with a date-seeded solvable puzzle and 3 modes: Standard, Speed (live timer that stops on 3-star solve), and Hardcore (simplified version compared to the original: laser starts disabled/off until the user clicks "Fire Laser" to test their mirror setup).
> 5. **Visuals & audio:** Render crisp glowing SVG/Canvas laser beams over a dark atmospheric grid, add subtle Web Audio API click/chime sounds with a Mute button, and save completed levels and best Speed time in `localStorage`.
> 6. **Responsive:** Must fit cleanly on desktop (1280×800) and mobile iPhone Safari (390×844) with zero horizontal scroll, large touchable grid tiles, and visible Retry / Levels / Daily controls.
> 7. **After building:** Right after building and verifying the app, end your reply with exactly these two questions in the user's language (in Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?") and nothing else. When the user answers, fix what is not right first, then make their changes, and return the full updated result again.

## 7. Configuration and placeholders

No API keys, secrets, or environment variables are needed.

| Setting | Default | Description |
| --- | --- | --- |
| Local port | `8103` | Port for `python3 -m http.server` |
| `localStorage` key | `laser_grid_progress` | Stores solved levels, stars, and daily speed record |

## 8. Acceptance tests

1. **Page load:** Open `http://localhost:8103` — HTTP 200, zero console errors, Level 1 board renders with a visible glowing laser beam.
2. **Interaction & solve:** Click/tap a mirror on Level 1 to rotate it and guide the laser to the target crystal — verify the beam path updates immediately and the level completion overlay appears with stars.
3. **Mechanics check:** Open a level with a beam splitter and a level with portals — verify beams split and teleport accurately without browser freeze.
4. **Daily modes:** Switch to Daily Puzzle, test Standard, Speed (timer starts and runs), and Hardcore (laser starts disabled until test-fired).
5. **Responsive check:** Test at desktop (`1280×800`) and mobile (`390×844` iPhone Safari viewport) — verify the whole board and controls fit cleanly with no horizontal overflow.

## 9. Known pitfalls and fixes

- **Infinite beam loops with portals/mirrors:** Track visited `(row, col, direction)` states per ray segment in a `Set` and stop tracing if a state repeats.
- **Unwinnable procedural daily levels:** Generate daily puzzles by placing a valid laser path first (working forward from emitter through mirrors/splitters/portals to targets), then randomly rotating the movable pieces so solvability is 100% guaranteed.

## 10. Cost and time

- **Runtime cost:** $0 (100% static client-side, SVG/Canvas + Web Audio API).
- **Original build time:** Exact hours not stated (creator wrote on Show HN that it was a hobby project built while on paternity leave).
- **Rebuild time with this prompt:** Up to a few hours including playtesting and polish (initial playable version in ~15–30 minutes).

## 11. Variations and next ideas

- Add colored lasers and color-mixing targets (red + blue = magenta).
- Add a Wordle-style emoji share button for Daily Puzzle results.

## 12. Safety checklist

- No API keys, tokens, or personal credentials anywhere in the code.
- No telemetry, tracking, or external network requests; progress stays in `localStorage`.
- Original game concept credited to `tommygamedev` (`https://lasergrid.app/`).
