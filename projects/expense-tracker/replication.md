---
name: "מעקב הוצאות ותקציב בקובץ אחד"
one_liner: "מזינים הוצאות והכנסות, מגדירים תקציב חודשי עם התראה ב-80% ורואים גרף קטגוריות — הכול מקומי בדפדפן."
what_it_does: "אפליקציית ווב אישית למעקב הוצאות והכנסות בקובץ HTML אחד, בלי צורך בהרשמה, בחיבור לבנק או במנוי חודשי. מוסיפים הוצאה או הכנסה בשנייה עם קטגוריה ותאריך, מגדירים יעד תקציב חודשי עם פס התקדמות והתראה כשמתקרבים ל-80%, רואים גרף עוגה של החלוקה לפי קטגוריות, ויכולים לייצא הכול ל-CSV. הנתונים נשמרים מקומית בדפדפן ועובדים גם אופליין במחשב ובטלפון."
problem: "רוב אפליקציות התקציב דורשות פתיחת חשבון, חיבור לחשבון הבנק ומנוי חודשי — כשכל מה שצריך הוא דרך מהירה ופרטית לרשום הוצאות ולדעת איפה עומדים החודש."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
models_detail: "בהשראת כלי מעקב הוצאות מקומי בקובץ אחד שפורסם ב-r/SideProject בדצמבר 2026. קובץ זה מאפשר לבנות גרסה מלאה ומותאמת לעברית (RTL) ולשקלים (₪) או לכל מטבע, שרצה מקומית בדפדפן."
category: "כסף"
difficulty: "קל"
build_time: "עד שעה"
needs_paid_services: "לא. עובד בחינם לגמרי בדפדפן, גם אופליין."
screenshot_files:
  - "images/expense-tracker-desktop.png"
  - "images/expense-tracker-iphone13.png"
screenshot_captions:
  - "צילום מסך אמיתי של מעקב ההוצאות והתקציב במחשב."
  - "צילום מסך אמיתי של מעקב ההוצאות ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "מחבר הפוסט ב-r/SideProject"
verification_status: "נבדק"
verification_note: "נבנה מחדש ונבדק במחשב וב-iPhone (Safari)."
source_url: "https://www.reddit.com/r/SideProject/comments/1yg69el/i_made_a_singlefile_finance_tracker_no_login_no/"
facts_checked_on: "19.12.2026"
order: 11
---

## 1. Goal and expected result

Build a standalone, single-file (`index.html`) personal expense and monthly budget tracker that runs completely locally in the browser with zero backend, zero login, and offline support. Users can add expenses and income entries in seconds, set a monthly budget target with a clear visual progress bar and an automatic warning banner at 80% (and danger state at 100%+), view a live category breakdown donut/pie chart rendered in SVG/Canvas, filter by month and category, and export or import their data as CSV/JSON. All data persists in `localStorage`.

Success means a fast, clean, RTL-friendly Hebrew (or user-language) single HTML file that works smoothly on both desktop (16:9) and iPhone Safari (390×844) with zero external CDN dependencies.

## 2. Models and tools

- Original inspiration: Single-file local finance tracker shared on r/SideProject (December 2026), built with AI as a zero-login offline HTML tool.
- Rebuild stack: Single self-contained `index.html` using vanilla HTML5, CSS3, inline SVG/Canvas charting, and ES6 JavaScript with `localStorage`. No external libraries or paid services.

## 3. Prerequisites and accounts

- A modern browser (desktop Chrome/Safari or iPhone Safari).
- Optional: Python 3 (`python3 -m http.server`) for local preview testing.
- No accounts or paid services needed.

## 4. Architecture

Single-file client-side web app (`index.html`):
- **State layer**: Transactions array (`id`, `type`: expense/income, `amount`, `category`, `note`, `date`), `monthlyBudget`, `currency` (default `₪`, switchable to `$` / `€`), persisted automatically in `localStorage`.
- **Summary & Budget bar**: Total income, total expenses, net balance, monthly budget progress bar with color thresholds (green < 80%, amber 80–99% with warning message, red >= 100%).
- **Quick-add form**: Toggle Expense/Income, amount input (`inputmode="decimal"`), category selector with icons, short note, date (defaults to today).
- **Analytics**: Pure inline SVG donut chart + sorted category legend with percentages and amounts; month selector.
- **Data portability**: One-click Export CSV (UTF-8 with BOM so Hebrew opens cleanly in Excel), Export/Import JSON backup, and sample-data loader for first-time testing.

