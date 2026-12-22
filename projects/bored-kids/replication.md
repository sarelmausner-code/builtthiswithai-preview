---
name: "משעמם לי! רעיונות לפעילויות לילדים"
one_liner: "בוחרים גיל, זמן ומה יש בבית, ומקבלים פעילות עם הוראות קצרות וטיפ להורים."
what_it_does: "מאגר של 24 פעילויות לגילאי 2 עד 12: משחקים בבית, יצירה, בחוץ ולמידה. מסננים לפי גיל, סוג וזמן, או כותבים מה יש בבית, למשל קרטון ובלונים, והפעילויות המתאימות עולות ראשונות. כפתור \"תפתיעו אותי\" בוחר בשבילכם, ואפשר לשמור מועדפים. בכל פעילות יש שלבים, טיפ להורים והערת בטיחות כשצריך."
problem: "\"משעמם לי\" מגיע תמיד ברגע הלא מתאים. חיפוש ברשת נותן רשימות ארוכות שדורשות קניות, ומה שצריך הוא רעיון אחד שאפשר להתחיל עכשיו עם מה שיש."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
models_detail: "הפרויקט המקורי The Summer Box של Amanda Caswell מ-Tom's Guide נבנה עם Claude בתיאור במילים. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן, עם פעילויות משלנו."
category: "בית ומשפחה"
difficulty: "קל"
build_time: "עד שעה"
needs_paid_services: "לא. עובד בחינם בדפדפן, בלי הרשמה."
screenshot_files:
  - "images/bored-kids-desktop.png"
  - "images/bored-kids-mobile.png"
screenshot_captions:
  - "מאגר הפעילויות עם סינון לפי גיל, סוג וזמן, במחשב."
  - "מאגר הפעילויות עם סינון לפי גיל, סוג וזמן, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Amanda Caswell, Tom's Guide"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://tomsguide.com/ai/i-built-a-free-app-to-beat-kids-summer-boredom-parents-you-can-thank-me-later"
facts_checked_on: "22.12.2026"
order: 17
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) that answers "I am bored". A parent or child filters activities by age, type, time and materials at home, or asks for a surprise, and gets short steps they can start right away.

## 2. Models and tools

- Original project: Amanda Caswell, Tom's Guide, https://tomsguide.com/ai/i-built-a-free-app-to-beat-kids-summer-boredom-parents-you-can-thank-me-later
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- An array of activities: name, emoji, type, ages, minutes, materials, three steps, parent tip, optional safety note.
- A pure filter function. Results that use more of the typed materials come first.
- A native `<dialog>` for the full activity.
- Favourites saved in `localStorage`.

## 5. Build steps

1. Write at least 24 original activities that use things found in most homes, spread over all ages and types.
2. Build the filters as large buttons with a live count of matches.
3. Add the materials box. It accepts words separated by commas or spaces and highlights the matches.
4. Add the surprise button. It respects the filters and never repeats the last activity.
5. Add favourites and a view of the saved ones only.
6. Write a helpful empty state with a reset button.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) that answers "I am bored". A parent or child filters activities by age, type, time and materials at home, or asks for a surprise, and gets short steps they can start right away.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Activities**: at least 24, for ages 2 to 12, in four types (indoor game, craft, outdoors, learning). Each has an emoji, minutes, materials, exactly three short steps and a parent tip.
> 2. **Safety**: add a clear note when an activity uses water, balloons, small parts, scissors, vinegar or a street. Mark which ones need an adult.
> 3. **Filters**: age (2-4, 5-8, 9-12), type, and time (up to 30 minutes, 30 to 60, over an hour), with a live count.
> 4. **What is at home**: a text box. Activities that use the typed materials come first, with the matching words highlighted.
> 5. **Surprise me**: opens a random activity from the current results, with an "another idea" button.
> 6. **Favourites**: a heart on every card, saved on the device.
> 7. **Design**: sky blue background, thick dark outlines, one bright colour per type, very large title, and cards that become compact rows on a phone.
>
> Check your work against these tests before delivering:
> - Typing "קרטון, בלונים" shows only activities that use cardboard or balloons.
> - Age 2-4 never shows an activity marked for older children only.
> - The surprise button never shows the same activity twice in a row.
> - Saved hearts are still there after a reload.
> - At 390px there is no horizontal scroll.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Storage key: `btwai_bored_favs_v1`.
- Activities live in one array at the top of the script, so families can add their own.

## 8. Acceptance tests

1. Typing "קרטון, בלונים" shows only activities that use cardboard or balloons.
2. Age 2-4 never shows an activity marked for older children only.
3. The surprise button never shows the same activity twice in a row.
4. Saved hearts are still there after a reload.
5. At 390px there is no horizontal scroll.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Empty results**: too many filters can leave nothing. Say so and offer a reset.
- **Vague activities**: "play outside" is not an activity. Every card needs steps.
- **Hebrew word endings**: match by partial words so "קרטונים" also finds "קרטון".

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 15 to 45 minutes.

## 11. Variations and next ideas

- Add your own family activities from the page.
- A printable weekly board.
- A timer inside the activity.

## 12. Safety checklist

- No accounts, no tracking and no data collection.
- An adult should read the safety notes before starting.
