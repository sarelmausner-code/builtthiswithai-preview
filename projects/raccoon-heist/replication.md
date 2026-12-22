---
name: "שוד הדביבון: משחק תלת-ממד בדפדפן"
one_liner: "דביבון אחד, שלושה לילות, ופח גדול. אוספים שלל, מתחמקים מפנסים ומספיקים לפני הבוקר."
what_it_does: "משחק תלת-ממד שרץ בדפדפן, במחשב ובטלפון. אוספים מטבעות, יהלומים, דגים וסופגניות מהחצרות, ומביאים אותם לפח הגדול. שומרים מסתובבים עם פנסים, ומה שרואים באלומה הוא בדיוק מה שהם רואים. אפשר להתחבא בשיחים או מאחורי בתים. ככל שסוחבים יותר, רצים לאט יותר, ובכל לילה מתווסף שומר."
problem: "נראה שמשחק תלת-ממד דורש צוות, מנוע ומודלים. הפרויקט מראה איך תיאור טוב במילים מספיק למשחק שלם, כשכל הדמויות והבתים נבנים בקוד."
models:
  - "Claude"
tools:
  - "HTML"
  - "JavaScript"
  - "Three.js"
  - "Web Audio API"
models_detail: "המשחק המקורי Raccoon Heist של Simon Willison נבנה עם Claude Fable 5, עם תמונות מ-gpt-image-2. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן, בלי תמונות חיצוניות."
category: "כיף ומשחקים"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "לא. צריך חיבור לאינטרנט כדי לטעון את Three.js."
screenshot_files:
  - "images/raccoon-heist-desktop.png"
  - "images/raccoon-heist-mobile.png"
screenshot_captions:
  - "הדביבון בדרך לשלל, עם אלומות הפנסים של השומרים, במחשב."
  - "הדביבון בדרך לשלל, עם אלומות הפנסים של השומרים, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Simon Willison"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://simonwillison.net/2026/Aug/5/raccoon-heist/"
facts_checked_on: "22.12.2026"
order: 20
---

## 1. Goal and expected result

Build a small 3D stealth game in one HTML file. A raccoon collects loot in a night neighbourhood, avoids guards with flashlights and brings the loot to a dumpster before dawn, over three nights.

## 2. Models and tools

- Original project: Simon Willison, https://simonwillison.net/2026/Aug/5/raccoon-heist/
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, JavaScript, Three.js, Web Audio API.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- Three.js from jsDelivr through an import map. Everything else is in the file.
- All models are built in code from simple solids with flat shading.
- Collisions: circles against rectangles on the ground.
- Guards follow waypoints. Seeing means distance, angle and a clear line to the player, tested against the same rectangles.
- A game state object: night, time, bag, banked points, lives.

## 5. Build steps

1. Build the scene: ground, road, four houses, trees, bushes, fence and dumpster.
2. Build the raccoon with a striped tail and walking legs, and a camera from above and behind.
3. Add movement and collisions for keyboard and a touch joystick.
4. Add loot, the bag, the slowdown and the dumpster.
5. Add guards with a visible light cone that matches exactly what they see.
6. Add three nights, a timer, lives, sounds, a best score and the end screens.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a small 3D stealth game in one HTML file. A raccoon collects loot in a night neighbourhood, avoids guards with flashlights and brings the loot to a dumpster before dawn, over three nights.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Goal**: bring 40, then 60, then 85 points to the dumpster, 80 seconds per night. One more guard is added every night, starting with three.
> 2. **Loot**: coin 5, donut 8, fish 10, gem 15. Every item carried slows the raccoon by 5%, up to 35%.
> 3. **Guards**: walk a route with a flashlight cone on the ground. The cone turns from yellow to red while the raccoon is seen, and after 0.4 seconds it is caught.
> 4. **Hiding**: inside a bush or behind a house or a tree the guards cannot see the raccoon.
> 5. **Caught**: lose one of three lives, the loot returns to its place, and there is a short time of protection.
> 6. **Controls**: arrows or WASD, and an on-screen joystick on touch devices.
> 7. **Sound**: short synthesized effects only, started after the first tap.
> 8. **Look**: low-poly night neighbourhood, warm windows, moonlight with shadows, and an original raccoon character.
> 9. **Screens**: title, score display, win and lose, with the best score saved on the device.
>
> Check your work against these tests before delivering:
> - The title screen loads with no console errors.
> - Walking over loot adds it to the bag, and reaching the dumpster banks it.
> - Standing in a light cone costs one life. Standing in a bush does not.
> - The raccoon cannot walk through houses, and all the loot can be reached.
> - When the time runs out the game ends and offers another round.
> - At 390px the joystick works and the score is readable.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Three.js version: `0.170.0`.
- Night length: `80` seconds. Goals: `40`, `60`, `85`.
- Storage key: `btwai_raccoon_best_v1`.

## 8. Acceptance tests

1. The title screen loads with no console errors.
2. Walking over loot adds it to the bag, and reaching the dumpster banks it.
3. Standing in a light cone costs one life. Standing in a bush does not.
4. The raccoon cannot walk through houses, and all the loot can be reached.
5. When the time runs out the game ends and offers another round.
6. At 390px the joystick works and the score is readable.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Unfair catches**: draw the cone from the same numbers used for the detection.
- **Houses hide the player**: raise the camera until the roof no longer blocks the view.
- **Slow phones**: limit the pixel ratio and the shadow map size.
- **Opening the file directly**: Three.js needs an internet connection.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 2 to 5 hours including changes.

## 11. Variations and next ideas

- A dog that follows the scent.
- Two players on one screen.
- A new neighbourhood for every night.

## 12. Safety checklist

- No accounts and no data collection. The best score stays on the device.
