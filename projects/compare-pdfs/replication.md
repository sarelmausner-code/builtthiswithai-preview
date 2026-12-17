---
name: "Compare PDFs — השוואת שני קובצי PDF בדפדפן"
one_liner: "גוררים שני קובצי PDF לדפדפן ומקבלים השוואה עמוד-מול-עמוד עם סימון חזותי של כל שינוי, בלי להעלות קבצים לשרת."
what_it_does: "כלי דפדפן חינמי של Simon Willison (קובץ HTML ו-JavaScript אחד) שמשתמש בספריית PDF.js כדי להפוך כל עמוד בשני קובצי PDF לתמונה, להציג אותם זה לצד זה, ולייצר תמונה שלישית שמדגישה בצבע את ההבדלים ביניהם. הכול מתבצע מקומית במכשיר של המשתמש, בלי שום שרת."
problem: "כשמקבלים שתי גרסאות של חוזה, מסמך או דו״ח קשה לזהות בעין מה השתנה. כלים מקוונים דורשים להעלות מסמכים רגישים לשרת חיצוני — וכאן הכול נשאר פרטי בדפדפן."
models:
  - "Claude"
tools:
  - "Claude Artifacts"
  - "HTML"
  - "JavaScript"
  - "PDF.js"
models_detail: "היוצר (Simon Willison) תיעד בפוסט מ-2.7.2024 שבנה את הכלי ב-Claude 3.5 Sonnet (Artifacts) בשני פרומפטים בלבד, כקובץ HTML ו-JavaScript אחד ללא React ועם PDF.js."
category: "פרודוקטיביות"
difficulty: "קל"
build_time: "עד שעה"
needs_paid_services: "לא. רץ 100% מקומית בדפדפן בחינם, בלי מפתחות API ובלי שרת."
screenshot_files:
  - "images/compare-pdfs-desktop-diff.png"
  - "images/compare-pdfs-iphone13-diff.png"
screenshot_captions:
  - "צילום מסך אמיתי של Compare PDFs שנבנה מהפרומפט במחשב עם סימון ההבדלים."
  - "צילום מסך אמיתי של Compare PDFs ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "full_name"
creator_name: "Simon Willison"
link_website: "https://tools.simonwillison.net/compare-pdfs"
verification_status: "נבדק"
verification_note: "נבנה מחדש ונבדק במחשב וב-iPhone (Safari), בחינם, ללא סודות או מפתחות."
source_url: "https://simonwillison.net/2024/Jul/2/compare-pdfs/"
source_home: "https://tools.simonwillison.net/compare-pdfs"
facts_checked_on: "17.12.2026"
order: 9
---

## 1. Goal and expected result

Build a single-file, 100% client-side PDF visual comparison tool inspired by Simon Willison's `compare-pdfs` (`https://tools.simonwillison.net/compare-pdfs`). The user selects or drags and drops two PDF files, and the app renders every page of both PDFs to HTML `<canvas>` elements using `PDF.js`, displaying Page N of PDF 1, Page N of PDF 2, and a third "Differences" canvas that highlights any changed pixels in bright red (or states "No differences" when pages are identical). All processing happens locally in the browser; no files ever leave the device.

Success means a working static web app served locally that handles real multi-page PDFs cleanly on both desktop (16:9) and mobile (iPhone Safari, 390×844) with zero paid APIs.

## 2. Models and tools

