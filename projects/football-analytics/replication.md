---
name: "אחרי השריקה: ניתוח כדורגל"
one_liner: "טבלאות, הפתעות וסיכויי ניצחון מתוך תוצאות אמיתיות: מונדיאל 2026 וחמש ליגות באירופה."
what_it_does: "בוחרים טורניר או ליגה ורואים מה מסתתר מאחורי התוצאות. הדף מחשב כמה כל קבוצה חזקה בהתקפה ובהגנה, נותן סיכוי לניצחון ולכל תוצאה, ומשווה למה שקרה באמת. יש טבלאות, כרטיס לכל קבוצה, ההפתעות הגדולות, ובמונדיאל גם מלכי השערים והדקות שבהן נופלים שערים. הנתונים מגיעים ממאגר פתוח שמתנדבים מעדכנים, ולכן העונה הנוכחית יכולה לפגר. הדף מציין מתי הייתה התוצאה האחרונה."
problem: "אתרי התוצאות מראים מי ניצח, ולא אם זה היה צפוי. כאן רואים במספרים אם הקבוצה שלכם באמת טובה או שרק היה לה לוח משחקים קל."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "SVG"
  - "openfootball"
models_detail: "הפרויקט המקורי של Adrian W ואביו נבנה עם Claude Code. המקור לא מפרט את היכולות, ולכן האפיון שלנו. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן."
category: "כיף ומשחקים"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "לא. הנתונים פתוחים וחינמיים."
screenshot_files:
  - "images/football-analytics-desktop.png"
  - "images/football-analytics-mobile.png"
screenshot_captions:
  - "השוואה בין ספרד לארגנטינה לפי נתוני מונדיאל 2026, במחשב."
  - "השוואה בין ספרד לארגנטינה לפי נתוני מונדיאל 2026, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Adrian W"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://app.therundown.ai/community/posts/e2230d06-3cb5-4c60-b575-782fe27f2112"
facts_checked_on: "22.12.2026"
order: 30
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew that analyses real football results. It compares two teams, shows tables and team cards, and finds the biggest surprises.

## 2. Models and tools

- Original project: Adrian W, https://app.therundown.ai/community/posts/e2230d06-3cb5-4c60-b575-782fe27f2112
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, SVG, openfootball.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- The 2026 World Cup results are embedded in the file. Leagues load from openfootball when chosen.
- `load()` brings the different score formats to one structure: 90 minutes, extra time, penalties.
- `fit()` gives every team an attack and a defence number, by repeated calculation against the strength of its opponents, pulled to the average when there are few games.
- `pred()` uses the Poisson distribution for the chance of every score.

## 5. Build steps

1. Download the World Cup file and embed it.
2. Write `load()` and `stats()` and check the table against a known final table.
3. Write `fit()` and `pred()`.
4. Build the comparison with the probability bar and the score grid.
5. Build the tables, the team card, surprises, top scorers and goal times.
6. Add the leagues, with a clear message when loading fails.
7. Add Hebrew names for the teams.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew that analyses real football results. It compares two teams, shows tables and team cards, and finds the biggest surprises.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Data**: use only real downloaded data. If you have no internet access, ask the user to download the files in section 7. Never fill in results from memory.
> 2. **Freshness**: always show the number of games and the date of the last result in the data.
> 3. **Comparison**: chance to win, draw and lose, expected goals, a grid of scores from 0 to 5, and the real games between the two teams. In a league the first team is at home.
> 4. **Tables**: World Cup groups or a league table, calculated from the results, with the last five games.
> 5. **Team card**: wins, goals, attack and defence against the average, recent games, goal times and scorers when the data has them.
> 6. **Surprises**: the results with the lowest calculated chance.
> 7. **Own goals**: count for the team score and not for the scorer list.
> 8. **Honesty**: say that this is simple statistics from goals only, and not for betting.
> 9. **Design**: grass stripes in the header, red against blue in the comparison, green for everything else.
>
> Check your work against these tests before delivering:
> - The World Cup has 104 games and 308 goals.
> - Mexico finishes first in group A with 9 points.
> - In the 2025/26 English league Arsenal is first with 85 points from 38 games.
> - The three chances always add up to 100 percent, and in the World Cup swapping the teams swaps the result.
> - Without internet the World Cup works, and choosing a league shows a clear message.
> - At 390px wide there is no horizontal scroll.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- World Cup: `https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json`
- Leagues: `https://raw.githubusercontent.com/openfootball/football.json/master/2025-26/en.1.json`. Codes: en, es, de, it, fr.
- The data is in the public domain.

## 8. Acceptance tests

1. The World Cup has 104 games and 308 goals.
2. Mexico finishes first in group A with 9 points.
3. In the 2025/26 English league Arsenal is first with 85 points from 38 games.
4. The three chances always add up to 100 percent, and in the World Cup swapping the teams swaps the result.
5. Without internet the World Cup works, and choosing a league shows a clear message.
6. At 390px wide there is no horizontal scroll.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Two score formats**: sometimes `score` is an object with `ft` and sometimes a list. Support both.
- **Extra time**: calculate strength from 90 minutes only.
- **Few games**: a team with three wins looks unbeatable. Pull it to the average.
- **Scores in Hebrew**: 2:1 can flip. Keep the first team's score on the right, next to its name.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 2 to 5 hours including changes.

## 11. Variations and next ideas

- Your own neighbourhood league from a table.
- A guessing game with friends against the computer.
- A chart of points along the season.

## 12. Safety checklist

- The probabilities are not a betting recommendation.
- The data is updated by volunteers and can have mistakes.
- The browser contacts GitHub only when a league is chosen.
