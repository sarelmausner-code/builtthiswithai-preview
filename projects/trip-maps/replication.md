> **קובץ פרומפט שתריצו אצלכם:** הדביקו את כל הקובץ הזה בצ'אט של כלי ה-AI שלכם (Claude, ChatGPT, Gemini, Grok או Cursor). אם כבר יש לכם רשימת מקומות, אפשר למלא אותה בתבנית שבסוף הקובץ, או פשוט לכתוב אותה בחופשיות. אם לא תכתבו כלום, ה-AI ישאל אתכם לאן אתם נוסעים ואילו מקומות לשים על המפה. תקבלו קובץ HTML אחד עם מפת טיול אינטראקטיבית, בלי מפתחות API ובלי תשלום.

# Trip map: build a single-file interactive map with a synced place list

## 1. Goal and expected result

**Your role.** You are a senior front-end engineer. This whole message is your specification. Do not summarize it and do not discuss it. Build what it describes from the user's trip places.

**Where the places come from.** The user may give the places in any of these ways, and all are equally valid:
- the `=== MY TRIP ===` template at the end of this message, filled in;
- a free-form message: a list, a paragraph, place names only, links, a mix of languages;
- a later message, after you asked for the places.

**If there are no places yet (FIRST RULE, overrides everything else).** If the template at the end is missing, empty, or still contains only its placeholders, and the message has no places anywhere else, then:
- Do NOT build anything, do NOT output code, and do NOT show the template, the pipe format (`|`), or any format instructions.
- Reply briefly and warmly in the user's language (Hebrew if the hint or the user writes Hebrew; otherwise the language the user writes in), at most 4 short lines, asking in plain words:
  1. where they are travelling,
  2. which places they want on the map (in any form: a list, a paragraph, links, or just names),
  3. optionally, which day or category each place belongs to.
  Say they can just write naturally. Example reply in Hebrew: "בשמחה! לאן אתם נוסעים, ואילו מקומות לשים על המפה? אפשר לכתוב רשימה, פסקה, קישורים או רק שמות, ואפשר לציין ימים או סוג מקום אם בא לכם. פשוט כתבו בחופשיות." Then stop and wait for the answer.

**When the user answers in free form.** Parse the answer into the place list yourself:
- one entry per place the user mentioned; keep their order and do not add, drop, merge or rename places;
- infer the city from the destination, the category from the wording (for example "לאכול" = Food, "גלידה" = Food/Dessert, a museum = Culture), and the day only where the user says it ("ביום השני" = Day 2); otherwise leave the day empty (the page then uses "Anytime", or one group if no place has a day);
- a vague wish such as "good ice cream near the Pantheon" is still one place: use the area as the location and put the wish in the note; do not invent a specific shop unless the user named one;
- if the destination is unclear or no place can be identified, ask one short plain question, nothing else.
Then, in one or two short sentences in the user's language, confirm what you understood (destination and number of places) and say that no personal details are needed. Then build the page according to this specification. Never require or ask for the pipe format. A filled template works exactly as before.

**Deliverable.** ONE file, `index.html`, that a person can open on an iPhone in Safari and on a desktop browser. It shows an interactive map of the user's trip places:

- numbered markers on an OpenStreetMap map (Leaflet, no API key);
- a place list that is synced with the map, grouped by day;
- filters by day and by category;
- for every place, a link that opens the real Google Maps place listing (a search by name plus address, never coordinates);
- a real photo of the place when one is available for free, and a clean fallback tile when it is not;
- on a wide desktop screen, the list and filters sit in a panel on the physical LEFT and the map fills the rest; on a phone the layout is mobile-first;
- right-to-left layout when the places are in Hebrew (or the user asks for Hebrew).

Success means: the user opens the file, taps any place in the list, the map flies to the marker and opens a card with a photo and a "Open in Google Maps" button, and the button lands on the correct place listing.

## 2. Models and tools

- Works with any capable chat or coding assistant: Claude, ChatGPT, Gemini, Grok, Cursor.
- Libraries and services (all free, no key, no sign-up):
  - Leaflet 1.9.4 from the CDN: `https://unpkg.com/leaflet@1.9.4/dist/leaflet.css` and `https://unpkg.com/leaflet@1.9.4/dist/leaflet.js`.
  - OpenStreetMap tiles: `https://tile.openstreetmap.org/{z}/{x}/{y}.png`.
  - Wikipedia API for place photos (CORS-enabled): `https://{lang}.wikipedia.org/w/api.php?...`.
  - Nominatim (OpenStreetMap geocoder) to refine approximate coordinates, at most one request per second.
  - Google Maps and Apple Maps are only link destinations. Never load the Google Maps JavaScript API or an embed, because those need a key.
- If you can browse the web or run code, use that to verify addresses and to test the page in a headless browser (see section 8). If you cannot, say so honestly in your final notes and mark unverified places as described in section 5.
- No frameworks, no build step, no npm. Plain HTML, CSS, JavaScript in one file.

## 3. Prerequisites and accounts

- To use the result: a browser. Nothing else.
- To share it: no account is needed. The simplest way is to send the HTML file itself (see section 8.3).
- No API key, no card, no sign-up for the map itself.
- **No personal data** (hard rule, details in section 12). Do not ask the user for, and do not put on the page: home address, phone numbers, email addresses, booking or confirmation codes, door or lock codes, passport or ID numbers, names of travel companions, or live location.

