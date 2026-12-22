---
name: "העיתון שלי: עיתון יומי לקורא אחד"
one_liner: "ה־AI שלכם אוסף חדשות לפי מה שמעניין אתכם, והדף מעמד אותן כעיתון עם מזג אוויר וסודוקו."
what_it_does: "דף שנראה כמו עיתון מודפס. כותבים מה מעניין אתכם, מעתיקים הוראות מוכנות לצ'אט שיודע לחפש ברשת, ומדביקים את התשובה. הדף מסדר אותה בכותרת ראשית, מדורים וקישורים למקורות. בצד יש תחזית, \"היום לפני שנים\" מוויקיפדיה וסודוקו חדש בכל יום. אפשר להוסיף כתבות משלכם ולהדפיס לדף A4. הגיליון הראשון הוא דוגמה ולא חדשות אמיתיות."
problem: "פיד החדשות לא נגמר, ורוב מה שיש בו לא קשור אליכם. עיתון אישי נותן שבע כתבות בנושאים שבחרתם, ואז נגמר."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "Open-Meteo"
  - "Wikipedia API"
models_detail: "הפרויקט המקורי OpenPaper של falense הוא תוסף ל־Claude Code, שבו Claude בוחר ומדרג את הכתבות. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן. היא עובדת גם עם צ'אט רגיל."
category: "יצירה ומדיה"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. צריך צ'אט AI שיודע לחפש ברשת, וגם גרסה חינמית מספיקה אם יש בה חיפוש."
screenshot_files:
  - "images/my-newspaper-desktop.png"
  - "images/my-newspaper-mobile.png"
screenshot_captions:
  - "גיליון לדוגמה עם כתבה ראשית, תחזית ופינת היסטוריה, במחשב."
  - "גיליון לדוגמה עם כתבה ראשית, תחזית ופינת היסטוריה, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "falense"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://github.com/falense/openpaper"
facts_checked_on: "22.12.2026"
order: 24
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew that turns the answer of an AI chat into a personal daily newspaper. The user sets interests, copies ready instructions to an AI chat with web search, pastes the answer, and gets a printed-style page.

## 2. Models and tools

- Original project: falense, https://github.com/falense/openpaper
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, Open-Meteo, Wikipedia API.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- State: newspaper name, interests, excluded topics, city, articles, issue number. Saved in `localStorage`.
- `prompt()` writes the instructions for the AI chat, including the exact JSON structure to return.
- `parse()` finds the JSON in the pasted answer, checks it, and cuts fields that are too long.
- Side column: Open-Meteo forecast, Hebrew Wikipedia page of today's date, and a 6 by 6 sudoku made from the date.

## 5. Build steps

1. Build the newspaper layout with a lead story, two text columns and a side column.
2. Write the settings and the instructions generator.
3. Write the parser, with clear messages when the answer is broken.
4. Add the forecast and the history corner. Each one can fail without breaking the page.
5. Write the sudoku generator and check that every puzzle has one solution.
6. Add manual articles, reordering, deleting and a print stylesheet.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew that turns the answer of an AI chat into a personal daily newspaper. The user sets interests, copies ready instructions to an AI chat with web search, pastes the answer, and gets a printed-style page.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Instructions for the AI**: today's date, the interests, what to leave out, 7 articles from the last day, written in its own words, with a source name and a full link for each. Tell it not to invent and to skip a story without a source.
> 2. **Answer**: accept extra text and code marks around the JSON. If it is broken, say what to ask the AI.
> 3. **Page**: the first article is the lead. Every article shows its section, title, text and a link to its source.
> 4. **Side column**: today's weather and three more days, four events from this date in history, and the daily sudoku with instant checking.
> 5. **First visit**: a sample issue with general texts, clearly marked as not real news.
> 6. **My own article**: section, title, text and an optional link.
> 7. **Print**: one A4 page for a normal issue.
> 8. **Design**: a real newspaper look with a serif font, thin rules, a drop cap and one red accent. One column on a phone.
>
> Check your work against these tests before delivering:
> - Paste a valid answer with text before and after it: the issue is built.
> - Paste a normal sentence: a clear message appears and the current issue stays.
> - An article title with HTML in it is shown as text, and a `javascript:` link is not shown.
> - Every daily sudoku has exactly one solution.
> - Without internet the newspaper opens, and the side column says what did not load.
> - The sample issue prints on one A4 page.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Weather: `https://api.open-meteo.com/v1/forecast`, free for non-commercial use.
- History: `https://he.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&origin=*&format=json&titles=...`
- Storage key: `btwai_paper_v1`.

## 8. Acceptance tests

1. Paste a valid answer with text before and after it: the issue is built.
2. Paste a normal sentence: a clear message appears and the current issue stays.
3. An article title with HTML in it is shown as text, and a `javascript:` link is not shown.
4. Every daily sudoku has exactly one solution.
5. Without internet the newspaper opens, and the side column says what did not load.
6. The sample issue prints on one A4 page.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **News sites block direct reading**: a page in the browser usually cannot fetch their feeds. Let the AI chat do the search.
- **Quotes inside Hebrew text**: they break JSON. Ask the AI to use Hebrew quote marks.
- **Mistakes by the AI**: always show the link so the reader can check.
- **History page**: it also has lists of births and deaths. Take only the events section.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 2 to 4 hours including changes.

## 11. Variations and next ideas

- A weekend issue with longer articles.
- A family newspaper with stories from the children.
- A crossword from the words of the day.

## 12. Safety checklist

- Interests stay in the browser until the user copies them to the chat.
- Allow only http and https links.
- Mark sample text clearly so nobody takes it for news.
- AI summaries can be wrong. Check the source before sharing.