- Original creator stack (from Simon Willison's blog post, 2 July 2024): Claude 3.5 Sonnet (Artifacts), plain HTML + JavaScript (no React), Mozilla `PDF.js`.
- Rebuild stack (free): Single `index.html` using `PDF.js` (loaded from a pinned CDN version or local vendor copy) and Canvas 2D pixel diffing.

## 3. Prerequisites and accounts

- Python 3 (for local static server) or any browser.
- Internet access once to load `PDF.js` from CDN (or bundle `pdf.min.js` + `pdf.worker.min.js` locally for full offline use).
- No accounts, no API keys, no paid services.

## 4. Architecture

Single self-contained HTML file (plus optional local PDF.js assets):

```
compare-pdfs-app/
  index.html      Dropzones/file inputs for PDF 1 & PDF 2, PDF.js page renderer, pixel-diff canvas generator, responsive layout
```

## 5. Build steps

Step 1. Goal: create a clean working directory.
Command:

```bash
mkdir -p compare-pdfs-app && cd compare-pdfs-app
```

Expected result: empty directory `compare-pdfs-app`.

Step 2. Goal: generate `index.html` using the prompt in Section 6.
Run the prompt in Section 6 with your AI coding assistant so it writes `compare-pdfs-app/index.html`.
Expected result: `index.html` exists and loads `PDF.js` cleanly with matching worker version.

Step 3. Goal: serve locally and test with two sample PDFs.
Command:

```bash
python3 -m http.server 8102
```

Expected result: `http://localhost:8102` returns HTTP 200 with zero console errors.

Step 4. Goal: check with the user right after building and improve the result from their answers.
Rule for the assistant: right after building and verifying the project, ask the user exactly these two questions, in the user's language, and nothing else:
1. Does it work? If not, write what is not right.
2. What would you like to add or change so it fits you?
In Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?"
When the user answers, fix what is not right first, then make their changes, and give the full updated result again.
Expected result: the user receives the working project followed immediately by those two questions, and any fixes or changes are applied in the next reply.

## 6. Key prompts and instruction files

Paste this prompt into your AI coding assistant inside `compare-pdfs-app/`:

> Build a single-file, no-React HTML + JavaScript tool (`index.html`) called "Compare PDFs" that runs 100% locally in the browser using Mozilla PDF.js (load exact matching URLs: `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js` and `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`).
>
> Requirements:
> 1. Provide two clearly labeled drag-and-drop / click-to-select file pickers ("PDF 1" and "PDF 2") that work on both desktop and iPhone Safari (`accept="application/pdf"`).
> 2. Once both PDFs are loaded, render each page (up to the max page count of both documents) to `<canvas>` elements using PDF.js.
> 3. For each page, compute a pixel-by-pixel difference canvas comparing PDF 1 and PDF 2 (handling different page counts or slightly different dimensions safely by padding to the larger width/height):
>    - Highlight changed pixels in vivid red on a faint/white background so edits jump out immediately.
>    - Show a summary badge per page: either "Differences found" (with changed pixel percentage) or "Identical".
>    - Include a top summary bar (e.g., "Compared 3 pages — 1 page has differences") and a toggle "Show only pages with differences".
> 4. Display a clear privacy note ("All processing happens locally in your browser; files are never uploaded").
> 5. Make the layout responsive: 3-column grid (PDF 1 | PDF 2 | Differences) on desktop (1280×800), stacking cleanly into a readable single-column view with zero horizontal overflow on mobile (390×844 iPhone Safari).
> 6. **After building:** Right after building and verifying the app, end your reply with exactly these two questions in the user's language (in Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?") and nothing else. When the user answers, fix what is not right first, then make their changes, and return the full updated result again.

## 7. Configuration and placeholders

No API keys, secrets, or environment variables are needed.

| Setting | Default | Description |
| --- | --- | --- |
| Local port | `8102` | Port for `python3 -m http.server` |
| Render scale | `1.5` | Canvas scale factor for crisp text without excessive memory on mobile |

## 8. Acceptance tests

1. **Page load:** Open `http://localhost:8102` — HTTP 200, zero console errors, both file pickers visible.
2. **Identical PDFs:** Generate or upload the same 1-page PDF as both PDF 1 and PDF 2 — verify the page renders and is marked "Identical" (0% differences).
3. **Modified PDFs:** Upload two 1–2 page PDFs where one line of text or shape changed — verify the "Differences" canvas visibly highlights the changed area in red and the summary bar reports the differing page count.
4. **Filter toggle:** Toggle "Show only pages with differences" and confirm identical pages hide cleanly.
5. **Responsive check:** Test at desktop (`1280×800`) and mobile (`390×844` iPhone Safari viewport) — verify no horizontal overflow and legible controls/canvases.

## 9. Known pitfalls and fixes

- **PDF.js worker version mismatch:** Always pin `pdf.min.js` and `pdf.worker.min.js` to the exact same version from the same CDN (`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js` and `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`), or PDF rendering will fail silently.
- **Different page dimensions:** If PDF 1 and PDF 2 have slightly different canvas widths/heights, normalize both onto a shared `maxWidth × maxHeight` offscreen canvas before reading `getImageData` to avoid index misalignment.

## 10. Cost and time

- **Runtime cost:** $0 (100% client-side).
- **Original build time:** A couple of minutes / 2 prompts with Claude 3.5 Sonnet (per Simon Willison's post).
- **Rebuild time with this prompt:** ~5–10 minutes.

## 11. Variations and next ideas

- Add side-by-side text diff extraction using `page.getTextContent()` alongside visual diff.
- Add a slider overlay mode to wipe between PDF 1 and PDF 2 on the same canvas.

## 12. Safety checklist

- No API keys, tokens, or personal credentials anywhere in the code.
- Uploaded PDFs are processed strictly in browser memory via `FileReader` / `ArrayBuffer` and never transmitted over the network.
- Original concept and tool credited to Simon Willison (`https://simonwillison.net/2024/Jul/2/compare-pdfs/`).
