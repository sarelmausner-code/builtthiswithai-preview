---
name: "Flour Hour — מתכנן זמנים לאפיית לחם ומחמצת"
one_liner: "בוחרים מתכון ללחם או מחמצת ומקבלים לו״ז מדויק לכל שלב, קדימה משעת התחלה או אחורה משעת האפייה."
what_it_does: "אפליקציית ווב חינמית של Yanina Trekhleb (במקור 22 מתכוני אפייה כמו מחמצת קלאסית, פוקצ׳ה, בייגל, קרואסון ובריוש). בוחרים מתכון, מגדירים שעת התחלה או שעה שבה רוצים שהלחם יהיה מוכן, והאפליקציה מחשבת כל שלב עם שעה מדויקת, משך זמן ורשימת מרכיבים. גרסת הבנייה מחדש כוללת לפחות 12 מתכונים מובנים ורצה מקומית בדפדפן בחינם לגמרי, במחשב ובנייד."
problem: "אפיית מחמצת נמשכת כ-20 שעות וכוללת הרבה שלבים. במקום לכוון עשרה שעונים מעוררים ולחשב בראש מתי להתחיל כדי לאכול בערב, הכלי מחשב את כל לוח הזמנים בלחיצה."
models:
  - "Claude"
tools:
  - "Claude Code"
  - "HTML"
  - "CSS"
  - "JavaScript"
models_detail: "היוצרת ציינה ב-Show HN שבנתה את האפליקציה בשיחה עם Claude Code (גרסת המודל לא צוינה). המקור נבנה ב-React + Vite ופורסם ב-GitHub Pages; קובץ זה מאפשר לבנות גרסה מלאה שעובדת מקומית בלי שום שרת או מפתח בתשלום."
category: "בית ומשפחה"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. עובד בחינם לגמרי בדפדפן, בלי מפתחות API ובלי שרת."
screenshot_files:
  - "images/flour-hour-desktop-ready.png"
  - "images/flour-hour-iphone13-ready.png"
screenshot_captions:
  - "צילום מסך אמיתי של Flour Hour שנבנה מהפרומפט במחשב (מצב Set Ready Time)."
  - "צילום מסך אמיתי של Flour Hour ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "full_name"
creator_name: "Yanina Trekhleb"
link_github: "https://github.com/YaninaTrekhleb/flour-hour"
link_website: "https://yaninatrekhleb.com/flour-hour/"
verification_status: "נבדק"
verification_note: "נבנה מחדש ונבדק במחשב וב-iPhone (Safari), בחינם, ללא סודות או מפתחות."
source_url: "https://news.ycombinator.com/item?id=46628132"
source_home: "https://yaninatrekhleb.com/flour-hour/"
facts_checked_on: "17.12.2026"
order: 8
---

## 1. Goal and expected result

Build a standalone, zero-cost bread and sourdough baking schedule planner web app inspired by Flour Hour (`https://yaninatrekhleb.com/flour-hour/`). The user picks a baking recipe from a built-in library (at least 12 diverse bread recipes including Classic Sourdough, Same-Day Sourdough, Focaccia, Bagels, Brioche, and Croissants), chooses either **Set Start Time** or **Set Ready Time** (working backwards), and immediately gets an exact timestamped step-by-step timeline with total duration, collapsible ingredients list, editable step durations, and ability to save custom recipes in `localStorage`.

Success means a clean, responsive static web app (`index.html` + `app.js` + `styles.css`, or single `index.html`) served over a local HTTP server that works smoothly on both desktop (16:9) and mobile (iPhone Safari, 390×844) with zero paid APIs or external accounts.

## 2. Models and tools

- Original creator stack (from Show HN, 2026): Claude Code (specific model version not stated), React + Vite, deployed on GitHub Pages.
- Rebuild stack (free, zero build-tool friction): Plain HTML5, CSS3, and vanilla JavaScript (ES6+), served via `python3 -m http.server`. No paid APIs, no external CDNs required.

## 3. Prerequisites and accounts

- Python 3 (for local static server) or any static file server.
- A modern browser (desktop Chrome/Safari and mobile iPhone Safari).
- No accounts, no API keys, no paid services.

## 4. Architecture

Single-page static client-side web application with zero backend:

```
flour-hour-app/
  index.html      Page structure, recipe selector, mode toggle, ingredients panel, timeline table
  styles.css      Warm bakery-inspired responsive styling (desktop + iPhone Safari mobile layout)
  app.js          Built-in recipe catalog, forward/backward timestamp calculator, step editor, localStorage persistence
```

## 5. Build steps

Step 1. Goal: create a clean working directory.
Command:

```bash
mkdir -p flour-hour-app && cd flour-hour-app
```

Expected result: empty directory `flour-hour-app`.

Step 2. Goal: generate `index.html`, `styles.css`, and `app.js` using the prompt in Section 6.
Run the prompt in Section 6 with your AI coding assistant so it writes all three files inside `flour-hour-app/`.
Expected result: `index.html`, `styles.css`, and `app.js` exist in `flour-hour-app/` with no external runtime dependencies.

