---
name: "מפות טיול עם רשימת מקומות"
one_liner: "קישור אחד לטיול: רשימת מקומות בצד, וכל מקום נפתח בכרטיס האמיתי במפות."
what_it_does: "עמוד ווב אחד לטיול. במסך רחב רשימת המקומות יושבת בצד, ובחירה של מקום מראה כפתור שנפתח אל הכרטיס האמיתי שלו ב-Google Maps. בטלפון הרשימה באה קודם, עם אותו קישור גדול. הנתונים בכרטיס הם דוגמה של מקומות ציבוריים, לא מסלול פרטי. המודל ששימש לבנייה המקורית לא פורסם."
problem: "רשימת מקומות במסמך לא נפתחת למפה, ומפה בלי רשימה קשה לסרוק. צריך קישור אחד שאפשר לשלוח, ושכל מקום בו נפתח אל המקום עצמו ולא אל חיפוש מעורפל."
models:
  - "לא תועד"
tools:
  - "אתר סטטי"
  - "Google Maps"
models_detail: "המודל ששימש לבנייה המקורית לא פורסם. המדריך בונה אתר סטטי שווה ערך, בלי לנחש ספק."
category: "כיף ומשחקים"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. הקישורים נפתחים ב-Google Maps בלי מפתח API."
screenshot_files:
  - "images/trip-desktop.png"
  - "images/trip-phone.png"
screenshot_captions:
  - "במסך רחב הרשימה בצד, והמקום הנבחר נפתח במפות"
  - "בטלפון הרשימה במלוא הרוחב, עם קישור גדול לכל מקום"
screenshot_labels:
  - "איור להמחשה"
  - "איור להמחשה"
credit_mode: "full_name"
creator_name: "שראל מאוסנר"
verification_status: "לא נבדק"
verification_note: "את הקובץ לא הרצנו כאן. הסטטוס יתעדכן רק אחרי בדיקה."
order: 2
---

## 1. Goal and expected result

Publish one static web page for a trip. On a wide screen, the place list is a side panel. Choosing a place shows its name and a link that opens the real Google Maps place listing in a new tab. On a narrow screen, the list comes first and each link is a large tap target.

The sample data is four public places in Jerusalem. It is demo data, not anyone's private trip. Replace it with places you are happy to publish.

Success: a stranger can open the page, see the list beside the detail on a 1280px-wide window, and land on Google Maps for the selected place.

## 2. Models and tools

- The model used for the original private build: unknown. Do not guess a vendor.
- This equivalent uses HTML, CSS, and a few lines of JavaScript. No build step and no map API key.
- Google Maps is only the destination of the links. Do not embed the Maps JavaScript API. An embed needs a key and is a different product from "open the real listing".

Cost of the page itself: none beyond wherever you host the file. Cost of the original AI session: unknown.

## 3. Prerequisites and accounts

- A browser.
- A text editor, or any coding assistant.
- Optional: a static host (GitHub Pages, Netlify, or a folder you open locally).
- No API key. No private calendar, no home address, no names of travel companions.

## 4. Architecture

One `index.html` file. A `places` array holds name, area, note, and `maps` URL. The page renders a list and a detail panel. CSS puts them side by side at `min-width: 900px`. Below that, they stack, list first.

```
index.html
  places array
  list (aside)
  detail (section) with one outbound link
```

## 5. Build steps

Step 1. Goal: create the page.
Command: save the file from section 6 as `index.html`.
Expected result: the file exists and contains four sample places.

Step 2. Goal: open it.
Command:

```bash
python -m http.server 4174
```

Then open `http://127.0.0.1:4174/`.
Expected result: the Hebrew page loads. You can stop the server with Ctrl+C. Opening the file directly can also work because there is no fetch.

Step 3. Goal: confirm a real listing.
Command: click "פתיחה במפות" for the Israel Museum sample.
Expected result: a new tab opens on `https://www.google.com/maps/`. If the search URL opens a list of several places instead of one listing, replace that URL with the Share link from the correct listing. [CAUTION] This leaves your machine and opens Google.

Step 4. Goal: replace the sample.
Edit the `places` array. Keep `note` free of private names. Expected result: your places, each with a Share URL you copied from Google Maps.

## 6. Key prompts and instruction files

If you want a coding assistant to create the file, use this prompt and then compare the result to the page below:

```
Create one index.html. Language Hebrew, dir rtl. No frameworks and no API keys. Desktop: a side panel with the place list and a detail pane. Mobile: stack the list first. Each place has a link that opens its Google Maps URL in a new tab. Use the four sample places I specify. Do not embed a map.
```

