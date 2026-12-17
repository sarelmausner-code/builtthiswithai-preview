---
name: "דמות קבועה בכל תמונה"
one_liner: "משחזרים סצנה מתמונת השראה עם אותה דמות, ואז בודקים ידיים, עיניים וגוף."
what_it_does: "בונים תמונה חדשה לפי קומפוזיציה של תמונת השראה, עם דמות שחוזרת על עצמה. קודם יצירת בסיס, אחר כך נעילת זהות או החלפת פנים, ולבסוף בדיקה: מספר ידיים, צבע עיניים, ונאמנות לגוף. אפשר להכין תמונה כל יום בשעה קבועה, אבל שום דבר לא נשלח בלי אישור אנושי. האיורים בכרטיס הזה אינם אדם אמיתי, והמודל המדויק לא פורסם כאן."
problem: "מודלי תמונות משנים פנים, צבע עיניים וגוף בין יצירה ליצירה, ולפעמים מציירים ידיים שגויות. בלי תהליך קבוע אי אפשר להחזיק דמות אחת לאורך סדרה."
models:
  - "מודל יצירת תמונות"
tools:
  - "תמונת השראה"
  - "נעילת זהות"
  - "רשימת בדיקה"
models_detail: "הספק המדויק לא פורסם בכרטיס. בקובץ הפרומפט שתריצו אצלכם יש מקום להכניס את המודל ואת כלי הזהות שבחרתם, בלי לנחש שם."
category: "יצירה ומדיה"
difficulty: "מתקדם"
build_time: "יום ויותר"
needs_paid_services: "כן. מודל תמונות, ולעיתים גם כלי לנעילת זהות."
screenshot_files:
  - "images/character-pipeline.png"
  - "images/character-qa.png"
screenshot_captions:
  - "שלושה שלבים: השראה, יצירת בסיס, ואותה דמות"
  - "בדיקה לפני אישור: ידיים, עיניים וגוף"
screenshot_labels:
  - "איור להמחשה"
  - "איור להמחשה"
credit_mode: "full_name"
creator_name: "שראל מאוסנר"
verification_status: "לא נבדק"
verification_note: "את הקובץ לא הרצנו כאן. הסטטוס יתעדכן רק אחרי בדיקה."
order: 1
---

## 1. Goal and expected result

Build a local pipeline that recreates the composition of a reference image with one recurring character, then blocks publication until a QA check passes.

Success looks like this: a new image keeps the reference layout, the character matches a written character sheet (eye color and body anchors), the hand count is in the allowed set, and no message is sent until a person approves the file.

Use only a character you have rights to: yourself, or an illustrated character you created. Do not use another person's face without their permission. Do not publish a recreation of someone else's photograph unless you have a license. A saved pin can suggest a composition; if you cannot publish a derivative, describe the layout in words or use your own photo. The pictures on the project card are illustrations, not a real person.

The original private tool names were not published. This file rebuilds a functionally equivalent pipeline and leaves the vendor as a placeholder.

## 2. Models and tools

- Image model: `<YOUR_IMAGE_MODEL>`. It must accept a composition reference or a written layout. Cost: unknown for the original project. A free alternative is any local image model that accepts a reference; quality will differ.
- Identity step: `<YOUR_IDENTITY_TOOL>`. This is a face-swap or character-reference feature that takes your own character sheet image. Cost: unknown.
- Vision check: `<YOUR_VISION_MODEL>`, used only to fill a QA JSON file. A person still decides.
- Optional clock: the operating system's scheduler. It prepares a file. It does not send anything.

## 3. Prerequisites and accounts

- An account for the image model, with a key stored only as `<YOUR_IMAGE_API_KEY>`.
- A character reference image you have rights to use. Do not commit a real person's photo to a public repo.
- A folder on your machine. No employer files, no private chat exports.
- Optional, only if you enable the daily variation: a messaging token `<YOUR_MESSAGING_TOKEN>` for a channel you control.

## 4. Architecture

```
reference image or written layout
        + character-sheet.json
        -> base generation -> out/base/
        -> identity step   -> out/identity/
        -> vision QA JSON  -> out/reports/
        -> human approval  -> out/approved/ or out/rejected/
        -> optional send   -> only from out/approved/
```

File tree:

```
character-pipeline/
  character-sheet.json
  references/
  out/base/
  out/identity/
  out/reports/
  out/approved/
  out/rejected/
  out/pending/
  prompts/generate.txt
  prompts/qa.txt
  qa_check.py
```

## 5. Build steps

Step 1. Goal: create the folders and the fictional character sheet.
Command:

```bash
mkdir -p character-pipeline/{references,out/base,out/identity,out/reports,out/approved,out/rejected,out/pending,prompts}
```

Expected result: empty folders, no images yet.

Step 2. Goal: write `character-sheet.json` for an illustrated example, not a real person.
Write the JSON from section 6. Expected result: the file is on disk and contains no photo and no personal name.

Step 3. Goal: generate a base image from a layout you are allowed to use.
Prompt: paste `prompts/generate.txt` into `<YOUR_IMAGE_MODEL>` together with the reference or the written layout.
Expected result: one image in `out/base/`. [CAUTION] This call can spend money.

Step 4. Goal: lock the character.
Command shape, replace the tool with yours:

```bash
<YOUR_IDENTITY_TOOL> --source path/to/your-character-reference.png --target out/base/latest.png --output out/identity/latest.png
```

Expected result: `out/identity/latest.png` shows the same illustrated character. [CAUTION] This call can spend money. Refuse the step if the source image is someone you do not have rights to depict.