## 4. Architecture

One file with this order: `<head>` (meta, Leaflet CSS, one `<style>`), `<body>` (header, filters, map, list), Leaflet `<script>`, one app `<script>` that starts with a data block.

~~~
index.html
  <head>   viewport, title, robots noindex, Open Graph title/description, Leaflet CSS, <style>
  <header id="top">           trip title, subtitle (dates, place count)
  <nav id="filters">          day chips, category chips (buttons)
  <main id="mapwrap">         <div id="map">
  <section id="listwrap">     <ol id="list"> one <li class="row"> per place, grouped by day
  <script> TRIP + PLACES data -> render list -> create markers -> wire filters/sync
~~~

### 4.1 Data model (the first thing in the app script)

~~~js
const TRIP = {
  title: "…", subtitle: "…",        // plain text, no personal data
  lang: "he" | "en",                // page language
  dir: "rtl" | "ltr",               // rtl if lang is "he"
  days: [{ key: "d1", label: "Day 1 · Sat 12.12" }, …],       // in trip order; add {key:"any", label:"Anytime"} only if needed
  cats: [{ key: "food", label: "Food", color: "#d1495b", emoji: "🍽️" }, …]  // 3 to 7 categories
};
const PLACES = [
  { id: "p1", n: 1,                          // n = marker number, unique, 1..N, in day order then input order
    name: "Torre de Belém", city: "Lisbon",
    address: "Av. Brasília, 1400-038 Lisboa",  // "" if unknown
    day: "d1", cat: "sights",
    note: "", hours: "", url: "",             // empty string = not shown. NEVER invent hours or links
    lat: 38.6916, lng: -9.2160,               // best estimate, decimal degrees, lat first
    approx: false,                            // true if you are not sure to within about 100 m
    verified: true,                           // false if you could not confirm the name and address
    wiki: ["en:Belém Tower", "pt:Torre de Belém"],  // up to 3 exact Wikipedia articles about THIS place (English first, then the local language), or [] if you are not certain
    photo: ""                                 // optional direct image URL the USER supplied. Never guess one
  }, …
];
window.PLACES = PLACES;                       // required (used by automated tests)
~~~

### 4.2 Required hooks (stable ids and classes, used by automated tests)

| Element | Requirement |
| --- | --- |
| Map | `<div id="map">`, the Leaflet instance is exposed as `window.map` |
| List | `<ol id="list">`, each place is `<li class="row" data-id="p1">` containing a `<button class="row-btn">`; the selected `<li>` gets class `sel`, and its `.row-btn` gets `aria-current="true"` (remove both when it is deselected). The selected look (tint, accent bar) may be styled on `li.sel` or on `li.sel .row-btn` |
| Row content | `.badge` (the marker number), `.thumb` (photo or fallback tile, `.thumb.fallback` when no photo), `.name`, `.meta`, and an `<a class="gmaps-link">` |
| Group headings | `<li class="grp" role="presentation">` with the day label, before that day's rows |
| Filters | `<button class="chip" data-kind="day" data-value="d1" aria-pressed="false">`; the same with `data-kind="cat"`; the "All" chip of each group has `data-value="all"`; each chip shows a live count |
| Markers | Leaflet `divIcon` with `className: "pin-wrap"` and HTML `<div class="pin" data-id="p1"><span>1</span></div>`; the selected one also has class `sel` |
| Popup | root `<div class="pp" data-id="p1">` containing `<a class="gmaps-link">` |
| Panel parts | `#top`, `#filters`, `#listwrap` form the left panel on desktop |

## 5. Build steps

Follow these steps in order. Do all of it in one reply.

**Step 1. Read and normalize the input.** Parse the places from the filled template at the end of this message, or from the user's free-form message (see "Your role" in section 1). Keep every place the user listed, in their order, and do not add, drop, merge, or rename places. If a field is missing:
- no day: put the place in the day "Anytime" (key `any`), shown last;
- no category: choose one of 3 to 7 sensible categories (for example Sights, Food, Shopping, Culture, Nightlife, Nature, Other) and apply the same set across all places;
- no address: leave `address` empty. The Google link then uses name plus city.
- Language: if the places, title, or notes contain Hebrew, or the user asks for Hebrew, use `lang:"he"`, `dir:"rtl"` and Hebrew UI text. Otherwise English and `ltr`.

