---
name: "זכוכית מחורצת: אפקט לתמונות ולווידאו"
one_liner: "מעלים תמונה או וידאו ורואים אותם דרך זכוכית מחורצת, עם שליטה מלאה והורדה כ-PNG."
what_it_does: "עורך תמונות שמדמה זכוכית מחורצת, אפקט נפוץ בפוסטרים ובאתרים. בוחרים חריצים ישרים, גליים או ריבועים, ומכוונים רוחב, עיוות, זווית, טשטוש, ברק ופיזור צבע. יש חמישה סגנונות מוכנים, כולל רשת נקודות של דפוס. לחיצה ארוכה מראה את המקור, ומורידים קובץ PNG. עובד גם על וידאו, בתצוגה חיה."
problem: "כדי לקבל את האפקט הזה בתוכנות עיצוב צריך תוסף או הרבה שכבות. כאן גוררים תמונה, מזיזים כמה מחוונים, והתוצאה מיידית."
models:
  - "Claude"
  - "Gemini"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "WebGL"
models_detail: "הפרויקט המקורי של Abduzeedo נבנה עם Gemini, ‏Claude Code ו-Antigravity. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן."
category: "יצירה ומדיה"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. העיבוד נעשה בכרטיס המסך של המכשיר, והתמונות לא עולות לשרת."
screenshot_files:
  - "images/reeded-glass-desktop.png"
  - "images/reeded-glass-mobile.png"
screenshot_captions:
  - "אפקט הזכוכית על איור פרחים, במחשב."
  - "אפקט הזכוכית על איור פרחים, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Abduzeedo"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://abduzeedo.com/node/89048"
facts_checked_on: "22.12.2026"
order: 19
---

## 1. Goal and expected result

Build a single-file photo tool (`index.html`) that shows an image or a video through reeded glass, in real time with a WebGL shader, and exports a PNG at the image resolution.

## 2. Models and tools

- Original project: Abduzeedo, https://abduzeedo.com/node/89048
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, WebGL.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- One WebGL canvas and one fragment shader. No libraries.
- The shader divides the picture into ribs, bends the sampling position inside each rib like a lens, then adds blur, light and colour split.
- All sizes are relative to the picture width, so the export looks like the preview.
- Three built-in pictures are drawn in code, so the page never opens empty.

## 5. Build steps

1. Draw a built-in picture and show it on the canvas.
2. Write the rib displacement, then the wavy and square patterns.
3. Add blur along the ribs, a highlight, a dark edge and colour split.
4. Add the halftone layer.
5. Add sliders, presets and the before button.
6. Add upload by button and by drag, video support and PNG download.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file photo tool (`index.html`) that shows an image or a video through reeded glass, in real time with a WebGL shader, and exports a PNG at the image resolution.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Input**: upload or drag an image or a video. Scale the image down to 2400px on the long side.
> 2. **Patterns**: straight, wavy and squares.
> 3. **Sliders**: rib width, distortion, angle, blur, shine, colour split and halftone, each showing its value.
> 4. **Presets**: five looks that set all the sliders.
> 5. **Before**: hold a button to see the original.
> 6. **Video**: show the effect live while the video plays in a loop, muted.
> 7. **Export**: download a PNG of the current frame.
> 8. **Design**: a white tool panel and a large picture. On a phone the picture stays at the top while the sliders scroll.
>
> Check your work against these tests before delivering:
> - The page opens with a picture and the effect already on.
> - Every slider changes the picture immediately.
> - The PNG has the same size as the canvas, for example 1500×1125, and is not empty.
> - Holding the before button shows the original, and releasing it brings the effect back.
> - At 390px the picture stays visible while moving the sliders.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Maximum side: `2400` px, or less if the device supports less.
- Default: width 34, distortion 110, blur 35, shine 35, colour split 25.

## 8. Acceptance tests

1. The page opens with a picture and the effect already on.
2. Every slider changes the picture immediately.
3. The PNG has the same size as the canvas, for example 1500×1125, and is not empty.
4. Holding the before button shows the original, and releasing it brings the effect back.
5. At 390px the picture stays visible while moving the sliders.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Empty PNG**: WebGL clears the canvas. Draw again right before saving.
- **Upside down picture**: flip the vertical coordinate in the shader.
- **Edges**: mirror the picture outside its borders so there are no smeared lines.
- **Large photos**: respect the maximum texture size of the device.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 1 to 2 hours including changes.

## 11. Variations and next ideas

- Record the video with the effect.
- Text over the glass for posters.
- A CSS version for websites.

## 12. Safety checklist

- Files stay on the device.
- Use pictures you have the right to edit.