The page:

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>מפת טיול לדוגמה</title>
  <style>
    body { margin: 0; font-family: sans-serif; background: #f4efe6; color: #1c1612; }
    header, main { width: min(1100px, calc(100% - 1.5rem)); margin: 0 auto; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.5rem; }
    button, a { font: inherit; }
    .place { width: 100%; text-align: right; padding: 0.8rem; border-radius: 12px; border: 1px solid #ddd; background: white; }
    .place[aria-current="true"] { outline: 2px solid #8f2e12; }
    .detail { background: white; border-radius: 16px; padding: 1rem; }
    .go { display: inline-flex; min-height: 48px; align-items: center; padding: 0 1rem; border-radius: 999px; background: #8f2e12; color: white; text-decoration: none; font-weight: 700; }
    @media (min-width: 900px) {
      main { display: grid; grid-template-columns: 320px 1fr; gap: 1rem; align-items: start; }
    }
  </style>
</head>
<body>
  <header>
    <h1>יום לדוגמה בירושלים</h1>
    <p>מקומות ציבוריים לדוגמה. זה לא מסלול פרטי.</p>
  </header>
  <main>
    <aside>
      <ul id="list"></ul>
    </aside>
    <section class="detail" id="detail"></section>
  </main>
  <script>
    const places = [
      { name: "שוק מחנה יהודה", area: "ירושלים", note: "דוגמה ציבורית", maps: "https://www.google.com/maps/search/?api=1&query=Mahane+Yehuda+Market%2C+Jerusalem" },
      { name: "מוזיאון ישראל", area: "ירושלים", note: "דוגמה ציבורית", maps: "https://www.google.com/maps/search/?api=1&query=Israel+Museum%2C+Jerusalem" },
      { name: "שער יפו", area: "העיר העתיקה", note: "דוגמה ציבורית", maps: "https://www.google.com/maps/search/?api=1&query=Jaffa+Gate%2C+Jerusalem" },
      { name: "התחנה הראשונה", area: "ירושלים", note: "דוגמה ציבורית", maps: "https://www.google.com/maps/search/?api=1&query=First+Station%2C+Jerusalem" }
    ];
    const list = document.getElementById("list");
    const detail = document.getElementById("detail");
    function show(index) {
      const place = places[index];
      detail.innerHTML = "<h2></h2><p></p><a class=\"go\" target=\"_blank\" rel=\"noopener noreferrer\">פתיחה במפות</a>";
      detail.querySelector("h2").textContent = place.name;
      detail.querySelector("p").textContent = place.area + " · " + place.note;
      const link = detail.querySelector("a");
      link.href = place.maps;
      [...list.children].forEach((item, itemIndex) => {
        item.setAttribute("aria-current", itemIndex === index ? "true" : "false");
      });
    }
    places.forEach((place, index) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.className = "place";
      button.type = "button";
      button.textContent = place.name;
      button.addEventListener("click", () => show(index));
      item.append(button);
      list.append(item);
    });
    show(0);
  </script>
</body>
</html>
```

## 7. Configuration and placeholders

| placeholder | what to put there | where to get it |
| --- | --- | --- |
| place name | the public name you want to show | your own notes, with private names removed |
| maps URL | the Share link of the place listing | Google Maps, Share on the place |
| host | optional static host | any host you already use |

There is no API key in this project. N/A for secrets beyond "do not add one".

## 8. Acceptance tests

Given a window at least 900px wide, when you open the page, then the place list and the detail sit side by side.

Given a 390px-wide window, when you open the page, then the list is above the detail and the Maps link is at least 48px tall.

Given the Israel Museum sample, when you activate "פתיחה במפות", then the new tab URL starts with `https://www.google.com/maps/`.

Given a place whose Share URL was pasted over the search URL, when you activate the link, then Google Maps opens that listing rather than a broad search.

Given the sample copy, when you read it, then it does not contain a person's name, a phone number, or a home address.

## 9. Known pitfalls and fixes

Original private pitfalls: unknown.

- A search URL sometimes opens several results. Fix: replace it with the Share link from the exact listing.
- An embedded map asks for an API key and can show a billing warning. Fix: keep the outbound link. That is the design.
- A side panel that is only on the left in a left-to-right page feels wrong in Hebrew. Fix: `dir="rtl"` on the document, and put the list first in the HTML so it sits on the right.
- Clicking the link navigates away inside the same tab, and the reader loses the list. Fix: `target="_blank"` and `rel="noopener noreferrer"`.

## 10. Cost and time

Original cost: unknown. Original time: unknown. This equivalent is a few hours the first time, then minutes to add a place. Hosting a static file is often free. Google Maps opens in the reader's own account; this page does not pay for map loads.

## 11. Variations and next ideas

- One page per day of a longer trip, linked from a contents page.
- A printed list with the same names, for when the phone is in a bag.
- Group places by neighborhood. Keep each link pointed at the real listing.

## 12. Safety checklist

- [x] secrets removed
- [x] personal data removed
- [x] third-party material linked, not pasted
- [x] sample places are public landmarks marked as examples
- [x] no map embed and no API key
