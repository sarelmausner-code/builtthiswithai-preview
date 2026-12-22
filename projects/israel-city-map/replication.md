---
name: "איפה בארץ? מפת הערים של ישראל"
one_liner: "מסננים 98 ערים לפי גודל, גובה, מרחק מהים וטמפרטורה עכשיו, ומשווים ביניהן על מפה."
what_it_does: "מפה של כל היישובים בישראל עם יותר מ־20 אלף תושבים. צובעים אותה לפי מספר תושבים, גובה, מרחק מהים או הטמפרטורה ברגע זה. מזיזים את הסינון, למשל מעל 500 מטר או עד 10 ק\"מ מהים, והערים שלא מתאימות מתעמעמות. לחיצה על עיר מראה את הנתונים והדירוג שלה, ואפשר לשמור ערים ולהשוות עד שלוש."
problem: "קשה לענות על \"איפה קריר עכשיו ולא רחוק מהים?\" כשהנתונים מפוזרים בין טבלאות ואתרים. על מפה אחת עם סינון רואים את התשובה מיד."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "SVG"
  - "Open-Meteo"
models_detail: "הפרויקט המקורי CaliVibe של trekhleb, על קליפורניה, נבנה ברובו עם Claude Code וחלק קטן עם Gemini. את הגרסה הישראלית כתב ובנה Claude לפי קובץ הפרומפט שכאן."
category: "לימודים"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "לא. הנתונים בקובץ, והטמפרטורה מגיעה משירות חינמי בלי הרשמה."
screenshot_files:
  - "images/israel-city-map-desktop.png"
  - "images/israel-city-map-mobile.png"
screenshot_captions:
  - "מפת הערים צבועה לפי גובה, במחשב."
  - "מפת הערים צבועה לפי גובה, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "trekhleb"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://dev.to/trekhleb/i-built-a-small-app-called-calivibe-to-explore-california-counties-and-cities-through-data-37hc"
facts_checked_on: "22.12.2026"
order: 22
---

## 1. Goal and expected result

Build a single-file web app (`index.html`) in Hebrew with a map of all Israeli localities above 20,000 residents. The user colours the map by a data layer, filters cities with sliders, and compares cities.

## 2. Models and tools

- Original project: trekhleb, https://dev.to/trekhleb/i-built-a-small-app-called-calivibe-to-explore-california-counties-and-cities-through-data-37hc
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, SVG, Open-Meteo.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- An embedded array of cities: name, residents, longitude, latitude, elevation, distance from the sea.
- An SVG map drawn in code from a simplified coastline. No map tiles and no map library.
- Pure functions: distance between two points, filter match, colour for a value.
- One request on load to Open-Meteo for the temperature now in all cities.
- Favourites and comparison saved in `localStorage`.

## 5. Build steps

1. Get the residents and coordinates from the Central Bureau of Statistics map service (address in section 7). Keep localities with at least 20,000 residents.
2. Get the elevation of each point from the Open-Meteo elevation API, up to 100 points in one request.
3. Take the coastline from Natural Earth 1:10m land and clip it well outside the visible area. Compute each distance to the nearest sea coast segment and round to whole kilometres.
4. Draw the map with pan, wheel zoom, pinch zoom and buttons.
5. Add the four layers, the legend and the ranked list.
6. Add the filters and the distance from a chosen city.
7. Add the city card, favourites and comparison.
8. Load the temperature and handle a failed request with a retry button.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file web app (`index.html`) in Hebrew with a map of all Israeli localities above 20,000 residents. The user colours the map by a data layer, filters cities with sliders, and compares cities.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Data**: use only real downloaded data. If you have no internet access, ask the user to open the addresses in section 7 and paste the result. Never fill in numbers from memory.
> 2. **Layers**: residents, elevation, distance from the sea, temperature now. Each has its own colour scale and legend. The circle size always shows residents.
> 3. **Filters**: a two-handle slider for each layer, and an air distance from a chosen city. Show how many cities match. Cities that do not match fade.
> 4. **Labels**: show as many city names as fit without overlapping. More names appear when zooming in.
> 5. **City card**: all values, the rank among all cities, and the three nearest cities.
> 6. **Compare**: up to three cities side by side, with the air distance between two.
> 7. **List**: sorted by the active layer, with a button that reverses the order.
> 8. **No borders**: do not draw or label political borders. Say so on the page.
> 9. **Credits**: name the data sources on the page and say that distances are approximate.
> 10. **Design**: the look of a paper hiking map. Layers are marked like Israeli trail signs: a coloured stripe between two white ones. On a phone the map comes first, then the list, then the filters.
>
> Check your work against these tests before delivering:
> - The array holds 98 cities with 7,861,261 residents in total.
> - Filtering from 500 metres leaves 9 cities, and Jerusalem is the highest.
> - Beit Shean has a negative elevation and Eilat is about 1 km from the sea.
> - Tapping Eilat on the map opens the Eilat card.
> - Block the network: the map still works and a retry button appears for the temperature.
> - At 390px wide there is no horizontal scroll, and pinch zoom works.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Residents (CBS, 2023): `https://services2.arcgis.com/xMRYm7cNgdR5RN6F/ArcGIS/rest/services/Setl_Pop_2023/FeatureServer/1/query?where=Population_size___Israeli_local>=20000&outFields=Heb,Population_size___Israeli_local&outSR=4326&geometryPrecision=3&f=json`
- Elevation: `https://api.open-meteo.com/v1/elevation?latitude=...&longitude=...`
- Temperature: `https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current=temperature_2m&timezone=Asia/Jerusalem`. Free for non-commercial use.
- Coastline: the npm package `world-atlas`, file `land-10m.json`.

## 8. Acceptance tests

1. The array holds 98 cities with 7,861,261 residents in total.
2. Filtering from 500 metres leaves 9 cities, and Jerusalem is the highest.
3. Beit Shean has a negative elevation and Eilat is about 1 km from the sea.
4. Tapping Eilat on the map opens the Eilat card.
5. Block the network: the map still works and a retry button appears for the temperature.
6. At 390px wide there is no horizontal scroll, and pinch zoom works.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **Land cut at the edge**: if the coastline is clipped at the edge of the view, the east looks like sea. Clip it far outside.
- **Clip edges are not coast**: skip them when computing the distance from the sea.
- **Crowded centre**: the Tel Aviv area is dense. Choose the nearest circle on tap instead of relying on the exact one.
- **Elevation is one point**: it is the height at the centre point, and in a city on a slope it can differ a lot from other parts.
- **Sliders in Hebrew**: a range input runs from right to left. Position the coloured bar the same way.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 2 to 5 hours including changes.

## 11. Variations and next ideas

- Rain and humidity layers.
- A quiz: guess the city from its place on the map.
- Your own layer, such as places you visited.

## 12. Safety checklist

- The app does not ask for the user's location.
- The browser contacts Open-Meteo once on load. Only the city coordinates are sent.
- Check the data sources before using the numbers for a decision.