**Step 2. Enrich carefully (verify, do not invent).**
- Names and addresses: keep the user's text. If you can browse, confirm each place exists and the address is right, and fix only clear typos. If you cannot, set `verified:false` for places you are unsure about.
- Coordinates: give your best `lat`,`lng`. If you are not sure to within about 100 m, set `approx:true`. A wrong marker by a street is acceptable. A missing marker is not.
- `hours`, `url`, prices: fill only if the user gave them or you confirmed them on an official page this session. Otherwise leave them empty. A made-up opening hour is worse than none.
- `wiki`: a list of up to 3 specs of the form `lang:Title`, tried in order: the English title first, then the local-language title (for Lisbon `pt:`, for Israel `he:`), because the English article often has no image while the local one does. Each article must be about exactly this place (a landmark, monument, museum, market hall, square, park, viewpoint, a named building or quarter). Test: would the article's first sentence describe this very place? If it describes a food, a drink, a product, a company or chain of shops, a person, or the whole city, do not use it. Examples that must be `[]`: the bakery "Pastéis de Belém" (the article is about the pastry), the shop "A Ginjinha" (the article is about the liqueur), "Livraria Bertrand Chiado" (the article is about a national chain of bookshops), a small bar or restaurant with no article of its own. For small shops, restaurants and bars without their own article, use `[]`. If you can browse, open each article to confirm the title; if you cannot, include only titles you are sure of. Do not use a generic city photo.
- `photo`: only a URL the user pasted. Otherwise `""`.
- Leaving `wiki` empty is correct and expected for many places. A fallback tile is better than a photo of the wrong thing.
- Remove anything personal from notes (section 12) and say so in your final notes.

**Step 3. Build the page structure and hooks** as in section 4. Add to `<head>`: `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, a `<title>` equal to the trip title, `<meta name="robots" content="noindex">`, `<meta property="og:title">` and `og:description`, `<meta name="theme-color">`, and `<link rel="icon" href="data:,">` (this prevents a favicon 404 error in the console). Do not use emoji as the only content of any control or heading; they may be missing on some systems, so give them a text label next to them. Set `<html lang dir>` from TRIP.

**Step 4. Map.**
- `window.map = L.map("map", { zoomControl: false })`, add `L.control.zoom({position:"bottomright"})`.
- Tiles: `L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' })`.
- One numbered marker per place, in the category color (section 6.4). Marker numbers equal `n` and equal the list badge numbers.
- Popup (`maxWidth: 280`, `autoPanPadding`): photo or fallback on top, category and day, name, address, hours (only if present), note, a "not verified, check before you go" tag when `verified:false`, then the buttons: primary **Open in Google Maps** (full width, at least 44 px tall) and secondary **Apple Maps**, plus **Website** if `url` exists. All open with `target="_blank" rel="noopener"`.
- If `window.L` is undefined (CDN blocked), do not throw. Show the list and a small note "The map needs an internet connection" and keep every link working.

**Step 5. List, sync, filters.**
- List grouped by day (in trip order), each row: badge with number, thumbnail, name, short meta (category, address), and a small Google Maps link. Rows are at least 56 px tall.
- Row layout, especially in the desktop panel (about 340 to 440 px wide): the text block (name, meta, link) must get the full remaining width. Put the Google Maps link UNDER the meta line, or make it a compact icon button (at least 44x44 px, with an accessible label such as `aria-label="Open in Google Maps"`). Never put it in a side column that squeezes the text. Do not truncate: no `text-overflow: ellipsis`, no `white-space: nowrap` on `.name` or `.meta`; let long names and addresses wrap onto a second line (`overflow-wrap: anywhere` is fine). The full address must be readable in every row at 1600x900 and at 390x844.
- Click or tap a row: mark it selected; `map.flyTo` its marker with zoom at least 15; open its popup; on mobile also scroll the page to the top of the map so the map is visible.
- Click a marker: mark the same row selected and scroll it into view in the list (`block:"nearest"`).
- Selected state: marker grows and gets a white ring, row gets a tinted background and an accent bar. Update `location.hash` to `#p3` with `history.replaceState`, and select that place on load if the hash exists.
- Filters: one row of day chips and one row of category chips. On mobile both rows scroll horizontally with no visible scrollbar, and each row has a subtle fade at its edges (a CSS `mask-image` gradient, about 20 px, on both sides) as a hint that more chips are off-screen; the fade must not hide text of a chip that is fully in view at the start. On desktop (the `min-width: 900px` and landscape media query) the chip rows must NOT scroll: set `flex-wrap: wrap; overflow-x: visible;` (and remove any mask) so every chip is fully visible inside the panel, wrapping onto a second line if needed. See section 6.4. Day and category filters combine (AND). Each chip shows the count of places it would show. Filtering hides the other rows and removes the other markers, hides empty day headings, then fits the map to the visible markers (`fitBounds`, padding 40, `maxZoom: 16`). If nothing matches, show an empty message. Keep marker numbers stable (do not renumber while filtering).
- Optional polish, only if everything else is done: when exactly one day is selected, draw a thin dashed polyline through that day's stops in order.

**Overlapping markers (required).** Places that are close together can cover each other at the initial zoom, so a click lands on the wrong marker. Handle it without extra libraries:
- After every `fitBounds`, filter change, resize and `zoomend`, check the visible markers in screen pixels (`map.latLngToContainerPoint`). Two markers overlap when their pin centers are less than about 36 px apart.
- For each group of overlapping markers, spread them apart by a small pixel offset (for example place them on a small circle of radius 18 to 24 px around their common center, in number order), using a pixel offset on the marker icon (set the `divIcon` `iconAnchor`/`iconSize` or a CSS `transform: translate()` on the pin element). Keep each marker within about 30 px of its true position and keep the true position as the popup anchor reference. Do not move the stored `lat`/`lng`.
- Alternatively or additionally, raise the marker under the pointer and the selected marker with `marker.setZIndexOffset(1000)`, and reset it afterwards. That alone does not make a fully hidden marker clickable, so the offset is the main fix.
- Every visible marker must be clickable at the initial zoom and after each filter: the element at the center of each pin (`document.elementFromPoint`) must belong to that same pin. Clicking a list row must still fly to and open the right place.
- Simpler acceptable alternative: if two places are closer than about 40 m, give them the same coordinates offset as above. Never drop a marker.