Step 5. Goal: ask a vision model for a QA report and record it.
Prompt: paste `prompts/qa.txt` with the identity image.
Expected result: `out/reports/latest.json` and nothing is marked approved yet.

Step 6. Goal: accept or reject with the local checker plus a person.
Command:

```bash
cd character-pipeline && python3 qa_check.py out/reports/latest.json
```

Expected result: the script prints PASS or FAIL. On PASS, a person still looks at the image and moves it to `out/approved/` or `out/rejected/`. The script must not send messages.

Step 7. Goal: check with the user right after building and improve the result from their answers.
Rule for the assistant: right after building and verifying the project, ask the user exactly these two questions, in the user's language, and nothing else:
1. Does it work? If not, write what is not right.
2. What would you like to add or change so it fits you?
In Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?"
When the user answers, fix what is not right first, then make their changes, and give the full updated result again.
Expected result: the user receives the working project followed immediately by those two questions, and any fixes or changes are applied in the next reply.

## 6. Key prompts and instruction files

`character-sheet.json`:

```json
{
  "name": "Example character",
  "kind": "illustration, not a real person",
  "eye_color": "brown",
  "allowed_hands": [0, 1, 2],
  "body_anchors": ["short dark hair", "blue jacket"],
  "note": "Do not replace this with a photo of a real person unless you have the right to use that face."
}
```

`prompts/generate.txt`:

```
Recreate this composition as a new image. Keep the layout, the time of day, and the objects. Do not copy a watermark or a logo. The person in the scene, if any, must be the illustrated example character, not a real individual. No text in the image.
```

`prompts/qa.txt`:

```
Look at the image and the character sheet. Reply with JSON only:
{"hands": 0, "fingers_look_distinct": true, "eye_color": "brown", "body_match": "faithful", "notes": ""}
hands is the number of hands you can see.
body_match is "faithful" or "drifted".
Do not invent a name. If you cannot see the eyes, set eye_color to "unknown".
```

`qa_check.py`:

```python
import json
import sys

report = json.load(open(sys.argv[1], encoding="utf-8"))
sheet = json.load(open("character-sheet.json", encoding="utf-8"))
errors = []
if report.get("hands") not in sheet["allowed_hands"]:
    errors.append("hands")
if str(report.get("eye_color", "")).lower() != sheet["eye_color"].lower():
    errors.append("eye_color")
if report.get("body_match") != "faithful":
    errors.append("body")
if report.get("fingers_look_distinct") is not True:
    errors.append("fingers")
print("PASS" if not errors else "FAIL " + ",".join(errors))
raise SystemExit(0 if not errors else 1)
```

## 7. Configuration and placeholders

| placeholder | what to put there | where to get it |
| --- | --- | --- |
| `<YOUR_IMAGE_MODEL>` | the image model you choose | the vendor you already use |
| `<YOUR_IMAGE_API_KEY>` | that model's key | the vendor's key page |
| `<YOUR_IDENTITY_TOOL>` | a character-reference or face tool you are allowed to use | the tool's own docs |
| `<YOUR_VISION_MODEL>` | a model that can look at an image and return JSON | the same vendor or another one |
| `<YOUR_MESSAGING_CHANNEL>` | Messaging channel or destination ID used only for manual sending after approval | your messaging app or bot settings |
| `<YOUR_MESSAGING_TOKEN>` | only if you enable sending | the channel you control |

## 8. Acceptance tests

Given the example character sheet and a QA JSON whose eye_color is "blue", when you run `python3 qa_check.py` on it, then the process exits with FAIL eye_color and does not write to `out/approved/`.

Given a QA JSON with hands set to 3, when you run the checker, then it fails on hands.

Given a PASS from the checker, when nobody moves the file, then `out/approved/` stays empty.

Given a reference you do not have rights to publish, when you follow step 3, then you stop and use a written layout or your own image instead.

Given the optional daily job is installed, when the clock hits 07:00, then a file may appear in `out/pending/` and no message is sent.

## 9. Known pitfalls and fixes

The original private run's pitfalls were not published. These are the failures this pipeline is built to catch:

- Extra or melted hands: the checker rejects a hand count outside the sheet. Fix: regenerate the base image.
- Eye color drift: the JSON eye color must match the sheet exactly. Fix: rerun the identity step.
- Body drift: `body_match` of "drifted" is a fail even if the face looks right. Fix: tighten the generate prompt with the body anchors.
- A vision model can say PASS incorrectly. Fix: a person looks before anything is approved.
- Sending from the prepare job. Fix: the scheduler never calls a send command.

## 10. Cost and time

Original private cost and time: unknown. Expect a paid image model. Building the folders, prompts, and checker takes a day or more the first time, then minutes per image plus the human look.

## 11. Variations and next ideas

Daily prepare, not daily send. At 07:00 local time, run steps 3 through 5 and write the result to `out/pending/`. Use a fixed caption of your choice, stored in a file `caption.txt`, for example the words "בוקר טוב". [CAUTION] A separate command may later send one approved image through `<YOUR_MESSAGING_CHANNEL>` using `<YOUR_MESSAGING_TOKEN>`. Do not schedule that command. A person runs it only after the file is in `out/approved/`. If the channel would message another person, they need to expect the message.

Other variations: an illustrated character only, with the identity step skipped; a series of seven images reviewed once a week.

## 12. Safety checklist

- [x] secrets removed
- [x] personal data removed
- [x] third-party material linked, not pasted
- [x] no real person's photo is included
- [x] sending and paid calls are marked [CAUTION]
