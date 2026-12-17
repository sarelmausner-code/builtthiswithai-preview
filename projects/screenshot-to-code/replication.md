---
name: "מצילום מסך לקוד"
one_liner: "מעלים צילום של ממשק ומקבלים קוד ב-HTML, ב-React או ב-Vue."
what_it_does: "כלי קוד פתוח של Abi Raja. לפי ה-README הציבורי, מזינים צילום מסך, מוקאפ, עיצוב מפיגמה או הקלטת מסך, ומקבלים קוד. ב-11.12.2026 המאגר הציג 81,749 כוכבים ורישיון MIT. הריצה המקומית שמתוארת שם היא שרת FastAPI וחזית React. יש גם אתר מתארח. ההתקנה ומסך ההעלאה נבדקו מקומית במחשב ובנייד (בלי מפתחות API בתשלום)."
problem: "לבנות מחדש ממשק קיים ידנית לוקח זמן. הכלי, לפי התיאור של היוצר, מקצר את הדרך מצילום לקוד שאפשר לערוך."
models:
  - "Gemini"
  - "GPT"
  - "Claude"
tools:
  - "FastAPI"
  - "React"
  - "Vite"
  - "Replicate"
models_detail: "לפי ה-README ב-11.12.2026, מודלי ברירת המחדל שמופיעים שם: Gemini 3 Flash Preview, Gemini 3.1 Pro Preview, GPT-5.5, GPT-5.4 Mini, Claude Opus 4.6 ו-Claude Opus 4.8. טבלת המפתחות באותו קובץ מזכירה גם Claude Opus 5, Fable 5 ו-Sonnet 4.6. הרשימה משתנה. לא בדקנו אותה בהרצה."
category: "פרודוקטיביות"
difficulty: "מתקדם"
build_time: "יום ויותר"
needs_paid_services: "כן. לפחות מפתח אחד של ספק מודל. ה-README ממליץ גם על מפתח Replicate."
screenshot_files:
  - "images/screenshot-to-code-desktop-load.png"
  - "images/screenshot-to-code-iphone13-webkit-load.png"
screenshot_captions:
  - "צילום מסך אמיתי של מסך ההעלאה של screenshot-to-code במחשב (הרצה מקומית)."
  - "צילום מסך אמיתי של screenshot-to-code ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "full_name"
creator_name: "Abi Raja"
link_github: "https://github.com/abi"
link_website: "https://abiraja.com"
verification_status: "לא נבדק"
verification_note: "ההתקנה ומסך ההעלאה הורצו ונבדקו מקומית במחשב וב-iPhone; יצירת קוד דורשת מפתח API בתשלום ולכן הסטטוס נשאר לא נבדק."
source_url: "https://github.com/abi/screenshot-to-code"
source_home: "https://screenshottocode.com"
facts_checked_on: "11.12.2026"
order: 3
---

## 1. Goal and expected result

Run the public project screenshot-to-code on your own machine, or use the hosted app the README points to. The project, as described by its author, turns a screenshot, mockup, Figma design, or screen recording into code. Stacks named in the README on 11 December 2026: HTML with Tailwind, HTML with CSS, React with Tailwind, Vue with Tailwind, Bootstrap, and Ionic with Tailwind.

This file does not copy the project's source. Clone the repository and keep its MIT license. Success here means the app starts, not that we certified the generated code. We did not run it. The card status stays unverified.

## 2. Models and tools

From the README on 11 December 2026, not from a local run:

- Default model names listed there: Gemini 3 Flash Preview, Gemini 3.1 Pro Preview, GPT-5.5, GPT-5.4 Mini, Claude Opus 4.6, Claude Opus 4.8.
- The same README's key table also names Claude Opus 5, Claude Opus 4.8, Fable 5, and Sonnet 4.6. Treat the README as the list that wins when they differ.
- Replicate is described as the path for image generation, background removal, and image edits, via `z-image-turbo` in that README.
- Backend: FastAPI, Python, Poetry. Frontend: React and Vite, with pnpm named in the README.
- Hosted app: https://screenshottocode.com. The README says it is independently run by evolvAI LLC. An email address is published there; it is not repeated here.

Cost: unknown to us. Calling a model spends the provider's rates. A free alternative named in the README is Ollama, and the README says it is not recommended because the quality is poor.

## 3. Prerequisites and accounts

- Git, Python with Poetry, Node with pnpm, and a browser.
- At least one of `<YOUR_OPENAI_API_KEY>`, `<YOUR_ANTHROPIC_API_KEY>`, or `<YOUR_GEMINI_API_KEY>`.
- Optional: `<YOUR_REPLICATE_API_KEY>` if you want the image tools the README marks as strongly recommended.
- Disk space for a Playwright Chromium install if you want the screenshot-preview tool.
- You must keep the MIT copyright notice if you redistribute the app. Copyright (c) 2023 Abi Raja, as stated in the repository license.
- Do not commit a `.env` file.

## 4. Architecture