**Step 6. Layout.**
- Mobile-first, default styles are for 390 px wide phones. Use `100dvh` (not `100vh`), `env(safe-area-inset-*)`, `-webkit-tap-highlight-color: transparent`. No horizontal scroll at any width.
- Phone (below 900 px or portrait): header, then filters, then the map directly under the filters, sticky at the top of the screen with height `min(46dvh, 420px)`, then the list below it, scrolling with the page. Popups never wider than `calc(100vw - 32px)`.
- Desktop (min-width 900 px and landscape, which includes 1600x900): a two-column grid, `grid-template-columns: clamp(340px, 26vw, 440px) 1fr`. Column 1 is the LEFT panel: header, filters, list (the list scrolls on its own, `overflow-y:auto`). Column 2 is the map and fills the full viewport height. The page itself does not scroll. Put `direction:ltr` on `body` so the panel is physically on the left even in an RTL page, then set `direction: var(--content-dir)` on `#top`, `#filters`, `#listwrap` and on popups so Hebrew content still reads right-to-left. Do not use logical properties (`inset-inline-start`) for the panel position.
- Call `map.invalidateSize()` after first layout, on `resize`, and when the media query changes.
- RTL: set `dir` on `<html>`. Wrap every name and address in `<bdi>` (or set `dir="auto"` on the element that holds it) so a Latin name or address inside a Hebrew page keeps its own direction and punctuation, and so Hebrew text inside a Latin line is not reordered. Apply this in list rows, popups, and the page title if it mixes scripts. Mixed trips (a Hebrew page with English place names such as "Sarona Market", or English street addresses) are common. Use `dir="auto"` on notes. Chip rows start at the right edge and scroll leftwards. Keep numbers and the marker badges as digits.
- UI text for Hebrew pages (use these exact strings, translate the rest the same way): "Open in Google Maps" = "פתיחה ב-Google Maps", "Apple Maps" = "Apple Maps", "Website" = "אתר", "All" = "הכל", "All days" = "כל הימים", "places" = "מקומות", "No places match" = "אין מקומות שמתאימים", "Not verified, check before you go" = "לא אומת, כדאי לבדוק לפני שמגיעים", "Photo: Wikipedia" = "תמונה: ויקיפדיה", "The map needs an internet connection" = "המפה דורשת חיבור לאינטרנט". Category and day labels come from the user's own words.
- Look: modern and calm. Light background (about `#f6f4ef`), white cards, one accent color chosen to fit the trip, system font stack (`-apple-system, "Segoe UI", Roboto, "Heebo", Arial, sans-serif`), 12 to 16 px radius, soft shadows, chips as pills, 44 px minimum touch targets, clear focus outlines. If the user named a theme or mood, follow it. Dark backgrounds are fine if the user asks, but keep contrast at least 4.5:1.

**Step 7. Photos (free, with graceful fallback).** Use section 6.2. The order is: (1) the user's own `photo` URL, (2) the first Wikipedia thumbnail found among the `wiki` specs, (3) the fallback tile (category color gradient, category emoji, and the place number). Fetch each place's thumbnail at most once, after the first render, and cache it in `sessionStorage`, show a tiny credit "Photo: Wikipedia" linking to the article, and swap to the fallback on any error. Never show a broken-image icon. Never use random stock images, never hotlink image URLs you have not seen work, and never use a generic photo of the city for a specific place.

**Step 8. Self-check, then answer.** Run the checklist in section 8 and fix everything that fails. Then reply in the format of section 8.3.

**Sharing (do not volunteer hosting steps).** Do not put sharing or hosting instructions in your reply. Only if the user later asks for a link or how to share, explain, in their language, the simplest option that needs no account first: send the HTML file itself by WhatsApp or email, and the person who gets it opens it in a browser (Safari on iPhone, Chrome on a computer). Mention a hosting service that needs an account only if they want a permanent link, and say that it needs signing up.

**Map background blocked (preview inside a chat).** Chat previews (Claude, ChatGPT and similar) often block map tiles and photos. The page must handle that, see section 6.6.

## 6. Key prompts and instruction files

Use these snippets as written (adapt names to your code). They solve the parts that models most often get wrong.

### 6.1 Google Maps and Apple Maps links (place search, never coordinates)

~~~js
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

function searchText(p) {
  const parts = [p.name];
  if (p.address) parts.push(p.address);
  if (p.city && !(p.address || "").toLowerCase().includes(p.city.toLowerCase())) parts.push(p.city);
  return parts.join(", ");
}
const gmapsUrl = p => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(searchText(p));
const appleUrl = p => "https://maps.apple.com/?q=" + encodeURIComponent(searchText(p));
~~~

A link must never contain latitude/longitude, `@lat,lng`, or `/place/lat,lng`. The marker position uses coordinates. The link never does.

### 6.2 Free photos from Wikipedia (with fallback)

