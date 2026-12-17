---
name: "סוכן מחקר עם מקורות"
one_liner: "שואלים שאלה ומקבלים דוח עם מקורות, מהרשת או ממסמכים מקומיים."
what_it_does: "פרויקט קוד פתוח של Assaf Elovic. הסוכן, לפי התיאור הציבורי, מפרק שאלה לתת-שאלות, אוסף מקורות מהרשת או ממסמכים, ומחבר דוח עם ציטוטים. ב-11.12.2026 המאגר הציג 31,147 כוכבים ורישיון Apache 2.0. ההתקנה ומסך הפתיחה נבדקו מקומית במחשב ובנייד (בלי מפתחות API בתשלום)."
problem: "מחקר ידני לוקח זמן, ומודל בלי מקורות עלול להמציא. הכלי, לפי היוצר, אוסף הרבה מקורות ומצרף אותם לדוח שאפשר לבדוק."
models:
  - "OpenAI"
  - "LLM תואם"
tools:
  - "Tavily"
  - "Python"
  - "FastAPI"
models_detail: "ההתקנה שמתוארת ב-README משתמשת במפתח OpenAI ובמפתח Tavily. אותו קובץ מתאר גם כתובת תואמת OpenAI לספקים אחרים. לא קבענו מודל ברירת מחדל מעבר למה שכתוב שם."
category: "לימודים"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "כן. מפתח למודל, ומפתח חיפוש. ה-README מדבר על עלות לדוח. לא מדדנו אותה."
screenshot_files:
  - "images/gpt-researcher-desktop-load.png"
  - "images/gpt-researcher-iphone13-webkit-load.png"
screenshot_captions:
  - "צילום מסך אמיתי של מסך הפתיחה של GPT Researcher במחשב (הרצה מקומית)."
  - "צילום מסך אמיתי של GPT Researcher ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "full_name"
creator_name: "Assaf Elovic"
link_github: "https://github.com/assafelovic"
link_website: "https://www.assafe.com"
verification_status: "לא נבדק"
verification_note: "ההתקנה ומסך הפתיחה הורצו ונבדקו מקומית במחשב וב-iPhone; הרצת מחקר מלאה דורשת מפתחות OpenAI ו-Tavily ולכן הסטטוס נשאר לא נבדק."
source_url: "https://github.com/assafelovic/gpt-researcher"
source_home: "https://gptr.dev"
facts_checked_on: "11.12.2026"
order: 4
---

## 1. Goal and expected result

Run GPT Researcher from the public repository so that a question becomes a cited report. The README describes a planner that writes research questions and execution agents that gather sources, then a report. It also describes research over local documents and a deeper recursive mode.

This file does not copy the project's code. Clone it and follow the Apache-2.0 terms: keep the license and attribution notices if you redistribute. Success means the server from the getting-started guide is up, and a report either appears or the app shows a clear configuration error. We did not run it. The card stays unverified.

Official docs: https://docs.gptr.dev/docs/gpt-researcher/getting-started
Repository: https://github.com/assafelovic/gpt-researcher

## 2. Models and tools

From the public README and docs on 11 December 2026:

- The getting-started path exports an OpenAI key and a Tavily key. Tavily is the search retriever in that example.
- The README also documents `OPENAI_BASE_URL` for an OpenAI-compatible endpoint, so the model host is not fixed to one vendor.
- Python 3.12 or later is the version the README asks for. The server example is Uvicorn loading `main:app`.
- A pip package named `gpt-researcher` is documented. Use the docs for the class API. It is not pasted here.
- The README states about $0.08 and about a minute for a report on the default models, and about $1.30 and 7–12 minutes for deep research. Those are the project's claims. We did not measure them.

## 3. Prerequisites and accounts

- Python 3.12 or newer, and Git.
- `<YOUR_OPENAI_API_KEY>` or a compatible endpoint plus `<YOUR_OPENAI_BASE_URL>`.
- `<YOUR_TAVILY_API_KEY>` for the documented web retriever.
- Optional: `<YOUR_TYPESAFE_API_KEY>` if you want the Jev context filter the README describes. The README says that without it the app falls back to a local keyword ranker and that nothing extra is required.
- If you redistribute the software, keep the Apache-2.0 license and notices.
- Do not commit a `.env` file. Do not put private documents you cannot share into a public folder.

## 4. Architecture

The README's picture: a planner splits the task into questions, crawler agents collect sources, and a publisher writes the report. The lightweight UI is served by the Python app. A Docker path in the README can also start a separate frontend on port 3000. We did not confirm the process list.

```
gpt-researcher/
  main app via uvicorn, README example at http://localhost:8000
  .env             keys, not committed
  my-docs/         optional local files, only if you set DOC_PATH
```

## 5. Build steps

Step 1. Goal: clone the author's repository.
Command:

```bash
git clone https://github.com/assafelovic/gpt-researcher.git
cd gpt-researcher
```