As described in the README: a FastAPI backend and a React/Vite frontend. The backend talks to the model providers. The frontend is the place you drop a screenshot. The README also describes an optional headless-browser preview so the agent can look at the page it just generated. If Chromium is missing, the README says that tool is skipped.

```
screenshot-to-code/
  backend/     FastAPI, port 7001 in the README's example
  frontend/    Vite, port 5173 in the README's example
```

Ports and commands change. If this file and the README disagree, follow the README.

## 5. Build steps

Step 1. Goal: get the code from the author, not from this page.
Command:

```bash
git clone https://github.com/abi/screenshot-to-code.git
cd screenshot-to-code
```

Expected result: a local copy with a README and a LICENSE file.

Step 2. Goal: start the backend the way the README described on 11 December 2026.
Command, from `backend/`, with placeholders instead of real keys:

```bash
# Write only the key(s) you actually have (one provider key is enough to start):
printf '%s\n' 'OPENAI_API_KEY=<YOUR_OPENAI_API_KEY>' > .env
poetry install
poetry run playwright install chromium
poetry run uvicorn main:app --reload --port 7001
```

You need only one provider key to start. The README says Gemini and Replicate are strongly recommended, and that Replicate is read from `backend/.env` rather than from the settings dialog. Expected result: a local server on port 7001, or an error that names the missing tool. [CAUTION] A later generation spends money at the provider.

Step 3. Goal: start the frontend.
Command, from `frontend/` in another terminal:

```bash
pnpm install
pnpm dev
```

Expected result: the README says to open http://localhost:5173.

Step 4. Goal: try one screenshot you made yourself.
Use a page you created, not a copyrighted design you do not have rights to copy. Expected result: the UI either returns code in the stack you picked, or shows an error from the provider. We did not observe either outcome.

Docker is also documented in the README (`docker compose up -d --build` after a `.env` in the repo root). Prefer the README's current Docker section if you take that path. [CAUTION] A build that calls a model can spend money.

Step 5. Goal: check with the user right after building and improve the result from their answers.
Rule for the assistant: right after building and verifying the project, ask the user exactly these two questions, in the user's language, and nothing else:
1. Does it work? If not, write what is not right.
2. What would you like to add or change so it fits you?
In Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?"
When the user answers, fix what is not right first, then make their changes, and give the full updated result again.
Expected result: the user receives the working project followed immediately by those two questions, and any fixes or changes are applied in the next reply.

## 6. Key prompts and instruction files

N/A - the prompts live in the upstream repository. They are not pasted here. Read them in the clone, under the license.

## 7. Configuration and placeholders

| placeholder | what to put there | where to get it |
| --- | --- | --- |
| `<YOUR_OPENAI_API_KEY>` | OpenAI key, if you use that provider | the provider's key page |
| `<YOUR_ANTHROPIC_API_KEY>` | Anthropic key, if you use that provider | the provider's key page |
| `<YOUR_GEMINI_API_KEY>` | Gemini key | Google AI Studio or the current Gemini console |
| `<YOUR_REPLICATE_API_KEY>` | Replicate key, optional but recommended by the README | Replicate account settings |
| `VITE_WS_BACKEND_URL` | backend URL if you change the port | `frontend/.env.local`, as the README describes |

## 8. Acceptance tests

Given the cloned repository, when you open the LICENSE file, then it is the MIT license and names Abi Raja.

Given a `.env` that contains a placeholder instead of a real key, when you start a generation, then the provider rejects the call and no successful code is returned.

Given one real provider key and both servers running, when you upload a screenshot of a page you made, then the UI returns code or a visible provider error. This was not executed for this card.

Given Chromium was not installed for Playwright, when you look at the settings dialog, then the README says screenshot preview is unavailable and the rest of the app still loads.

Given this card's model list, when you compare it with the current README, then you edit the card if the names changed.

## 9. Known pitfalls and fixes

We did not hit these ourselves. They are paraphrased from the public README and its FAQ on 11 December 2026:

- Backend install errors. The README points at a GitHub comment and then at opening an issue.
- The frontend cannot find the backend. The README says to set `VITE_HTTP_BACKEND_URL` and `VITE_WS_BACKEND_URL` in `frontend/.env.local`.
- UTF-8 errors on Windows when the `.env` file is saved in another encoding. The README says to save it as UTF-8.
- Replicate features stay off when the key is only typed into the UI. The README says the key belongs in `backend/.env`.
- Model names in this file going stale. Fix: trust the README you just cloned.

## 10. Cost and time

Unknown for a full local setup. Cloning is minutes. Poetry, pnpm, and Playwright can take longer the first time. Each generation spends provider credit; the amount was not measured here. The hosted app is a separate service with its own pricing, which we did not check.

## 11. Variations and next ideas

- Use the hosted app when you only want to try the idea and do not want a local Python setup.
- Compare two providers on the same screenshot, which the README says the app can do when more than one key is set.
- Do not point the tool at a site you are not allowed to copy. Generate against your own mock.

## 12. Safety checklist

- [x] secrets removed
- [x] personal data removed
- [x] third-party material linked, not pasted
- [x] license called out (MIT)
- [x] paid calls marked [CAUTION]