~~~js
const photoCache = new Map();
async function wikiPhoto(specs) {            // specs like ["en:Belém Tower", "pt:Torre de Belém"]
  for (const spec of [].concat(specs || [])) {
    if (!spec || !spec.includes(":")) continue;
    if (photoCache.has(spec)) { if (photoCache.get(spec)) return photoCache.get(spec); continue; }
    let out = null;
    try {
      const i = spec.indexOf(":"), lang = spec.slice(0, i), title = spec.slice(i + 1);
      const key = "wp:" + spec, saved = sessionStorage.getItem(key);
      if (saved !== null) { out = JSON.parse(saved); }
      else {
        const url = "https://" + lang + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=640&titles=" + encodeURIComponent(title);
        const r = await fetch(url);
        if (r.ok) {
          const j = await r.json();
          const pg = Object.values((j.query && j.query.pages) || {})[0];
          if (pg && pg.thumbnail) out = { src: pg.thumbnail.source, page: "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(pg.title.replace(/ /g, "_")) };
        }
        sessionStorage.setItem(key, JSON.stringify(out));
      }
    } catch (e) { out = null; }               // offline, blocked, or storage disabled: silently fall back
    photoCache.set(spec, out);
    if (out) return out;
  }
  return null;
}
~~~

Rendering rule: build the thumbnail as a fixed-size box (for example 56x56 in the list, full width by 120 to 140 px in the popup). Put the fallback tile in it first (`.thumb.fallback`). When a photo URL is ready, preload it with `const im = new Image(); im.alt = name; im.onload = () => { box.classList.remove("fallback"); box.textContent = ""; box.appendChild(im); }; im.onerror = () => {}; im.src = url;`, so the fallback is replaced only after the image really loaded. **Do not set `loading="lazy"` on an image that is not attached to the page yet: it never loads and the photo never appears.** Use `object-fit: cover`. Call `wikiPhoto` once per place and reuse the result for the list thumbnail and the popup, even after the list is re-rendered by a filter.

### 6.3 Refine approximate coordinates (only for places with `approx:true`)

~~~js
const sleep = ms => new Promise(r => setTimeout(r, ms));
function km(a, b) { const R = 6371, t = x => x * Math.PI / 180, dLa = t(b[0]-a[0]), dLo = t(b[1]-a[1]);
  const h = Math.sin(dLa/2)**2 + Math.cos(t(a[0]))*Math.cos(t(b[0]))*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
async function refineApprox(places, onMove) {
  for (const p of places.filter(p => p.approx)) {
    try {
      const key = "geo:" + searchText(p); let hit = null;
      const saved = localStorage.getItem(key);
      if (saved) hit = JSON.parse(saved);
      else {
        await sleep(1100);                                   // Nominatim allows 1 request per second
        const r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=" + encodeURIComponent(searchText(p)));
        const j = r.ok ? await r.json() : [];
        if (j[0]) hit = [parseFloat(j[0].lat), parseFloat(j[0].lon)];
        localStorage.setItem(key, JSON.stringify(hit));
      }
      if (hit && km([p.lat, p.lng], hit) < 3) { p.lat = hit[0]; p.lng = hit[1]; onMove(p); }   // accept only if close to the estimate
    } catch (e) { /* ignore: keep the estimate */ }
  }
}
~~~

Run it after the first render, without blocking it. Marker count never changes because of it.

### 6.4 Markers and the desktop panel (core CSS and JS)

~~~js
const catOf = k => TRIP.cats.find(c => c.key === k) || TRIP.cats[0];
function pinIcon(p) {
  return L.divIcon({ className: "pin-wrap", iconSize: [34, 42], iconAnchor: [17, 42], popupAnchor: [0, -38],
    html: '<div class="pin" data-id="' + p.id + '" style="--c:' + catOf(p.cat).color + '"><span>' + p.n + "</span></div>" });
}
~~~

~~~css
:root { --content-dir: rtl; }               /* set from TRIP.dir in JS: document.documentElement.style.setProperty("--content-dir", TRIP.dir) */
.pin { width: 34px; height: 34px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: var(--c);
       border: 2px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,.35); display: flex; align-items: center; justify-content: center; }
.pin span { transform: rotate(45deg); color: #fff; font: 700 13px/1 system-ui, sans-serif; }
.pin.sel { transform: rotate(-45deg) scale(1.2); box-shadow: 0 0 0 3px #fff, 0 4px 14px rgba(0,0,0,.5); }
#map { width: 100%; height: 100%; }
#mapwrap { position: sticky; top: 0; z-index: 5; height: min(46dvh, 420px); }
@media (min-width: 900px) and (orientation: landscape) {
  html, body { height: 100%; overflow: hidden; }
  body { direction: ltr; display: grid; grid-template-columns: clamp(340px, 26vw, 440px) 1fr; grid-template-rows: auto auto 1fr; height: 100dvh; }
  #top, #filters, #listwrap { grid-column: 1; direction: var(--content-dir); }
  #top { grid-row: 1; } #filters { grid-row: 2; } #listwrap { grid-row: 3; overflow-y: auto; min-height: 0; }
  #mapwrap { grid-column: 2; grid-row: 1 / 4; position: static; height: 100dvh; }
  /* desktop: chips wrap, never scroll out of sight */
  .chips { flex-wrap: wrap; overflow-x: visible; -webkit-mask-image: none; mask-image: none; }
}
~~~

~~~css
/* mobile: subtle edge fade hint on horizontally scrolling chip rows */
.chips {
  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
  mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
}
~~~


(The sticky-mobile and grid-desktop pattern comes from real maps built for this prompt's author. The panel stays physically left because `body` is `direction:ltr`.)

### 6.6 Tile failure overlay (preview inside a chat)

Add this after the tile layer is created. It must never break the rest of the page: wrap it in try/catch.

~~~html
<div id="tileWarn" hidden dir="auto">
  <p id="tileWarnText"></p>
  <button type="button" id="tileWarnDl"></button>
  <button type="button" id="tileWarnClose" aria-label="close">✕</button>
</div>
~~~

~~~css
#mapwrap { position: relative; }            /* keep the existing positioning rules */
#tileWarn { position: absolute; z-index: 1200; left: 12px; right: 12px; top: 12px; max-width: 420px; margin: 0 auto;
  background: rgba(255,255,255,.97); color: #1d1b19; border: 1px solid #e0d8cc; border-radius: 14px; padding: 12px 40px 12px 14px;
  box-shadow: 0 6px 20px rgba(0,0,0,.18); font-size: 14px; line-height: 1.4; }
#tileWarn[hidden] { display: none; }
#tileWarn p { margin: 0 0 8px; }
#tileWarn button { font: inherit; cursor: pointer; }
#tileWarnDl { background: #1d6fa5; color: #fff; border: 0; border-radius: 10px; padding: 10px 14px; min-height: 44px; font-weight: 700; }
#tileWarnClose { position: absolute; top: 6px; inset-inline-end: 8px; background: none; border: 0; font-size: 16px; color: #6b665f; min-width: 32px; min-height: 32px; }
~~~

~~~js
(function watchTiles(tiles) {
  try {
    const he = TRIP.lang === "he";
    const box = document.getElementById("tileWarn");
    document.getElementById("tileWarnText").textContent = he
      ? "התצוגה המקדימה כאן חוסמת את המפה. הורידו את הקובץ ופתחו אותו בדפדפן כדי לראות אותה."
      : "This preview blocks the map background. Download the file and open it in a browser to see the map.";
    document.getElementById("tileWarnDl").textContent = he ? "הורדת הקובץ" : "Download the file";
    let loaded = 0, failed = 0, done = false;
    const show = () => { if (!done) { done = true; box.hidden = false; } };
    tiles.on("tileload", () => { loaded++; done = true; box.hidden = true; });
    tiles.on("tileerror", () => { failed++; if (loaded === 0 && failed >= 2) show(); });
    setTimeout(() => { if (loaded === 0) show(); }, 4000);          // nothing loaded in 4 s
    document.getElementById("tileWarnClose").addEventListener("click", () => { box.hidden = true; });
    document.getElementById("tileWarnDl").addEventListener("click", () => {
      try {
        const clone = document.documentElement.cloneNode(true);      // save the page without the warning
        const w = clone.querySelector("#tileWarn"); if (w) w.remove();
        const blob = new Blob(["<!DOCTYPE html>\n" + clone.outerHTML], { type: "text/html;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "trip-map.html";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      } catch (e) { /* ignore */ }
    });
  } catch (e) { /* ignore */ }
})(tileLayerInstance);   // pass the L.tileLayer(...) instance you created
~~~

Rules: the overlay sits on top of the map only, never covers the list or the filters, and never blocks the pins except where the card itself is (the card can be closed with ✕). Markers, list, filters, popups and Google links keep working when tiles fail. If the Leaflet library itself is missing, keep the existing "map needs internet" note.

### 6.5 Output instruction for you (the assistant)

Return the complete file. Never write "…", "rest of the code here", or "same as before". If your reply would be cut off, shorten the CSS and comments, not the data or the logic.

## 7. Configuration and placeholders

The optional template at the END of this message. The user may fill it in, or ignore it and write the places freely. It is never required. Format:

~~~
=== MY TRIP ===
Trip title: <text>
Dates (optional): <text>
Language: Hebrew | English | auto
Theme (optional): <e.g. "dark and moody", "light and sunny", "pastel">
Places (one per line):
Name | City | Address (optional) | Day (optional) | Category (optional) | Note (optional)
~~~

Example:

~~~
=== MY TRIP ===
Trip title: Weekend in Porto
Dates (optional): 3–4 May
Language: English
Theme (optional): light and sunny
Places (one per line):
Livraria Lello | Porto | R. das Carmelitas 144, 4050-164 Porto | Day 1 | Culture | Book early in the morning
Ponte Dom Luís I | Porto | | Day 1 | Sights |
Majestic Café | Porto | R. de Santa Catarina 112, 4000-442 Porto | Day 2 | Food | Coffee break
~~~

| placeholder | what to put there | where to get it |
| --- | --- | --- |
| Name | the public name of the place, as people search for it | your own list |
| City | city or area, used to disambiguate the search | your own list |
| Address | street address, if you have it (improves the Google link) | the place's website or its Google Maps card |
| Day | any label: "Day 1", "Fri 11.12", "Sunday" | your plan |
| Category | one word: Food, Sights, Shopping… | your plan |
| Note | one short line, public information only | your own words |

There is no API key in this project. Do not add one.

## 8. Acceptance tests

### 8.1 Self-check list (run it before you answer; fix and re-check anything that fails)

Input handling:
0a. If no places were given (template missing, empty or only placeholders), the reply is a short warm question in the user's language, at most 4 lines, with no code, no template and no pipe format.
0b. If the places were given in free form, every place the user mentioned is on the map, in their order, with city, category and day inferred only where obvious, and the reply never asks for the pipe format.

Preview and reply:
0c. The page contains the tile-failure overlay from section 6.6 (detects tile errors or no tile loaded within about 4 seconds, shows the message and a download button that saves the page itself), and the list, pins, filters and Google links keep working when tiles are blocked.
0d. Your chat reply starts with the preview warning line, contains the one sharing line, ends with the two questions of section 8.3, and contains no hosting steps and names no hosting service.

Count and data:
1. The number of markers equals the number of places the user listed, and no place was added, dropped, merged or renamed.
2. Marker numbers are 1..N, unique, equal to the list badge numbers, and stay the same while filtering.
3. `lat` is between -90 and 90 and `lng` between -180 and 180, `lat` comes first, and every place is in the right city (a swapped or wrong-city coordinate is a bug).
4. Every place has a unique `id`, a valid `day` key from `TRIP.days` and a valid `cat` key from `TRIP.cats`.

Links and privacy:
5. Every Google Maps link starts with `https://www.google.com/maps/search/?api=1&query=`, the decoded query contains the place name and its address or city, and no link contains coordinates.
6. There is no API key, token, `key=`, analytics script, or Google Maps JavaScript API anywhere in the file. External hosts are only: unpkg.com (Leaflet), tile.openstreetmap.org, *.wikipedia.org, upload.wikimedia.org / thumb.wikimedia.org, nominatim.openstreetmap.org, www.google.com/maps, maps.apple.com.
7. The page contains no personal data (section 12).
8. `hours`, `url` and prices appear only if the user gave them or you verified them. Every `wiki` entry is a real article about that exact place (not about a drink, dish, person or city), or the list is empty.

Behavior:
9. The app script has no syntax errors and no use of an undefined variable. If you can run code, load the page in a headless browser at 390x844 and 1600x900 and confirm: zero console errors, N markers, clicking a row opens its popup, clicking a marker selects its row, each filter changes the counts.
10. Day filter, category filter and their combination work. The "All" chips reset. Chip counts are correct. The empty state appears when nothing matches.
11. List-to-map and map-to-list sync both work, the selected `<li>` has `sel` and its `.row-btn` has `aria-current="true"`, and the URL hash select works.
12. If `window.L` is missing, the page still shows the list and links and throws nothing.
13. Photos: a fallback tile is shown first, a photo replaces it only after it loads (preloaded with `new Image()`, no `loading="lazy"` on detached images), errors keep the fallback, and no broken-image icon can appear. Places with a Wikipedia article show their photo.

Layout:
14. At 1600x900: the panel (`#top`, `#filters`, `#listwrap`) is physically on the left, 340 to 440 px wide, the list scrolls inside it, the map fills the rest at full height, and the page itself does not scroll.
15. At 390x844: no horizontal scrolling, the map is visible under the filters with the list below, chips and rows are at least 44 px tall, popups fit within the screen width.
16. Hebrew pages: `<html lang="he" dir="rtl">`, names and addresses wrapped in `<bdi>` (or `dir="auto"`), Latin names such as "Sarona Market" display in the right order with their punctuation, and the desktop panel is still on the left.
18. Overlap: at the initial zoom, and after each filter, `document.elementFromPoint` at the center of every visible pin returns that same pin (no marker hidden under another).
19. Rows: at 1600x900 and 390x844 no `.name` or `.meta` is cut off or ends in "…"; the Google Maps link in a row is below the text or a compact icon button, not a side column that squeezes the text.
20. Chips: at 1600x900 every day and category chip is fully inside the left panel (no chip cut off or outside the panel, rows wrap, no horizontal scroll in the chip rows). At 390x844 the chip rows may scroll horizontally, show a subtle edge fade, and the page itself has no horizontal scroll.
17. `<title>`, `<h1>`, viewport meta, robots noindex, favicon `data:,` link are present. Fonts, spacing, colors are consistent, no text is clipped or overlapping.

### 8.2 Acceptance scenarios

- Given a trip with 12 places and two days, when the page opens at 1600x900, then 12 numbered markers show, the list is on the left grouped by two days, and there are no console errors.
- Given the page at 390x844, when I tap a list row, then the map shows that marker selected, its popup opens, and it has a photo or a clean fallback.
- Given a popup, when I press "Open in Google Maps", then a new tab opens the Google Maps search for the name and address, not a bare coordinate pin.
- Given the filter "Day 2" and category "Food", when I tap them, then only matching rows and markers remain, and the counts on the chips match.
- Given no internet to Wikipedia, when the page loads, then every place shows the fallback tile and nothing is broken.

### 8.3 Final answer format

1. The complete `index.html` in ONE fenced code block (or written to `index.html` if you have file tools), and nothing else inside it.
2. Then a short reply in the user's language, at most 9 lines:
   - The FIRST line must say plainly that inside the chat preview (Claude, ChatGPT and similar) the map background and the photos may not load, and that they should download the file and open it in a browser (Safari on iPhone, Chrome on a computer) to see the full map. Hebrew: "שימו לב: בתצוגה המקדימה בתוך הצ'אט ייתכן שרקע המפה והתמונות לא ייטענו. הורידו את הקובץ ופתחו אותו בדפדפן (Safari באייפון, Chrome במחשב) כדי לראות את המפה המלאה."
   - Then, only if relevant: what you could not verify (list those places), and anything you removed because it was personal.
   - Then this ONE line about sharing, and nothing more about sharing: "רוצים קישור לשיתוף? בקשו ואסביר צעד אחר צעד, גם בלי חשבון באתר כלשהו." (in English: "Want a link to share? Ask and I'll explain step by step, even without an account on any site.")
   - Do not give hosting or publishing steps, and do not name any hosting service, unless the user asks.
   - End the reply with exactly these two questions, in the user's language:
     1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
     2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
   - When the user answers, fix what is not right first, then make their changes, and send the full updated `index.html` again in the same reply format.
3. Do not add a long explanation, and do not repeat the code.

## 9. Known pitfalls and fixes

- **Grey map inside a chat preview.** The preview blocks tile images. Fix: the overlay of section 6.6 tells the user to download the file and open it in a browser, and the reply's first line says the same.

- **Map is a grey box.** The map container has no height, or Leaflet CSS is missing. Fix: link the Leaflet CSS, give `#map` an explicit height, call `invalidateSize()` after layout.
- **Markers in the ocean or in another country.** `lat` and `lng` are swapped, or a lookalike city was used. Fix: lat first, and test each against the city.
- **Google link opens a dropped pin or a wrong place.** Coordinates were used, or the query had no address or city. Fix: section 6.1 only.
- **Hebrew page with a right-side panel.** `dir="rtl"` flips the grid. Fix: `direction:ltr` on `body`, content direction restored on the panel parts.
- **Latin names scrambled in Hebrew lines.** Fix: wrap names and addresses in `<bdi>` (or `dir="auto"`).
- **A marker cannot be clicked because a neighbour covers it.** Fix: the pixel-offset spreading described in step 5.
- **Addresses end in "…" in the desktop panel.** Fix: put the row's Google Maps link under the meta line or make it an icon button, and let text wrap.
- **Photo of the wrong thing.** A fuzzy search was used, or the article is about a drink, dish or whole city. Fix: only exact `wiki` articles about the place, or the user's own photo, otherwise the fallback.
- **Photo never appears.** The image was created with `loading="lazy"` but never attached to the page, or the English article has no image. Fix: preload with `new Image()` without lazy, and list the local-language article second.
- **Invented hours, links, prices.** Fix: leave empty unless supplied or verified.
- **Console error on load.** Missing favicon (use `data:,`), undefined variable, or an unhandled fetch error. Fix: try/catch around every fetch and storage call.
- **Popup too wide on iPhone, or page jumps.** Fix: `maxWidth:280`, popup content width `min(260px, calc(100vw - 64px))`, `100dvh`, no `100vh`.
- **Text injection or broken page from quotes in names.** Fix: escape with `esc()` when building HTML, or use `textContent`.
- **Truncated reply.** Fix: a shorter file, never placeholders.

## 10. Cost and time

- Cost: free. No API key, no paid service. Sharing the file itself costs nothing.
- Time: one reply from the assistant (a few minutes), then about five minutes to open and check it. Adding a place later means adding one line to the `PLACES` array.

## 11. Variations and next ideas

- One page per day, or a contents page that links to several maps.
- Embedded offline map tiles for a trip with poor reception (larger file).
- Your own photos: put a direct image URL in `photo`.
- A "my location" button using the browser's geolocation (asks for permission, do not store the position).
- A printable list with the same numbers.
- Opening-hours rows and ratings, only if you verify them from official pages.

## 12. Safety checklist

- [ ] No API key, token, or secret anywhere in the file.
- [ ] No personal data: no home address, phone, email, booking or confirmation code, door or lock code, passport or ID number, names of companions, or live location. If the input has any, drop it and mention that in the final notes.
- [ ] Lodging appears only if the user marked it as a public hotel or place they agree to publish; never a private home address.
- [ ] Hours, prices, links and photos are verified or empty, never invented.
- [ ] Photos are only the user's own or Wikipedia/Wikimedia images with a credit link.
- [ ] Third-party material is linked, not copied.
- [ ] The page has `noindex` and the user knows that anyone with the link can see it.

---

## התבנית שלכם (לא חובה)

> **כאן אפשר לכתוב את המקומות שלכם.** אפשר גם פשוט לכתוב אותם בחופשיות, בלי תבנית. אם לא תכתבו כלום, ה-AI ישאל אתכם.

~~~
=== MY TRIP ===
Trip title: [שם הטיול]
Dates (optional): [תאריכים]
Language: [Hebrew / English / auto]
Theme (optional): [למשל: בהיר ושמשי]
Places (one per line):
[שם המקום] | [עיר] | [כתובת, לא חובה] | [יום, לא חובה] | [קטגוריה, לא חובה] | [הערה, לא חובה]
[שם המקום] | [עיר] | [כתובת, לא חובה] | [יום, לא חובה] | [קטגוריה, לא חובה] | [הערה, לא חובה]
~~~