Step 3. Goal: serve the app locally and open it in a browser.
Command:

```bash
python3 -m http.server 8101
```

Expected result: local server listens on `http://localhost:8101` and serves the app with HTTP 200 and zero console errors.

Step 4. Goal: check with the user right after building and improve the result from their answers.
Rule for the assistant: right after building and verifying the project, ask the user exactly these two questions, in the user's language, and nothing else:
1. Does it work? If not, write what is not right.
2. What would you like to add or change so it fits you?
In Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?"
When the user answers, fix what is not right first, then make their changes, and give the full updated result again.
Expected result: the user receives the working project followed immediately by those two questions, and any fixes or changes are applied in the next reply.

## 6. Key prompts and instruction files

Paste this prompt into your AI coding assistant inside `flour-hour-app/`:

> Build a clean, responsive, client-side bread baking timeline web app called "Flour Hour" using plain HTML, CSS, and vanilla JavaScript (`index.html`, `styles.css`, `app.js`), with zero external libraries or APIs.
>
> Requirements:
> 1. Include at least 12 realistic built-in baking recipes with real ingredients and timed steps (minutes): Classic Sourdough (~22 hr), Same-Day Sourdough, Overnight Focaccia, New York Bagels, Butter Croissants, Brioche, Ciabatta, Discard Pancakes, Country Rye, Pizza Dough, Cinnamon Rolls, and Sandwich Loaf.
> 2. Let the user pick a recipe from a dropdown, display total baking time (e.g., `Total time: 22 hr 35 min`), and toggle an expandable "Ingredients" section.
> 3. Provide two scheduling modes:
>    - **Set Start Time**: user picks a start time (default `08:00`) and every step shows its calculated clock time (handling multi-day rollover clearly, e.g., "Day 2 · 07:00").
>    - **Set Ready Time** (work backwards): user picks when they want the bread ready to eat, and the app calculates backwards when to start every step.
> 4. Display the timeline with Time, Step Name, Duration, and interactive Edit / Delete controls for each step, plus an "Add Step" button and "Save as New Recipe" button persisted in `localStorage`.
> 5. Style it cleanly with warm cream/slate tones, generous touch targets (at least 44px height for buttons/inputs), and a responsive layout that has zero horizontal overflow at 390px width (iPhone Safari) and looks crisp at 1280×800 desktop.
> 6. **After building:** Right after building and verifying the app, end your reply with exactly these two questions in the user's language (in Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?") and nothing else. When the user answers, fix what is not right first, then make their changes, and return the full updated result again.

## 7. Configuration and placeholders

No API keys, secrets, or environment variables are needed.

| Setting | Default | Description |
| --- | --- | --- |
| Local port | `8101` | Port for `python3 -m http.server` |
| `localStorage` key | `flour_hour_custom_recipes` | Stores user-saved custom recipes locally in the browser |

## 8. Acceptance tests

1. **Page load:** Open `http://localhost:8101` — page returns HTTP 200 with zero browser console errors.
2. **Forward scheduling:** Select "Classic Sourdough", choose "Set Start Time" at `08:00`, verify all steps display sequential timestamps and Day 2 rollover where applicable.
3. **Backward scheduling:** Switch to "Set Ready Time" at `18:00`, verify the final step finishes at `18:00` and the first step's start time updates backwards accurately.
4. **Ingredients & editing:** Expand Ingredients, edit a step's duration, and verify total time and subsequent timestamps recalculate immediately. Save a custom recipe, reload the page, and confirm it persists.
5. **Responsive check:** Test at desktop (`1280×800`) and mobile (`390×844` iPhone Safari viewport) — verify no horizontal scroll, no overlapping buttons, and readable text.

## 9. Known pitfalls and fixes

- **Midnight rollover confusion:** Long sourdough recipes span 20+ hours. Always label timestamps that cross midnight with `Day 2` (or `Previous Day` when calculating backwards) so users do not misread morning vs. evening steps.
- **iOS Safari `<input type="time">` sizing:** Explicitly style time inputs with `min-height: 44px` and `font-size: 16px` to prevent iOS auto-zoom on focus.

## 10. Cost and time

- **Runtime cost:** $0 (100% static client-side).
- **Original build time:** ~3 hours of conversation with Claude Code (per creator on Show HN).
- **Rebuild time with this prompt:** ~10–20 minutes.

## 11. Variations and next ideas

- Add Hebrew RTL translation and metric gram scaling (baker's percentages).
- Add one-click `.ics` calendar export for all baking steps so iPhone Calendar reminds you automatically.

## 12. Safety checklist

- No API keys, tokens, or personal credentials anywhere in the code.
- All user data stays strictly in browser `localStorage`; no network requests are made.
- Original project source is credited to Yanina Trekhleb (`https://github.com/YaninaTrekhleb/flour-hour`).
