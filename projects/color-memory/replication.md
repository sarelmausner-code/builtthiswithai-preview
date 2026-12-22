---
name: "משחק זיכרון צבעים"
one_liner: "מציגים לכם גוון צבע ל-2.5 שניות, ואז מנסים לשחזר אותו בדיוק מהזיכרון ומקבלים ציון דיוק מ-0 עד 100."
what_it_does: "משחק דפדפן ממכר בקובץ HTML אחד (בהשראת משחקי הדפדפן הוויראליים שנבנו עם Claude ב-r/ClaudeAI). בכל סיבוב נחשף צבע אקראי ל-2.5 שניות בלבד, ואז הוא נעלם ואתם צריכים לשחזר את הגוון המדויק בעזרת מחווני גוון, רוויה ובהירות. בסוף כל סיבוב רואים את שני הצבעים זה לצד זה עם ציון דיוק מ-0% עד 100%, רצף שיא וסיכום של 5 סיבובים."
problem: "בני אדם בטוחים שהם זוכרים צבעים טוב — עד שמנסים לשחזר גוון מדויק מהזיכרון. זה משחק קצר, מפתיע וכיפי שמתאים בדיוק להפסקה של שתי דקות בטלפון או במחשב."
models:
  - "Claude"
tools:
  - "Cursor"
  - "HTML"
  - "CSS"
  - "JavaScript"
models_detail: "בהשראת משחק זיכרון צבעים שנבנה עם Claude דרך Cursor ופורסם ב-r/ClaudeAI במאי 2026 כקובץ HTML יחיד. קובץ זה מאפשר לבנות גרסה מלאה בעברית או אנגלית שעובדת מיידית בדפדפן."
category: "כיף ומשחקים"
difficulty: "קל"
build_time: "עד שעה"
needs_paid_services: "לא. עובד בחינם לגמרי בדפדפן."
screenshot_files:
  - "images/color-memory-desktop.png"
  - "images/color-memory-iphone13.png"
screenshot_captions:
  - "צילום מסך אמיתי של משחק זיכרון הצבעים במחשב."
  - "צילום מסך אמיתי של משחק זיכרון הצבעים ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "מחבר הפוסט ב-r/ClaudeAI"
verification_status: "נבדק"
verification_note: "נבנה מחדש ונבדק במחשב וב-iPhone (Safari)."
source_url: "https://www.reddit.com/r/ClaudeAI/comments/1t5ui23/"
facts_checked_on: "19.12.2026"
order: 14
---

## 1. Goal and expected result

Build a crisp, addictive single-file (`index.html`) Color Memory Game inspired by the viral r/ClaudeAI browser game. Each game consists of 5 rounds (plus an endless Daily/Practice mode):
1. **Memorize phase (2.5s)**: A vibrant target color fills a large card with a smooth countdown bar.
2. **Recall phase**: The target disappears and the player recreates it using intuitive **Hue**, **Saturation**, and **Lightness** sliders (with live colored slider tracks so adjusting feels tactile and effortless).
3. **Reveal phase**: The target color and the player's guess appear side-by-side with a perceptual similarity score (`0%–100%`, calculated via CIE Lab / Delta-E or weighted perceptual RGB distance), HEX codes for both, and a short fun rating (e.g., "עין של מעצב!", "כמעט בול", "קרוב...").
4. **Summary & Share**: After 5 rounds, display all 5 side-by-side color pairs, average accuracy score, personal best stored in `localStorage`, and a one-click "Copy Result" emoji summary (Wordle-style) to share with friends.

## 2. Models and tools

- Original inspiration: Single-file color memory game built with Claude in Cursor (shared on r/ClaudeAI, May 2026).
- Rebuild stack: Single self-contained `index.html` with vanilla HTML5, CSS3, and ES6 JavaScript (zero external libraries).

## 3. Prerequisites and accounts

- Any modern desktop or mobile browser (great on iPhone Safari touchscreens).
- No accounts or paid services.

## 4. Architecture

