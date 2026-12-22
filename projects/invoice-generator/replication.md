---
name: "פנקס חשבוניות: הצעת מחיר, חשבון עסקה וחשבונית"
one_liner: "ממלאים פרטים, רואים את המסמך בעברית, ושומרים כ־PDF. המע\"מ מחושב לפי סוג העסק."
what_it_does: "דף אחד להפקת הצעת מחיר, חשבון עסקה, חשבונית מס, חשבונית מס / קבלה וקבלה. בוחרים עוסק מורשה, עוסק פטור או חברה, והדף מתאים את המסמכים והמע\"מ. אפשר להקליד מחירים לפני מע\"מ או כולל, להוסיף הנחה, לוגו ותנאי תשלום כמו שוטף + 30. הדף מודיע מתי חשבונית ללקוח עסקי צריכה מספר הקצאה, הופך הצעת מחיר לחשבון עסקה בלחיצה, ושומר את המסמכים בדפדפן. זה כלי עזר ולא תוכנה רשומה לניהול ספרים, ולכן חשבונית מס וקבלה יוצאות עם סימון \"טיוטה\"."
problem: "מחוללי חשבוניות באנגלית לא מכירים עוסק פטור, חשבון עסקה, שוטף + 30 או מספר הקצאה. עצמאי שרוצה לשלוח הצעת מחיר מסודרת מוצא את עצמו מתקן קובץ Word ומחשב מע\"מ ביד."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
models_detail: "הפרויקט המקורי Invoice Generator של Vinish Kapoor נבנה עם Claude 3.5 Sonnet. את הגרסה הישראלית כתב ובנה Claude לפי קובץ הפרומפט שכאן."
category: "עבודה ועסק"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. הכול רץ ונשמר בדפדפן."
screenshot_files:
  - "images/invoice-generator-desktop.png"
  - "images/invoice-generator-mobile.png"
screenshot_captions:
  - "חשבון עסקה לדוגמה עם שלוש שורות ומע\"מ, במחשב."
  - "חשבון עסקה לדוגמה עם שלוש שורות ומע\"מ, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Vinish Kapoor"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://dev.to/foxinfotech/created-an-invoice-generator-using-claude-35-sonnet-4igl"
facts_checked_on: "22.12.2026"
order: 21
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew that creates business documents by Israeli rules: price quote, deal invoice, tax invoice, tax invoice with receipt, and receipt. The user fills a form, sees a live A4 page, and saves it as a PDF.

## 2. Models and tools

- Original project: Vinish Kapoor, https://dev.to/foxinfotech/created-an-invoice-generator-using-claude-35-sonnet-4igl
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- State: business type, business details, logo, document colour, next number for each document type, saved documents, and the current document. Saved in `localStorage`.
- `calc()` is a pure function that works in whole agorot and returns line totals, net, VAT, total, and the amount received.
- `needAlloc()` decides whether a tax invoice needs an allocation number, using a table of dates and thresholds.
- A live A4 sheet in HTML. The PDF comes from the browser print dialog with a print stylesheet.

## 5. Build steps

1. Build the business type switch and the five document types. Block tax invoices for an exempt dealer.
2. Write `calc()` for prices before VAT and prices that include VAT, with a discount.
3. Build the live A4 sheet and the print stylesheet.
4. Add payment terms and the due date.
5. Add the allocation number check.
6. Add saved documents, separate running numbers, and conversion from quote to deal invoice to tax invoice with receipt.
7. Add the list of missing details, the draft mark, and backup to a file.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew that creates business documents by Israeli rules: price quote, deal invoice, tax invoice, tax invoice with receipt, and receipt. The user fills a form, sees a live A4 page, and saves it as a PDF.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Business types**: עוסק מורשה, עוסק פטור, חברה בע"מ. An exempt dealer has no VAT and can only create a quote, a deal invoice (חשבון עסקה) and a receipt.
> 2. **Documents**: הצעת מחיר, חשבון עסקה, חשבונית מס, חשבונית מס / קבלה, קבלה. Each type has its own running number, and a number already used in a saved document is flagged.
> 3. **VAT**: 18 percent by default and editable. A checkbox says that the typed prices include VAT. Show net, VAT and total separately.
> 4. **Allocation number**: for a tax invoice to a business customer, when the net amount is above the threshold, show a clear message and a field for the 9 digits. The app must never invent this number. The user gets it from the Israel Tax Authority. Thresholds before VAT: 20,000 during 2025, 10,000 from 2026-01-01, 5,000 from 2026-06-01.
> 5. **Payment terms**: immediate, שוטף, and שוטף + 30, 45 or 60. שוטף + 30 means the last day of the invoice month plus 30 days.
> 6. **Receipt details**: payment method, payment details, and tax withheld at source.
> 7. **Checks**: validate the check digit of the 9-digit business number, and list every missing detail. Warn before saving but let the user continue.
> 8. **Saved documents**: open, convert to the next document type, delete, and back up to a JSON file.
> 9. **Draft mark**: a large "טיוטה" mark, on by default for tax invoices and receipts.
> 10. **Notice**: always show that the tool is a helper and not registered bookkeeping software, and that an accountant should be consulted.
> 11. **Design**: a paper invoice pad with pink and yellow carbon copies behind the page and a red running number. On a phone, a button switches between the form and the page.
>
> Check your work against these tests before delivering:
> - 1,000 before VAT gives 180 VAT and 1,180 total. 1,180 including VAT gives the same net and VAT.
> - An exempt dealer sees no VAT and cannot choose a tax invoice.
> - On 2026-12-22 a tax invoice to a business for 5,000.00 before VAT needs no allocation number, and 5,000.01 does.
> - A document dated 2026-12-22 with שוטף + 30 is due on 2027-01-30.
> - Net plus VAT always equals the total for random prices and discounts.
> - The PDF is one A4 page for a short document, and nothing is cut at the sides.
> - Reload the page: the documents and business details are still there.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- VAT: `VAT = 18`.
- Thresholds: the `ALLOC` table. Check the Israel Tax Authority site for updates before relying on it.
- Storage key: `btwai_invoice_v1`.

## 8. Acceptance tests

1. 1,000 before VAT gives 180 VAT and 1,180 total. 1,180 including VAT gives the same net and VAT.
2. An exempt dealer sees no VAT and cannot choose a tax invoice.
3. On 2026-12-22 a tax invoice to a business for 5,000.00 before VAT needs no allocation number, and 5,000.01 does.
4. A document dated 2026-12-22 with שוטף + 30 is due on 2027-01-30.
5. Net plus VAT always equals the total for random prices and discounts.
6. The PDF is one A4 page for a short document, and nothing is cut at the sides.
7. Reload the page: the documents and business details are still there.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Lost agorot**: do not use decimal shekels. Convert to whole agorot first.
- **Prices that include VAT**: compute the net from the total and get VAT by subtraction, so the parts add up.
- **Print cut at the side**: a rotated draft mark can widen the page. Clip it to the sheet.
- **Dates**: compute end of month in UTC, or the date can move by a day.
- **Rules change**: thresholds and VAT change over time. Keep them in one place at the top of the code.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 1 to 3 hours including changes.

## 11. Variations and next ideas

- A price list of regular services.
- An English version for customers abroad.
- A monthly summary of income and VAT.

## 12. Safety checklist

- Business and customer details stay in the browser and are not uploaded.
- Escape user text before putting it in the page, including text from a backup file.
- The tool is not registered bookkeeping software. Official tax invoices and receipts need registered software or a legal invoice book, and sending them digitally needs an electronic signature.
- This is not tax advice. Check with an accountant.
