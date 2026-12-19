---
name: "הפתעה יומית מתוזמנת בוואטסאפ עם תמונות מותאמות אישית"
one_liner: "מערכת שמייצרת מראש סדרת תמונות מותאמות אישית, מעבירה בקרת איכות, ושולחת הפתעה יומית מתוזמנת בוואטסאפ בשעה קבועה."
what_it_does: |
  מערכת אוטומטית שמכינה מראש בנק של תמונות מותאמות אישית (ואופציונלית גם קובצי אודיו/שירים) עם זהות ויזואלית עקבית, מעבירה כל תוצר בדיקת איכות לפני אישור, ושומרת תור שליחה יומי לפי תאריך.
  בכל בוקר בשעה קבועה, שגרה אוטומטית בודקת שחיבור WhatsApp Web פעיל ושולחת לנמען/ת את התמונה של אותו יום עם כיתוב קבוע, בלי טקסט על גבי התמונה עצמה.
problem: |
  לשלוח כל בוקר מחווה יצירתית ומקורית בוואטסאפ דורש זמן, עקביות והשקעה יומיומית, וקל לפספס או להתפשר על איכות התמונות.
  המערכת מפרידה בין שלב היצירה והאישור מראש לבין השליחה האוטומטית היומית, כך שהתוצאה תמיד איכותית, נבדקת מראש, ונשלחת בזמן.
models:
  - "bytedance/seedream/v5/pro/edit (via fal.ai)"
  - "Grok Bot"
tools:
  - "fal.ai (fal_client)"
  - "Python 3"
  - "WhatsApp Web"
  - "Grok Bot (Routines)"
category: "אוטומציה"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "כן — fal.ai ליצירת ועריכת תמונות בתשלום לפי שימוש (אפשר להחליף ביצירה ידנית בכל מחולל תמונות חינמי ולהשתמש רק בחלק התזמון והשליחה)"
screenshot_captions:
  - "התוצאה המותאמת אישית: הדמויות משולבות בסצנת הרפרנס בשחור-לבן."
  - "תמונת הרפרנס המקורית שעל בסיסה נוצרה ההתאמה."
credit_mode: "full_name"
creator_name: "Sarel Mausner"
link_website: "https://builtthiswithai.com"
verification_status: "לא נבדק"
---

## 1. Goal and expected result

Build an end-to-end daily personalized media pipeline that:
1. Generates a multi-angle studio character reference set from user-supplied source photos so the subject's identity stays consistent across scenes.
2. Batch-generates a week or month of themed vertical images (suitable for mobile screens and desktop viewing) with zero text or watermarks on the images.
3. Runs a mandatory quality assurance (QA) pass on every generated image (checking identity consistency, hands/anatomy, and absence of text/artifacts) and waits for explicit user approval before queuing.
4. Stores approved files in a dated send queue (`schedule.txt` + `send_queue/`).
5. Runs a scheduled daily routine that verifies the WhatsApp Web session is connected beforehand, sends the day's approved image (or optional audio file) with one fixed caption at the configured local time, logs the send status, and alerts the owner immediately before send time if any technical issue occurs.

Success looks like:
- Consistent visual identity across all queued images.
- Every queued item approved by the user before any send occurs.
- Reliable daily delivery on time, with zero duplicate sends and proactive failure alerts.
- Full compatibility across phones (iPhone/Android WhatsApp mobile) and desktop browsers.

## 2. Models and tools

- **bytedance/seedream/v5/pro/edit** (via `fal.ai` API / `fal_client` Python SDK): Used for multi-reference studio turnaround generation and themed scene image editing. Paid pay-per-use service. Free alternative: generate images manually with any free image-to-image tool and drop the approved files directly into `send_queue/`.
- **Python 3** (`fal_client`, standard library `urllib.request`, `concurrent.futures`): Runs batch reference-sheet and scene-generation scripts. Free.
- **WhatsApp Web** (persistent signed-in browser session): Delivers the daily image or audio message to the chosen recipient. Free.
- **AI Assistant with Scheduled Routines** (e.g., Grok Bot, or any AI assistant + local `cron` / GitHub Actions / Zapier / Make): Coordinates scripts, runs QA checks, manages the approval queue, and triggers the daily send routine. Free alternatives for scheduling: OS `cron` / LaunchAgent / Task Scheduler.

## 3. Prerequisites and accounts

- A `fal.ai` account with an API key (`<YOUR_FAL_KEY>`) and pre-approved budget balance (only required for automated paid image generation).
- Python 3.10+ with `fal-client` installed (`pip install fal-client`).
- 2 to 4 clear, consenting source photos of the subject (saved locally in `project/source_photos/`, never uploaded to public repos).
- A WhatsApp account signed into WhatsApp Web in a persistent browser session.
- Recipient contact name or chat identifier (`<RECIPIENT_CONTACT>`), desired daily send time (`<SEND_TIME_LOCAL>`), timezone (`<USER_TIMEZONE>`), and fixed daily caption (`<DAILY_CAPTION>`).

## 4. Architecture

Data flow:
`source_photos/` -> `build_ref_sheet.py` (multi-angle studio refs) -> User approval -> `generate_batch.py` (themed daily scenes) -> QA inspection + User approval -> `send_queue/` + `schedule.txt` -> Daily scheduled routine (pre-send health check -> WhatsApp Web send -> mark `SENT` in `schedule.txt`).