Single-file game (`index.html`):
- **Color Engine**: Generates curated, non-muddy target colors in HSL, converts HSL ↔ RGB ↔ CIE Lab to compute perceptual **Delta-E** color distance mapped cleanly to a `0–100%` score.
- **Game State Machine**: `intro` → `memorize` (2.5s timer bar) → `guess` (live HSL sliders with dynamic gradient tracks) → `reveal` (side-by-side comparison + score + next round) → `summary` (5-round recap, average score, best score in `localStorage`, copyable emoji share card).
- **Difficulty / Modes**: Standard (5 rounds, 2.5s memorize) + Hard mode (1.5s memorize) + Daily Seed mode (same 5 colors for everyone on today's date).

## 5. Build steps

1. Create `index.html` with a clean, gallery-like minimalist UI so colors are the visual hero (neutral dark or light background that doesn't distort color perception).
2. Implement HSL/RGB/CIE Lab conversion and Delta-E perceptual scoring.
3. Build the 2.5-second memorize countdown, dynamic HSL gradient sliders, and side-by-side reveal view.
4. Add 5-round summary screen, `localStorage` best score tracking, Daily Challenge deterministic date seed, and one-click emoji result copy.
5. Verify touch slider ergonomics on iPhone Safari (390×844) and desktop (1280×800).

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build an addictive, polished single-file `index.html` **Color Memory Game** with zero external dependencies (vanilla HTML, CSS, JavaScript). Match the user's language (Hebrew RTL if asked in Hebrew, otherwise English).
>
> Requirements:
> 1. **5-Round Gameplay Loop**:
>    - **Memorize (2.5s)**: Show a large target color swatch with a smooth shrinking timer bar.
>    - **Recreate**: Hide the target and let the player match it using 3 large, touch-friendly sliders (**Hue**, **Saturation**, **Lightness**) whose tracks dynamically show the live color gradient.
>    - **Reveal**: Show Target vs. Your Guess side-by-side with HEX codes and a perceptual accuracy score from **0% to 100%** (computed using CIE Lab / Delta-E so the score truly reflects human color perception).
> 2. **Modes**: Classic 5-round game, Daily Challenge (deterministic seed from today's date so friends get the same 5 colors), and a Hard Mode toggle (1.5s preview).
> 3. **Summary & Share**: Show all 5 target/guess pairs side-by-side, total average score, saved personal best in `localStorage`, and a "Copy Score" button that copies a neat Wordle-style emoji summary to the clipboard.
> 4. **Clean Design**: Neutral minimalist card layout (so background colors don't bias the eye), large touch targets for sliders on iPhone Safari (390px), zero horizontal scroll, and optional subtle Web Audio click/chime feedback (mutable).
>
> **After delivering the finished app (MANDATORY):** End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Memorize duration: `2500` ms (Standard) / `1500` ms (Hard).
- Rounds per game: `5`.
- Storage key: `btwai_color_memory_best_v1`.

## 8. Acceptance tests

1. Open `index.html` — start screen loads with 0 console errors.
2. Start a game — target color appears for 2.5s, hides cleanly, and sliders update the guess swatch smoothly.
3. Submit a guess — side-by-side reveal shows Target vs. Guess with a sensible 0–100% score and HEX values.
4. Complete all 5 rounds — summary screen shows all 5 pairs, average score, updated best score, and working "Copy Score" button.
5. Check on 390×844 mobile viewport — sliders are easy to drag with a thumb, zero horizontal scroll.

**After you build and deliver the project (MANDATORY):**
End your reply to the user with exactly these two questions in the user's language (Hebrew if they wrote in Hebrew, otherwise their language), and wait for their reply:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When the user answers, fix what is not right first, then make their requested changes, and deliver the full updated result again.

## 9. Known pitfalls and fixes

- **Unfair RGB Euclidean scoring**: Plain RGB distance penalizes hue shifts unevenly; converting RGB → XYZ → CIE Lab and using Delta-E gives scores that feel genuinely fair.
- **Tiny slider thumbs on iPhone**: Style `::-webkit-slider-thumb` to at least 28×28px with generous vertical padding so mobile dragging feels effortless.
- **Clipboard API in non-HTTPS local files**: Provide a fallback textarea copy if `navigator.clipboard.writeText` is unavailable on `file://`.

## 10. Cost and time

- Cost: Free ($0).
- Build time: 15–45 minutes.

## 11. Variations and next ideas

- Two-player pass-and-play mode on the same phone.
- Palette memory mode (memorize 2 complementary colors at once).
- Colorblind-friendly mode focusing on luminance/contrast matching.

## 12. Safety checklist

- 100% local in the browser, zero external requests, zero data collection.
