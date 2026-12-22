---
name: "מה ללבוש? סטייליסט מהארון שלכם"
one_liner: "מצלמים את הבגדים האמיתיים שלכם, ומקבלים מהם לוקים לפי מזג האוויר, המקום והצבעים."
what_it_does: "מתחילים בצילום של חולצה, מכנסיים ונעליים שלכם. הדף חותך את הרקע, מזהה את הצבע ושומר אותם בארון. \"תפתיעו אותי\" מרכיב לוק לפי הטמפרטורה, המקום והתאמת הצבעים, ומסביר למה הוא עובד. לסטיילינג מדויק יותר, הדף מכין תמונה ממוספרת של כל הארון לשליחה ל־AI שלכם. הוא רואה את הבגדים עצמם, עם הגזרה והבד, והלוקים שהוא מציע חוזרים לדף. התמונות נשמרות במכשיר שלכם."
problem: "הארון מלא ותמיד לובשים את אותם חמישה דברים. כשרואים את כל הבגדים יחד, מגלים שילובים בלי לקנות כלום."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "OpenCV.js"
  - "IndexedDB"
models_detail: "הפרויקט המקורי של Jess Allison נבנה עם Claude, שגם מתייג בו את התמונות. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן. היא חותכת רקע ומזהה צבע בדפדפן עצמו."
category: "בית ומשפחה"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "לא. ללוקים מה־AI צריך צ'אט שמקבל תמונות."
screenshot_files:
  - "images/outfit-stylist-desktop.png"
  - "images/outfit-stylist-mobile.png"
screenshot_captions:
  - "לוק מצילומים אמיתיים של בגדים, עם הסבר, במחשב."
  - "לוק מצילומים אמיתיים של בגדים, עם הסבר, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Jess Allison"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://www.producingparadise.com/articles/i-just-want-to-look-cool-again-how-i-built-an-ai-stylist-instead-of-buying-new-clothes"
facts_checked_on: "22.12.2026"
order: 28
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew that builds outfits only from clothes the user already has. The user photographs clothes, and the app suggests outfits by temperature, place and colour, and explains them.

## 2. Models and tools

- Original project: Jess Allison, https://www.producingparadise.com/articles/i-just-want-to-look-cool-again-how-i-built-an-ai-stylist-instead-of-buying-new-clothes
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, OpenCV.js, IndexedDB.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- Items: picture, name, type, main colour, season, place. Saved in IndexedDB because pictures are large.
- Photo step: make the picture smaller, cut the garment from the background with GrabCut from OpenCV.js, find the main colour.
- Colour rules on hue, saturation and lightness: neutral colours, close shades, opposite colours.
- `make()` tries a few hundred random outfits, scores each one, and takes the best.
- AI looks: one numbered picture of the whole closet, ready instructions, and a JSON answer with item numbers.

## 5. Build steps

1. Build the first screen, which asks for a photo of a top, trousers and shoes. No sample clothes.
2. Build the photo step with GrabCut.
3. Write the colour names and the pairing rules.
4. Write `make()` with temperature, place, pinned items and items worn a lot.
5. Build the outfit view and the explanation.
6. Add the closet, saved outfits, the wish list and the overview.
7. Add the numbered closet picture and reading the answer of the AI.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew that builds outfits only from clothes the user already has. The user photographs clothes, and the app suggests outfits by temperature, place and colour, and explains them.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Real clothes first**: never show drawn or sample clothes. The first screen has three large photo buttons. Outfits appear once there is a top with trousers or a skirt, or a dress.
> 2. **Adding clothes**: one or several photos, from the camera or the gallery. Cut the background and show the result. A tap on background that was left removes it. The user can keep the original photo and fix the colour. The type is chosen with large buttons, the rest is optional.
> 3. **Looks from my AI**: make one picture with all the items, each with a number. Give instructions that ask the AI to look at colour, pattern, cut and fabric, use only the numbers, and return JSON. Show the outfits with the real photos and the explanation.
> 4. **Outfit**: a top with trousers or a skirt, or a dress. Always shoes, an outer layer when it is cool, sometimes an accessory. No winter clothes from 27 degrees.
> 5. **Colours**: prefer one strong colour with quiet ones. Avoid three strong colours.
> 6. **Pin**: keep one item and change the rest.
> 7. **Explanation**: one to three short sentences about colour, weather and place.
> 8. **Worn today**: count it, and suggest items that were worn less.
> 9. **Wish list**: kept apart from the outfits. Show how many items in the closet each one goes with.
> 10. **Design**: a pink background, clothes laid out large, almost no frames.
>
> Check your work against these tests before delivering:
> - A real photo of a shirt on a wrinkled sheet or a wooden floor loses the background and gets the right colour.
> - With no photos there is no outfit on the screen, only the photo buttons.
> - An AI answer with a number that does not exist is not shown as an outfit.
> - At 33 degrees no winter item is suggested.
> - A dress never comes with trousers.
> - A pinned item stays after a new suggestion.
> - Reload the page: the pictures are still there.
> - Delete an item: saved outfits with it are removed.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- OpenCV: `https://cdn.jsdelivr.net/npm/@techstark/opencv-js@5.0.0-release.1/dist/opencv.js`, about 4 MB, loaded only at the first photo.
- GrabCut runs on a copy of 300 pixels. Pictures are saved at 560 pixels on the long side.
- Database name: `btwai_stylist_v2`.

## 8. Acceptance tests

1. A real photo of a shirt on a wrinkled sheet or a wooden floor loses the background and gets the right colour.
2. With no photos there is no outfit on the screen, only the photo buttons.
3. An AI answer with a number that does not exist is not shown as an outfit.
4. At 33 degrees no winter item is suggested.
5. A dress never comes with trousers.
6. A pinned item stays after a new suggestion.
7. Reload the page: the pictures are still there.
8. Delete an item: saved outfits with it are removed.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Holes between shoes or legs**: background can stay inside. Let the user tap it to remove it.
- **No internet at the first photo**: save the photo as it is.
- **White on white**: the shirt can disappear with the wall. Suggest a darker background.
- **localStorage is too small for pictures**: use IndexedDB.
- **Yellow light**: it changes colours. Let the user fix the colour.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 2 to 5 hours including changes.

## 11. Variations and next ideas

- The temperature from a live forecast.
- A packing list for a trip.
- Automatic choice of the type with an AI vision service (paid).

## 12. Safety checklist

- Pictures stay on the device. They leave it only if the user sends the closet picture to an AI chat.
- Photograph the clothes and not people.
- Clearing browser data deletes the closet.
