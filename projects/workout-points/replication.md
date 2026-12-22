---
name: "נקודה על אימון: יומן אימונים עם ניקוד"
one_liner: "מקבלים נקודות על כל אימון, מאבדים קצת כשמפספסים, ורואים אילו שרירים עוד מחכים לתור."
what_it_does: "בוחרים ימי אימון ורושמים מה עשיתם. כל אימון שווה 10 נקודות ועוד נקודה לכל תרגיל, עד 15. יום מתוכנן שעבר בלי אימון מוריד 5, עד 10 בשבוע, ויום חופש לא מוריד כלום. ציור הגוף מראה מה בהתאוששות, מה עבד השבוע ומה מחכה, והיומן זוכר את המשקל מהפעם הקודמת."
problem: "קל להתחיל להתאמן וקשה להמשיך. יומן עם ניקוד הופך כל הגעה למשהו שרואים, ומראה גם אם שוב דילגתם על הרגליים."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "SVG"
models_detail: "הפרויקט המקורי GYMapp של Mauro Di Pietro נבנה עם Claude ו־Claude Code. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן."
category: "פרודוקטיביות"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. הכול נשמר בדפדפן."
screenshot_files:
  - "images/workout-points-desktop.png"
  - "images/workout-points-mobile.png"
screenshot_captions:
  - "לוח הניקוד, השבוע ומצב השרירים, עם נתונים לדוגמה, במחשב."
  - "לוח הניקוד, השבוע ומצב השרירים, עם נתונים לדוגמה, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Mauro Di Pietro"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://towardsdatascience.com/fitness-app-claude/"
facts_checked_on: "22.12.2026"
order: 25
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew that logs workouts and turns them into points. The user sees the week, the score over time, and which muscles were trained lately.

## 2. Models and tools

- Original project: Mauro Di Pietro, https://towardsdatascience.com/fitness-app-claude/
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, SVG.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- State: start date, weekly plan with the date it started, days off, workouts. Saved in `localStorage`.
- `ledger()` rebuilds all points from the workouts every time, so deleting or adding a past workout stays correct.
- A table of exercises, each with the muscles it trains.
- An SVG body, front and back, coloured by days since each muscle was trained.

## 5. Build steps

1. Write the exercise table and the workout form, with the last numbers filled in.
2. Write `ledger()` with the point rules and test it.
3. Build the week row and the score circle with levels.
4. Draw the body and colour it.
5. Add the score chart, the list of recent workouts, and the plan.
6. Add days off, backup and restore.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew that logs workouts and turns them into points. The user sees the week, the score over time, and which muscles were trained lately.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Points**: 10 for a workout and 1 for each exercise, up to 15. A second workout on the same day adds nothing.
> 2. **Missed days**: a planned day that passed without a workout takes 5 points, at most 10 in a week. The score never goes below zero. A workout on another day of the same week covers a missed day.
> 3. **Days off**: one button for today. A day off takes no points. Write next to it that rest is part of training.
> 4. **Plan**: seven day buttons. A change applies from today and never changes past points.
> 5. **Muscles**: up to a day is recovering, up to six days is trained this week, more is waiting. Suggest one or two muscles for next time.
> 6. **Workout form**: exercises with sets, repetitions and weight, starting from the last workout.
> 7. **Design**: dark gym look, the score on a weight plate, one yellow accent. Large buttons for use between sets.
>
> Check your work against these tests before delivering:
> - A workout with three exercises gives 13 points.
> - Three missed days in one week take 10 points and not 15.
> - A day off on a planned day takes nothing.
> - Changing the plan today does not change last week's points.
> - Two workouts on the same day give points once.
> - Reload the page: the workouts are still there.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Point rules: in `ptsOf()` and `ledger()`.
- Storage key: `btwai_gym_v1`.
- Levels start at 0, 60, 150, 300, 500, 800 and 1200 points.

## 8. Acceptance tests

1. A workout with three exercises gives 13 points.
2. Three missed days in one week take 10 points and not 15.
3. A day off on a planned day takes nothing.
4. Changing the plan today does not change last week's points.
5. Two workouts on the same day give points once.
6. Reload the page: the workouts are still there.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Saving only the total**: it goes wrong after a deletion. Always calculate from the list of workouts.
- **Dates**: work with local dates at noon, or a day can move.
- **Punishing rest**: without days off and a weekly limit, the game pushes people to overtrain.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 1 to 3 hours including changes.

## 11. Variations and next ideas

- Points together with a partner.
- A timer between sets.
- A chart of the weight for each exercise.

## 12. Safety checklist

- The app is a log. It does not give medical advice or a training plan.
- Workouts stay in the browser and are not uploaded.
- Stop when something hurts, and ask a professional about pain or a medical condition.