Final file tree:
```text
daily-surprise/
├── source_photos/
│   ├── ref_1.jpg
│   └── ref_2.jpg
├── refs/
│   ├── face_front.png
│   ├── face_34.png
│   ├── face_profile.png
│   ├── face_back.png
│   ├── body_front.png
│   ├── body_34.png
│   ├── body_side.png
│   └── body_back.png
├── scripts/
│   ├── build_ref_sheet.py
│   └── generate_batch.py
├── drafts/
│   └── (unapproved generated scenes for QA review)
├── send_queue/
│   ├── 2026-01-01_scene1.png
│   ├── 2026-01-02_scene2.png
│   └── (optional) 2026-01-07_song.mp3
├── schedule.txt
└── README.md
```

## 5. Build steps

### Step 1: Create project folders and reference photos
- **Goal:** Prepare the local directory structure and place 2 to 4 clear, consenting source photos of the subject in `source_photos/`.
- **Command:**
  `mkdir -p daily-surprise/{source_photos,refs,scripts,drafts,send_queue}`
- **Expected result:** Clean workspace folders ready for reference-sheet generation.

### Step 2: Generate a multi-angle studio character reference sheet
- **Goal:** Create consistent front, three-quarter, profile, and full-body studio references from `source_photos/` using `bytedance/seedream/v5/pro/edit` via `fal_client` (or any image-to-image tool) and get user approval before generating daily scenes.
- **Command / Prompt:** Write `scripts/build_ref_sheet.py` that reads `FAL_KEY` from the environment (`<YOUR_FAL_KEY>`), uploads `source_photos/`, generates the studio reference angles into `refs/`, and stops for the user to inspect and approve identity accuracy.
- **Expected result:** Approved studio reference images saved in `refs/`.

### Step 3: Batch-generate themed daily scenes with QA review
- **Goal:** Generate a batch of vertical themed images (matching reference poses/scenes with the approved character references, with zero text or watermarks on the images) into `drafts/`, inspect every image for identity consistency and anatomy, and move only user-approved images into `send_queue/` with dated entries in `schedule.txt`.
- **Command / Prompt:** Write `scripts/generate_batch.py` that pairs each scene prompt or reference photo with `refs/`, saves outputs to `drafts/`, and prompts the user to approve or regenerate each image before adding it to `send_queue/` and `schedule.txt`.
- **Expected result:** A dated queue of approved images in `send_queue/` and `schedule.txt`.

### Step 4: Configure the scheduled daily WhatsApp Web send routine
- **Goal:** Run a daily routine at `<SEND_TIME_LOCAL>` in `<USER_TIMEZONE>` that checks WhatsApp Web connectivity, sends that day's approved image from `send_queue/` to `<RECIPIENT_CONTACT>` with `<DAILY_CAPTION>`, marks the row `SENT` in `schedule.txt`, and alerts the owner immediately if WhatsApp Web is disconnected or the file is missing.
- **Expected result:** Reliable, zero-duplicate daily delivery that looks clean on both phones (iPhone/Android WhatsApp) and desktop.

## 6. Key prompts and instruction files

- **Scene-matching prompt pattern:** Supply the approved studio character references alongside the scene reference photo, instruct the model to preserve the exact face, hair, eye color, and proportions of the subject(s) while matching the lighting, wardrobe, and composition of the scene reference, with no text, watermarks, or extra fingers.
- **Daily routine rule:** Never send an unapproved draft; check `schedule.txt` for today's `PENDING` entry, verify WhatsApp Web is signed in, send once with `<DAILY_CAPTION>`, and mark `SENT`.

## 7. Configuration and placeholders

| Placeholder | What to put there | Where to get it |
| --- | --- | --- |
| `<YOUR_FAL_KEY>` | Your fal.ai API key (optional if generating images manually) | fal.ai dashboard (API Keys) |
| `<RECIPIENT_CONTACT>` | Exact recipient contact name or chat identifier | Your WhatsApp contacts |
| `<SEND_TIME_LOCAL>` | Daily send time (e.g., `08:00`) | User preference |
| `<USER_TIMEZONE>` | Local timezone (e.g., `Asia/Jerusalem`) | User preference |
| `<DAILY_CAPTION>` | Fixed daily caption sent alongside the image | User preference |

## 8. Acceptance tests

1. **Given** 2–4 source photos in `source_photos/`, **When** `build_ref_sheet.py` runs, **Then** consistent multi-angle studio reference images are saved to `refs/` without errors.
2. **Given** approved references in `refs/` and a scene reference photo, **When** `generate_batch.py` runs, **Then** a vertical personalized image is saved to `drafts/` with no text or watermark overlay.
3. **Given** an approved entry in `schedule.txt` for today's date, **When** the daily routine runs with WhatsApp Web connected, **Then** the image is sent once with `<DAILY_CAPTION>` and the entry is marked `SENT`.
4. **Given** an entry already marked `SENT`, **When** the routine runs again on the same day, **Then** no duplicate message is sent.

## 9. Known pitfalls and fixes

- **WhatsApp Web session disconnects:** Add a pre-send health check so the routine alerts the owner before send time instead of silently failing.
- **Anatomy or identity drift in generated scenes:** Always run a human/QA review step in `drafts/` before moving images to `send_queue/`.

## 10. Cost and time

- **Build time:** A few hours.
- **Cost:** Pay-per-use on `fal.ai` for automated image generation (exact per-image cost depends on current fal.ai pricing); free if images are generated manually with free tools and placed into `send_queue/`.

## 11. Variations and next ideas

- Mix personalized images with occasional voice notes or AI-generated songs in `send_queue/`.
- Build a small local HTML preview gallery to review and approve `drafts/` from a phone or computer.

## 12. Safety checklist

- [x] secrets removed
- [x] personal data removed
- [x] third-party material linked, not pasted

---

After building the project, ask the user exactly these two questions in Hebrew (or the user's language) and improve the project from their answers:
1. זה עובד? אם לא, כתבו מה לא טוב.
2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?
