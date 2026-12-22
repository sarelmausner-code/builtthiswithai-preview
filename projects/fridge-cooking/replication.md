---
name: "מה יש במקרר? תפריט ורשימת קניות"
one_liner: "מסמנים מה יש בבית, רואים מה אפשר לבשל, ומקבלים תפריט שבועי ורשימת קניות מסודרת."
what_it_does: "מסמנים מה יש במקרר, במקפיא ובמזווה, ו־18 מתכונים מסתדרים לפי מה שכמעט לא דורש קניות. לחיצה אחת ממלאת תפריט לשבוע, ורשימת הקניות מחברת כמויות מכל המתכונים, מורידה מה שכבר יש ומתחלקת לפי מחלקות בסופר. אפשר לשנות מספר סועדים, לסנן לצמחוני או טבעוני, ולכתוב מה למדתם מכל בישול."
problem: "המקרר מלא ואין מה לאכול. ההחלטה מה לבשל כל ערב מעייפת יותר מהבישול עצמו, ובסופר תמיד שוכחים משהו אחד."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
models_detail: "בפרויקט המקורי Cooking with Claude, של dmorrill, Claude Code מנהל מתכונים, מלאי ותפריט בתיקיות. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן. היא עובדת בלי Claude Code, עם מתכונים משלנו."
category: "בית ומשפחה"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. עובד בחינם בדפדפן, בלי הרשמה."
screenshot_files:
  - "images/fridge-cooking-desktop.png"
  - "images/fridge-cooking-mobile.png"
screenshot_captions:
  - "מתכונים מסודרים לפי מה שכבר יש בבית, במחשב."
  - "מתכונים מסודרים לפי מה שכבר יש בבית, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "dmorrill"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://ellemorrill.substack.com/p/cooking-with-claude"
facts_checked_on: "22.12.2026"
order: 26
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew that answers "what can we cook with what we have". It matches recipes to the food at home, fills a weekly menu, and makes a shopping list.

## 2. Models and tools

- Original project: dmorrill, https://ellemorrill.substack.com/p/cooking-with-claude
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- A table of ingredients with the place at home and the department in the store.
- An array of recipes: time, type, amounts for 4 people, steps.
- Matching: count the missing ingredients and sort the recipes by it.
- `list()` adds the amounts of the whole week, for the chosen number of people, without what is at home.
- State in `localStorage`.

## 5. Build steps

1. Write the ingredient table and at least 18 original recipes with exact amounts.
2. Build the home screen where the user marks what there is.
3. Build the sorted recipe list with filters.
4. Build the recipe window with portions and personal notes.
5. Build the weekly menu and automatic filling.
6. Build the shopping list, by store department, with sharing.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew that answers "what can we cook with what we have". It matches recipes to the food at home, fills a weekly menu, and makes a shopping list.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **At home**: fridge, freezer and pantry. One tap marks an item. Salt, oil and basic spices are always there.
> 2. **Recipes**: show what is missing, or that everything is at home. Filters: vegetarian (includes vegan), vegan, meat, fish, up to 30 minutes.
> 3. **Recipe window**: change the number of portions and all amounts change. Mark missing items. A box for "what I learned".
> 4. **Week**: choose a recipe for each day, or fill the empty days automatically with variety and few missing items.
> 5. **Shopping list**: the same item from several recipes appears once with the total. Whole items are rounded up. The user can add items, check them, move bought items to the home list, and send the list to WhatsApp.
> 6. **Kitchen rules**: do not mix meat and dairy in one recipe. Give a safe cooking temperature for chicken and minced meat.
> 7. **Design**: a checked red and white tablecloth, large recipe cards, text that is easy to read while cooking.
>
> Check your work against these tests before delivering:
> - Every ingredient in a recipe exists in the ingredient table.
> - No vegan recipe has eggs, dairy, honey, meat or fish.
> - Two pasta recipes of 400 grams, for 6 people, give one line of 1,200 grams.
> - Mark an item as bought and move it home: it leaves the list.
> - Automatic filling gives seven different meals.
> - Reload the page: the menu and the notes are still there.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Recipe amounts are for 4 people.
- Storage key: `btwai_cook_v1`.

## 8. Acceptance tests

1. Every ingredient in a recipe exists in the ingredient table.
2. No vegan recipe has eggs, dairy, honey, meat or fish.
3. Two pasta recipes of 400 grams, for 6 people, give one line of 1,200 grams.
4. Mark an item as bought and move it home: it leaves the list.
5. Automatic filling gives seven different meals.
6. Reload the page: the menu and the notes are still there.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Same item with different names**: tomato and tomatoes become two lines. Use one fixed name.
- **Different units**: do not add grams to units.
- **Invented recipes**: check that amounts and times make sense. Cook once before you trust it.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 1 to 3 hours including changes.

## 11. Variations and next ideas

- Your own recipes and family recipes.
- Expiry dates and a reminder to use food first.
- A list shared by the whole home.

## 12. Safety checklist

- The app does not check for allergies. Read the labels.
- Cook chicken and minced meat to 74 degrees Celsius in the centre.
- Everything stays in the browser.
