---
name: "מי אכל מה? חלוקת חשבון במסעדה"
one_liner: "מצלמים את הקבלה, מסמנים מי אכל כל מנה, ומקבלים כמה כל אחד משלם, כולל טיפ, עד האגורה."
what_it_does: "דף אחד שרץ בטלפון. מוסיפים את מי שיושב בשולחן, מצלמים קבלה או מדביקים טקסט, ומסמנים מי אכל כל מנה. מנה משותפת מתחלקת בין מי שסימנתם. הדף מוסיף הנחה, שירות וטיפ, בודק שהמנות מתאימות לסכום שכתוב בקבלה, ושולח סיכום לוואטסאפ. התמונה נקראת במכשיר ולא עולה לשרת."
problem: "בסוף הארוחה אחד משלם פחות, אחד יותר, ומישהו תמיד נשאר עם ההפרש. חלוקה שווה לא הוגנת למי ששתה מים, וחישוב ידני עם טיפ לוקח זמן."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "Tesseract.js"
models_detail: "הפרויקט המקורי Split the Bill של atch2203 נבנה עם Claude Code. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן."
category: "כסף"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. קריאת הקבלה רצה בדפדפן. בפעם הראשונה יורד קובץ שפה, ולכן צריך חיבור לאינטרנט."
screenshot_files:
  - "images/split-the-bill-desktop.png"
  - "images/split-the-bill-mobile.png"
screenshot_captions:
  - "חלוקת חשבון עם שלושה אנשים וחמש מנות, במחשב."
  - "חלוקת חשבון עם שלושה אנשים וחמש מנות, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "atch2203"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://blog.atch.dev/posts/split-the-bill/"
facts_checked_on: "22.12.2026"
order: 16
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) that splits a restaurant bill fairly. The user adds people, loads dishes from a receipt photo or pasted text, taps who ate each dish, and sees what every person owes. It must feel fast on a phone at the table.

## 2. Models and tools

- Original project: atch2203, https://blog.atch.dev/posts/split-the-bill/
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, Tesseract.js.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- State: people (name, colour), items (name, price in whole agorot, list of eaters), discount, tax or service percent, tip percent. Saved in `localStorage`.
- `calc()` splits each dish equally between its eaters, applies the discount, then tax or service, then the tip.
- Receipt reader: Tesseract.js from jsDelivr, loaded only when a photo is chosen, with Hebrew and English.
- `parse()` turns text lines into dishes and detects the printed total.

## 5. Build steps

1. Build the people row and the dish list with name, price and a round toggle per person.
2. Write `calc()` in integers. Give the leftover agorot to the largest remainders so the parts always equal the total.
3. Add discount, tax or service percent, and tip percent.
4. Write `parse()`: price at either end of the line, quantities such as `2 x`, skip VAT, cash, card and date lines, keep the total line for checking.
5. Add the photo reader with a progress bar and a text box where the user can correct the result before adding it.
6. Add the WhatsApp share, copy, and new table buttons.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) that splits a restaurant bill fairly. The user adds people, loads dishes from a receipt photo or pasted text, taps who ate each dish, and sees what every person owes. It must feel fast on a phone at the table.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **People**: add and remove names. Each person gets a colour and an initial.
> 2. **Dishes**: editable name and price. Under each dish show one toggle per person and an "everyone" button. A shared dish is split equally. If nobody is marked, show "מי אכל את זה?".
> 3. **Receipt**: choose or take a photo and read it in the browser with Tesseract.js 5 from jsDelivr (languages heb and eng). Also accept pasted text. Always show the result in an editable box before adding it.
> 4. **Check**: compare the sum of the dishes with the total printed on the receipt and show a clear match or mismatch message.
> 5. **Money**: work in whole agorot only. Use the largest remainder method so the shares add up exactly to the total. Show separately any amount that was not assigned.
> 6. **Extras**: discount in shekels, tax or service percent, tip percent (default 12).
> 7. **Share**: send a text summary to WhatsApp, or copy it.
> 8. **Design**: a white paper receipt with a zigzag bottom edge on a dark green table, touch targets of at least 44px, and no horizontal scroll at 390px.
>
> Check your work against these tests before delivering:
> - Dishes 68, 62, 49, 28 and 18 with a 12% tip give a total of 252.00, and the shares add up to exactly 252.00.
> - A shared dish of 10.00 between three people never loses or adds an agora.
> - A clear printed Hebrew receipt is read into editable lines.
> - A dish with no eater is flagged and shown as unassigned.
> - Reload the page: the table is still there.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Default tip: `12` percent.
- Storage key: `btwai_split_v1`.
- OCR library: `tesseract.js@5.1.1`.

## 8. Acceptance tests

1. Dishes 68, 62, 49, 28 and 18 with a 12% tip give a total of 252.00, and the shares add up to exactly 252.00.
2. A shared dish of 10.00 between three people never loses or adds an agora.
3. A clear printed Hebrew receipt is read into editable lines.
4. A dish with no eater is flagged and shown as unassigned.
5. Reload the page: the table is still there.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Lost agorot**: rounding each share on its own does not add up. Use the largest remainder method.
- **Hebrew receipts**: the price can be read at the start or at the end of the line. Support both.
- **Blurry photos**: OCR makes mistakes, so never add dishes without letting the user review them.
- **Offline**: the language files download on first use. If that fails, offer typing.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 1 to 3 hours including changes.

## 11. Variations and next ideas

- A shared table where every guest marks their own dishes.
- Payment links in the WhatsApp message.
- Saved groups of friends.

## 12. Safety checklist

- The receipt photo is processed on the device and is not uploaded.
- Escape user text before putting it in the page.
- The app does not handle payments.
