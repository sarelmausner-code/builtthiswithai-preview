---
name: "לוח לבן: פתקים, חצים ומצגות"
one_liner: "לוח אינסופי בדפדפן: פתקים, צורות, חצים שנצמדים וציור חופשי, עם מצב מצגת וייצוא לתמונה."
what_it_does: "לוח בלי גבולות שרץ בקובץ אחד. לחיצה אחת פותחת פתק וכבר אפשר לכתוב, גם בטלפון. מוסיפים צורות וציור בעט, ומחברים בחצים שזזים יחד עם הצורות. אפשר להתחיל מתבנית כמו סיעור מוחות, תרשים זרימה או בעד ונגד, להציג את הלוח כשקופיות, ולייצא תמונה או קובץ. הלוח נשמר בדפדפן. זה לוח לאדם אחד: אין עבודה משותפת בזמן אמת, אבל אפשר לשלוח את הקובץ הלאה."
problem: "כלי לוח מוכרים דורשים הרשמה, ובחינם נותנים מספר מוגבל של לוחות. כשצריך לסדר מחשבה או לצייר תהליך מהר, עדיף דף שנפתח מיד."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "SVG"
models_detail: "הפרויקט המקורי הוא היום העשירי בסדרה 30 Days of Vibe Coding של Nuno. המקור לא מציין באיזה מודל הוא נבנה. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן."
category: "פרודוקטיביות"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "לא. הכול רץ ונשמר בדפדפן."
screenshot_files:
  - "images/whiteboard-desktop.png"
  - "images/whiteboard-mobile.png"
screenshot_captions:
  - "סיעור מוחות עם שישה פתקים סביב רעיון מרכזי, במחשב."
  - "סיעור מוחות עם שישה פתקים סביב רעיון מרכזי, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Nuno"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://buttondown.com/nuno/archive/30-days-of-vibe-coding-day-10-miro-clone/"
facts_checked_on: "22.12.2026"
order: 23
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) with an infinite whiteboard in Hebrew. One person can place notes and shapes, connect them with arrows, draw, present the board as slides, and export it.

## 2. Models and tools

- Original project: Nuno, https://buttondown.com/nuno/archive/30-days-of-vibe-coding-day-10-miro-clone/
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, SVG.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- State: a flat array of objects (note, rectangle, ellipse, diamond, text, frame, pen, link) and a view with x, y and zoom.
- A link stores only the two object ids. Its path is computed on every draw, so it follows the shapes.
- Rendering is one SVG redrawn from state. Text is wrapped in code with canvas `measureText`, so the exported picture looks the same.
- Undo and redo keep snapshots of the state. The board is saved in `localStorage`.

## 5. Build steps

1. Build pan, wheel zoom, pinch zoom and the dotted grid.
2. Add the shapes, selection, moving, resizing and snapping to a grid.
3. Add writing. On a computer the text box sits on the object. On a phone it is a large box at the top of the screen, above the keyboard.
4. Add arrows that end at the edge of each shape. Releasing an arrow on empty space creates a new connected note.
5. Add the pen, colours, duplicate, delete, undo and redo.
6. Add frames and the presentation mode.
7. Add templates, PNG export, and saving and opening a file.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) with an infinite whiteboard in Hebrew. One person can place notes and shapes, connect them with arrows, draw, present the board as slides, and export it.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **First screen**: one large button, "write a first note". Pressing it opens the note and the keyboard at once.
> 2. **Tools**: only six, each with an icon and a word: note, text, shape, arrow, pen, move. Choosing note, text or a shape places it in a free spot on the screen and starts writing at once, with no second tap.
> 3. **Writing**: on a phone, one tap on a note opens it for writing. On a computer, typing with nothing open writes in the selected note or in a new one. A clear "done" button closes the box.
> 4. **Text**: Hebrew text wraps inside the shape and shrinks when it is long.
> 5. **Arrows**: tap one shape and then the other, or drag between them. Show a short hint while choosing. Arrows follow the shapes when they move. Deleting a shape deletes its arrows.
> 6. **Selection**: click, shift-click, and shift-drag for several objects. Moving a frame moves what is inside it.
> 7. **Keyboard**: Ctrl+Z, Ctrl+Y, Ctrl+D, Delete, arrow keys, and Escape to finish writing. Shortcuts must work with a Hebrew keyboard layout. Plain letters always write and are never shortcuts.
> 8. **Presentation**: each frame is a slide, ordered from right to left. Move with buttons or arrow keys.
> 9. **Templates**: brainstorm, flowchart, pros and cons, short presentation.
> 10. **Export**: PNG picture and a JSON file that can be opened again.
> 11. **Design**: warm paper background, thick dark outlines, note colours like real sticky notes. On a phone the tools sit at the bottom.
>
> Check your work against these tests before delivering:
> - On a phone: one tap on the first button and the keyboard is open. Type, press done, and the text is on the note.
> - Drag an arrow from a note to empty space: a new note appears, already connected.
> - Move a shape: its arrows follow. Undo returns it to its place.
> - Export a PNG: Hebrew text is complete and in the right place.
> - Reload the page: the board is still there.
> - Present a template with three frames and move between them with the arrow keys.
> - At 390px wide there is no horizontal scroll, and two fingers zoom the board.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Storage key: `btwai_board_v1`.
- Grid step: 12 units.
- Undo history: 100 steps.

## 8. Acceptance tests

1. On a phone: one tap on the first button and the keyboard is open. Type, press done, and the text is on the note.
2. Drag an arrow from a note to empty space: a new note appears, already connected.
3. Move a shape: its arrows follow. Undo returns it to its place.
4. Export a PNG: Hebrew text is complete and in the right place.
5. Reload the page: the board is still there.
6. Present a template with three frames and move between them with the arrow keys.
7. At 390px wide there is no horizontal scroll, and two fingers zoom the board.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **The keyboard does not open on an iPhone**: focus the text box directly inside the click event. Focusing after a timer does not open it.
- **Lost taps**: if the drawing is rebuilt on every change, listen on a fixed layer above it and find the object by its position.
- **Text in the exported picture**: HTML inside SVG can fail in some browsers. Use real SVG text.
- **Shortcuts in Hebrew**: check `event.code` and not `event.key`.
- **Pinch while drawing**: when a second finger lands, cancel the pen line.
- **Opened files**: check every field before drawing it.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 2 to 5 hours including changes.

## 11. Variations and next ideas

- Shared editing with friends in real time (needs a server).
- Pictures on the board.
- A voting mode with dots.

## 12. Safety checklist

- The board stays in the browser and is not uploaded.
- Escape all text before putting it in the page.
- Saving in the browser can be erased. Offer a file for important boards.
