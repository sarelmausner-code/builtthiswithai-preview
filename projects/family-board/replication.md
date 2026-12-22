---
name: "הלוח של הבית: מסך משפחתי לטאבלט"
one_liner: "טאבלט ישן במטבח מראה את השבוע, ארוחות, קניות ומשימות, ואפשר להוסיף מצילום של פתק."
what_it_does: "מסך אחד לכל הבית: שעון, תאריך עברי, מזג אוויר, לוח שבועי בצבע לכל אחד, ארוחות ערב, קניות, משימות ופתק. מצלמים את הלוח המחיק או פתק מהגן, שולחים לצ'אט עם הוראות מוכנות ומדביקים את התשובה. לפני שמשהו נכנס ללוח רואים בדיוק מה יתווסף. יש מצב לילה ואפשרות להשאיר את המסך דולק. הנתונים נשמרים במכשיר אחד, בלי סנכרון לטלפונים."
problem: "החוג בקבוצת הוואטסאפ, הפתק מהגן על המקרר והקניות בראש של מישהו אחד. כשהכול על מסך במטבח, כולם רואים."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "Open-Meteo"
models_detail: "הפרויקט המקורי Family Hub של Pat Reen נבנה ברובו עם Claude Code, עם שרת ויומן Google. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן. היא קובץ אחד בלי שרת."
category: "בית ומשפחה"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. לקריאת צילום צריך צ'אט AI שמקבל תמונות."
screenshot_files:
  - "images/family-board-desktop.png"
  - "images/family-board-mobile.png"
screenshot_captions:
  - "שבוע לדוגמה של משפחה, עם קניות ומשימות, במחשב."
  - "שבוע לדוגמה של משפחה, עם קניות ומשימות, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Pat Reen"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://pat-reen.github.io/more-modelling-recipes/posts/2026-02-15-family-hub/"
facts_checked_on: "22.12.2026"
order: 27
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew for a tablet on the kitchen wall. It shows the family week, dinners, shopping, tasks and a note, and can add items from a photo with the help of an AI chat.

## 2. Models and tools

- Original project: Pat Reen, https://pat-reen.github.io/more-modelling-recipes/posts/2026-02-15-family-hub/
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, Open-Meteo.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- State: family members with colours, events, dinners by date, shopping, tasks, note, settings. Saved in `localStorage`.
- Weekly events are saved once and shown on every matching day. A single day can be skipped.
- The photo flow: ready instructions for an AI chat, a JSON answer, a preview with checkboxes, and only then saving.
- Open-Meteo for the weather, `Intl` with the Hebrew calendar for the date, Wake Lock to keep the screen on.

## 5. Build steps

1. Build the tablet layout: a header, seven days, and a lower row.
2. Add events with time, person and weekly repeat.
3. Add dinners, shopping, tasks and the note.
4. Add the photo flow with the preview.
5. Add the clock, Hebrew date, weather and night mode.
6. Add settings, backup and restore.
7. Adapt to a phone, with today first.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew for a tablet on the kitchen wall. It shows the family week, dinners, shopping, tasks and a note, and can add items from a photo with the help of an AI chat.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Week**: Sunday to Saturday, today marked, moving between weeks. Events in the colour of the person.
> 2. **Repeat**: weekly events. When deleting, ask if to delete the series or only this day.
> 3. **Photo to board**: the instructions include today's date and the names of the family, and tell the AI not to guess. Show each new item with a checkbox before adding. Skip shopping items that already exist, and warn when a dinner will be replaced.
> 4. **Shopping**: quick add, check, clear what was bought.
> 5. **Tasks**: a list for each person.
> 6. **Screen**: large clock, readable from two metres. Night mode from 21:00 to 06:00. An option to keep the screen on.
> 7. **Honesty**: say in the settings that the board is saved on this device only.
> 8. **Design**: calm green background, orange for today, a yellow note. Everything fits on a 1024 by 768 tablet without scrolling the page.
>
> Check your work against these tests before delivering:
> - A weekly event appears next week and does not appear before its first date.
> - Paste an answer with one wrong date: only the valid items are offered.
> - An item that is already on the shopping list is not offered again.
> - The day changes at midnight without a reload.
> - Reload the page: everything is still there.
> - At 390px wide there is no horizontal scroll and today is first.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Weather: `https://api.open-meteo.com/v1/forecast`, free for non-commercial use.
- Storage key: `btwai_hub_v1`.

## 8. Acceptance tests

1. A weekly event appears next week and does not appear before its first date.
2. Paste an answer with one wrong date: only the valid items are offered.
3. An item that is already on the shopping list is not offered again.
4. The day changes at midnight without a reload.
5. Reload the page: everything is still there.
6. At 390px wide there is no horizontal scroll and today is first.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **The AI reads handwriting wrong**: never add without a preview.
- **Screen turns off**: Wake Lock needs https and stops when the tab is hidden. Ask for it again.
- **Browser data can be erased**: offer a backup file.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 2 to 4 hours including changes.

## 11. Variations and next ideas

- Sync between the tablet and the phones (needs a server).
- A shared Google calendar.
- Points for the children on finished tasks.

## 12. Safety checklist

- The board stays on the device. A photo goes only to the AI chat the user chooses.
- Do not photograph documents with ID numbers or medical details.
- The tablet is visible to guests. Do not write door codes on it.