Expected result: a local tree with README, LICENSE, and `requirements.txt`.

Step 2. Goal: configure placeholders, not real keys, in the shell or in a gitignored `.env`.
Command:

```bash
export OPENAI_API_KEY='<YOUR_OPENAI_API_KEY>'
export TAVILY_API_KEY='<YOUR_TAVILY_API_KEY>'
```

Expected result: the variables exist in that terminal. Replace the placeholders with real keys only in a file that Git ignores.

Step 3. Goal: install and start the server the README showed.
Command:

```bash
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Expected result: the README says to open http://localhost:8000. [CAUTION] A research run can spend model and search credit.

Step 4. Goal: ask one question you are allowed to research, using public sources.
Expected result: a report with citations, or a visible error about a key or a missing dependency. We did not see a report.

Step 5. Goal: optional local documents.
Command:

```bash
export DOC_PATH="./my-docs"
```

Put only files you have the right to process in that folder. The README lists PDF, text, CSV, Excel, Markdown, PowerPoint, and Word. Expected result: the UI can be pointed at local documents. See the docs if the control's label differs from this file.

Docker, as the README states it: copy the env example to `.env`, add keys, then `docker compose up --build`. The README says that default compose file starts the Python server on port 8000 and a frontend on port 3000. [CAUTION] A run can spend money.

Step 6. Goal: check with the user right after building and improve the result from their answers.
Rule for the assistant: right after building and verifying the project, ask the user exactly these two questions, in the user's language, and nothing else:
1. Does it work? If not, write what is not right.
2. What would you like to add or change so it fits you?
In Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?"
When the user answers, fix what is not right first, then make their changes, and give the full updated result again.
Expected result: the user receives the working project followed immediately by those two questions, and any fixes or changes are applied in the next reply.

## 6. Key prompts and instruction files

N/A - prompts and agent code stay in the upstream repository. Do not paste them into a republication. The docs index is https://docs.gptr.dev/docs/gpt-researcher/getting-started.

## 7. Configuration and placeholders

| placeholder | what to put there | where to get it |
| --- | --- | --- |
| `<YOUR_OPENAI_API_KEY>` | key for the documented default path | the model provider |
| `<YOUR_TAVILY_API_KEY>` | search key used in the README | a Tavily account |
| `<YOUR_OPENAI_BASE_URL>` | optional compatible base URL | your provider's docs |
| `<YOUR_TYPESAFE_API_KEY>` | optional, for the Jev filter the README describes | TypeSafe, if you choose it |
| `DOC_PATH` | folder of local documents | a folder you create |

## 8. Acceptance tests

Given the clone, when you open the license file, then it is Apache License 2.0.

Given empty or placeholder keys, when you start a research run, then the UI stays on "Gathering information..." without fabricating sources, and the authentication error appears in the server log.

Given valid keys and the server from step 3, when you submit a short public question, then a report comes back with sources or the UI shows a progress error. This was not executed for this card.

Given `DOC_PATH` pointing at an empty folder, when you choose local documents, then the run does not invent files that are not there.

Given the cost sentences on this card, when you open the project's cost page linked from the README, then you treat that page as newer than this file if the numbers differ.

## 9. Known pitfalls and fixes

- **Dummy/invalid API keys in UI:** When running with placeholder keys, the browser UI stays on "Gathering information..." instead of showing an inline alert; check the backend server log to see the authentication error.
- **Mobile header overlap:** On narrow mobile viewports (such as iPhone), the Status and History buttons can overlap the page title.

We did not hit these ourselves. They follow from the public docs:

- Python older than 3.12. The README asks for 3.12 or later. Fix: upgrade before installing.
- `docker-compose` versus `docker compose`. The README gives both spellings. Fix: use the one your Docker install accepts.
- Deep research is described as much slower and more expensive than a normal report. Fix: run a short report first.
- Jev is described as the default filter only when `TYPESAFE_API_KEY` is set. Fix: expect the keyword fallback, which the README says needs no key.
- Pasting the pip example from the README into your own product copies their code. Fix: import the package and follow the docs.

## 10. Cost and time

Setup time: unknown to us; a first Python install of this size is often under an hour when the tools are already present, and longer when they are not. Per-report cost: not measured. The README's own figures, as of 11 December 2026, were about $0.08 and about a minute for a default report, and about $1.30 and 7–12 minutes for deep research. Check https://docs.gptr.dev/docs/gpt-researcher/gptr/costs before you rely on them.

## 11. Variations and next ideas

- Research a folder of documents you are allowed to read, with the web retriever turned off.
- Skip deep research until a short report looks right.
- The README points at a separate MCP server repository, `gptr-mcp`. It is a different project. Link to it instead of copying it.

## 12. Safety checklist

- [x] secrets removed
- [x] personal data removed
- [x] third-party material linked, not pasted
- [x] Apache-2.0 called out
- [x] paid runs marked [CAUTION]
- [x] README cost figures labeled as the project's claims
