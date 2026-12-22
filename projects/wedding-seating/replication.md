---
name: "מי יושב איפה? אישורי הגעה והושבה"
one_liner: "מדביקים את רשימת המוזמנים, אוספים תשובות בוואטסאפ, ומקבלים סידור הושבה שמכבד את הכללים שלכם."
what_it_does: "מדביקים רשימה מאקסל, ושולחים לכל מוזמן קישור אישי. האורח ממלא כמה יגיעו ואילו מנות, והתשובה מגיעה אליכם בוואטסאפ. מדביקים את ההודעות והרשימה מתעדכנת. כותבים מי חייב לשבת יחד ומי לא, ולחיצה אחת מסדרת את כולם בשולחנות. אפשר לגרור, להדפיס, ולהוציא סיכום מנות לאולם. כדי שהקישורים ייפתחו אצל האורחים צריך להעלות את הדף לאתר, וזה אפשרי בחינם."
problem: "רשימת המוזמנים באקסל, התשובות בוואטסאפ, וסידור ההושבה על פתקים על השולחן. כל ביטול ברגע האחרון מתחיל את הכול מחדש."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "WhatsApp"
models_detail: "Dean Mazlish בנה את טופס אישורי ההגעה עם Claude Code, ואת סידור ההושבה בשיחה עם Claude. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן. היא עובדת בלי שרת ובלי Google Sheets."
category: "בית ומשפחה"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "לא. צריך אחסון אתרים חינמי כדי לשלוח קישורים לאורחים."
screenshot_files:
  - "images/wedding-seating-desktop.png"
  - "images/wedding-seating-mobile.png"
screenshot_captions:
  - "הושבה אוטומטית של מוזמנים לדוגמה בחמישה שולחנות, במחשב."
  - "הושבה אוטומטית של מוזמנים לדוגמה בחמישה שולחנות, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Dean Mazlish"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://app.therundown.ai/community/posts/a6e41565-1afc-443e-bd5d-05827d5bc3b3"
facts_checked_on: "22.12.2026"
order: 29
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew for a wedding or a large event. It holds the guest list, collects RSVP answers through WhatsApp without a server, and seats the guests by rules.

## 2. Models and tools

- Original project: Dean Mazlish, https://app.therundown.ai/community/posts/a6e41565-1afc-443e-bd5d-05827d5bc3b3
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, WhatsApp.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- State: event details, guests (name, number of people, side, group, status, special meals, table), tables, rules. Saved in `localStorage`.
- The guest link holds the event details after the `#` sign, so they are not sent to the web server. The same file shows the guest form when it finds them.
- The guest answer is a WhatsApp message with readable text and a short code. The couple pastes the messages and the app updates the list.
- `seat()` joins people who must sit together, places the large groups first, and improves the result with random swaps.

## 5. Build steps

1. Build the guest table and pasting a list.
2. Build the guest form that opens from the link, and the WhatsApp message.
3. Build reading the answers from pasted messages.
4. Build the rules.
5. Build the tables view, with dragging and with tapping.
6. Write `seat()` and the list of broken rules.
7. Add the summary for the hall, a file for Excel, print and backup.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew for a wedding or a large event. It holds the guest list, collects RSVP answers through WhatsApp without a server, and seats the guests by rules.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Guest list**: paste lines with name, number and group. Edit in place. Status: not answered, coming, not coming.
> 2. **Link**: a personal message for each guest. If the page is open as a local file, warn that the link will not work for guests and explain how to put it online.
> 3. **Guest form**: very simple, large buttons, number of people, special meals. The guest does not see other guests.
> 4. **Answers**: accept one message or many together. Say how many were updated and how many were not recognised.
> 5. **Rules**: must sit together, must not sit together. Warn when rules contradict each other.
> 6. **Automatic seating**: respect table size and rules, prefer the same group at a table, open more tables when needed.
> 7. **Tables**: drag with a mouse, or tap a name and then a table on a phone. Mark a table that is too full.
> 8. **Summary**: meals by type and by table. Copy, print, and a CSV file.
> 9. **Design**: deep wine red and white, each table a circle with its seats.
>
> Check your work against these tests before delivering:
> - Paste 22 lines with 58 people: the totals are correct.
> - Fill the guest form, paste the message, and the right guest is updated with the meals.
> - Run the automatic seating 20 times: no broken rules and no table that is too full.
> - A guest who changes to not coming leaves the table.
> - Meals by type add up to the number of guests.
> - Everything works at 390px wide.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Seats at a new table: 12.
- Storage key: `btwai_wedding_v1`.
- Free hosting: Netlify Drop, or any static hosting.

## 8. Acceptance tests

1. Paste 22 lines with 58 people: the totals are correct.
2. Fill the guest form, paste the message, and the right guest is updated with the meals.
3. Run the automatic seating 20 times: no broken rules and no table that is too full.
4. A guest who changes to not coming leaves the table.
5. Meals by type add up to the number of guests.
6. Everything works at 390px wide.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **A link to a local file**: it opens only on your computer. Put the page online first.
- **Personal details in a link**: put them after `#` and never in the query string.
- **Families larger than a table**: say it clearly instead of failing.
- **Excel formulas**: a name that starts with = can run as a formula. Add a quote mark before it.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 3 to 6 hours including changes.

## 11. Variations and next ideas

- A gift list with thank-you messages.
- A real map of the hall.
- Answers saved directly to a shared sheet (needs a service).

## 12. Safety checklist

- The guest list stays in the browser. Keep a backup file.
- The link holds the guest name, the event details and your WhatsApp number. Send it only to the guest.
- The rules about who should not sit together are never part of a link.