## 5. Build steps

1. Create a single self-contained `index.html` file with clean responsive CSS (mobile-first, RTL support when built in Hebrew, zero horizontal scroll at 390px).
2. Implement the `localStorage` data store with seed sample transactions (optional toggle or clear button so the user immediately sees charts and can clear them in one click).
3. Build the quick-add transaction form and monthly budget input with live 80% warning alert.
4. Build a pure SVG donut chart and category breakdown list (no external chart CDN).
5. Add month filter, category filter, delete/edit transaction actions, and CSV/JSON export.
6. Test on desktop (1280×800) and mobile viewport (390×844) and verify offline operation.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, single-file `index.html` personal expense and monthly budget tracker with zero external dependencies (no CDN scripts, works completely offline). Match the user's language (Hebrew RTL with ₪ default if the user writes in Hebrew; otherwise English LTR with $ default, plus a currency switcher).
>
> Requirements:
> 1. **Quick Entry**: Fast form to add an Expense or Income with amount (`inputmode="decimal"`), category (Food, Housing, Transport, Bills, Fun, Shopping, Health, Salary, Other), optional note, and date (default today).
> 2. **Monthly Budget & 80% Warning**: Editable monthly budget target with a progress bar that turns amber and shows a clear warning banner once spending reaches 80%, and red above 100%.
> 3. **Summary Cards & Live SVG Chart**: Monthly totals (Income, Expenses, Balance) plus a crisp pure-SVG donut chart showing spending by category with percentages and amounts.
> 4. **Transactions List & Filters**: Filter by month and category, search by note, delete entries with undo/confirmation, and load/clear demo data.
> 5. **Local Persistence & Export**: Save everything automatically in `localStorage`. Include one-click CSV export (with UTF-8 BOM) and JSON backup export/import.
> 6. **Responsive Design**: Clean, modern card layout with readable contrast, touch-friendly buttons, and zero horizontal overflow on iPhone Safari (390px) and desktop (16:9).
>
> **After delivering the finished app (MANDATORY):** End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Default currency: `₪` (configurable in the app UI between `₪`, `$`, `€`).
- Default categories: editable or extendable in the `CATEGORIES` array inside `index.html`.
- Storage key: `btwai_expense_tracker_v1` in `localStorage`.

## 8. Acceptance tests

1. Open `index.html` directly or via `python3 -m http.server`; page loads with 0 console errors.
2. Add 3 expenses across 2 categories and set a monthly budget so expenses exceed 80% — verify the amber 80% warning banner appears and the SVG donut chart updates accurately.
3. Reload the page — verify all transactions and budget target persist via `localStorage`.
4. Click Export CSV — verify a valid `.csv` file downloads cleanly.
5. Check at 390×844 (iPhone viewport) — no horizontal scrolling, all inputs and buttons comfortably tappable.

**After you build and deliver the project (MANDATORY):**
End your reply to the user with exactly these two questions in the user's language (Hebrew if they wrote in Hebrew, otherwise their language), and wait for their reply:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When the user answers, fix what is not right first, then make their requested changes, and deliver the full updated result again.

## 9. Known pitfalls and fixes

- **Hebrew gibberish in Excel CSV**: Always prepend UTF-8 BOM (`\uFEFF`) to the CSV blob so Hebrew category names and notes render properly in Excel.
- **iPhone Safari zoom on input focus**: Set `font-size: 16px` on form inputs so iOS Safari does not auto-zoom when tapping amount or note fields.
- **Floating-point rounding**: Round displayed totals to 2 decimal places (`Math.round(n * 100) / 100`) to avoid `19.990000000000002`.

## 10. Cost and time

- Cost: Free ($0). Runs locally in the browser with no backend or paid services.
- Build time: 15–45 minutes with any modern AI assistant.

## 11. Variations and next ideas

- Recurring monthly bills (rent, subscriptions) that auto-populate each month.
- Split-expense mode for couples or roommates.
- Month-over-month bar chart comparison across the last 6 months.

## 12. Safety checklist

- Runs 100% locally in the browser; no financial data is sent to any external server.
- No external scripts, trackers, or third-party CDNs.
- Render all user notes using `textContent` (never `innerHTML`) to prevent XSS.
