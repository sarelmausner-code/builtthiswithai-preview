---
name: "דשבורד טיפול בצמחי בית"
one_liner: "אתר אישי לצמחי הבית: מי צריך מים היום, מתי לדשן ולשטוף מלחים, עם סנכרון בין הטלפון למחשב"
what_it_does: |
  אתר בעמוד אחד, בעברית ומימין לשמאל, עם כרטיס לכל צמח בבית: תמונה, שם, חדר ומידע טיפול מלא (מים, אור, דשן, טמפרטורה, לחות, גיזום, ריבוי, בעיות נפוצות ורעילות לחיות).
  האתר מחשב מתי להשקות כל צמח לפי יום השקיה קבוע בשבוע ולפי העונה, ומציג לוח השקיות לארבעה שבועות קדימה.
  אפשר לסמן "השקיתי היום" (ולבטל), להזין מדידה ממד לחות אנלוגי ולקבל הערכה מעודכנת, לסנן ולקבץ לפי חדר, ולמיין לפי דחיפות, רגישות, אור וקלות גידול.
  יש תזכורות דישון לפי קבוצות צמחים ותזכורות לשטיפת מלחים, וכפתורים להוספת צמח חדש עם תמונה ולמחיקת צמח.
  אופציונלי: חיישני לחות Zigbee דרך Home Assistant מציגים בכרטיס לחות אדמה, טמפרטורה וסוללה.
problem: |
  עם יותר מעשרים עציצים בחדרים שונים, ולכל אחד קצב השקיה, אור ודישון משלו, קשה לזכור מי צריך מה ומתי. צמחים נבלו מיובש או נרקבו מעודף מים.
  המידע היה מפוזר בין אתרים ואפליקציות, ולא היה מקום אחד שמראה מה לעשות היום, מסונכרן בין הטלפון למחשב.
models:
  - "Claude Opus 5.5"
tools:
  - "Claude (צ'אט עם כלי קוד)"
  - "Claude Code"
  - "GitHub Pages"
  - "Firebase Realtime Database"
  - "Home Assistant"
  - "VirtualBox"
  - "Smart Life / Tuya"
  - "Google Fonts"
  - "Pillow"
  - "Playwright"
category: "בית ומשפחה"
difficulty: "בינוני"
build_time: "יום ויותר"
needs_paid_services: "לא. הדשבורד רץ כקובץ אחד; לאירוח ולסנכרון שימשו השכבות החינמיות של GitHub Pages ו-Firebase. חיישנים וגייטוויי הם רכישת חומרה אופציונלית."
screenshot_captions:
  - "כרטיסי צמחים עם טבעת ימים עד ההשקיה הבאה"
  - "מד לחות ומדידה ידנית בתוך כרטיס צמח"
  - ""
credit_mode: "full_name"
creator_name: "שראל מאוזנר"
verification_status: "נבדק"
---

## 1. Goal and expected result

Build a personal houseplant-care dashboard as one HTML page in the person's language (the original is Hebrew, right to left). One person, or one household, uses it daily on a phone and on a computer.

The finished page does the following:
- Shows one card per plant: photo, name, Latin name, room, and full care info (water, light, fertilizer, temperature, humidity, hardiness, growth rate, pruning, propagation, common problems, pet toxicity, a fun fact, and notes about this specific plant from its photo).
- Shows six 1–5 indicators (water, light, humidity, hardiness, difficulty, growth) as small bars, with the levels translated into words.
- Waters on a fixed weekly watering day. Each plant has an interval in weeks (1, 2 or 4) for summer and for winter. Season is set automatically from the date (winter = November to February). There is no season toggle.
- Shows a countdown ring on each card and a 4-week watering board grouped by room.
- Has a "watered today" button with a green check. Pressing it again undoes. A line above it shows when the plant was last watered.
- Takes an optional reading from a 1–10 analog moisture meter on each plant. It re-estimates the days to the next watering from that reading and the plant's own threshold.
- Lets the person manage rooms (add, rename, delete), filter by room, group by room, and sort (most urgent, sensitivity, light, ease, water need, humidity, growth, name). Card order stays fixed after watering or measuring until the page is reloaded or the view changes.
- Fertilizing reminders by plant group (foliage, fertilizer-sensitive, succulents; March to October), salt-flush reminders (March, June, October), and a "no drainage" flag per plant.
- Add plant (name, photo, room, last watering date) and delete plant (trash icon with confirmation). A new plant starts with only the person's data, and an AI assistant fills in its care info later.
- Works on phones and computers at any screen size, and can be saved to the phone home screen with an icon.
- Optional: syncs across devices, and shows live Zigbee soil-sensor readings for information only.

Success looks like this: the person opens the page, sees which plants need water today, taps "watered today", and the same state appears on their other devices.

## 2. Models and tools

| Model / tool | Used for | Cost | Free alternative |
|---|---|---|---|
| Claude Opus 5.5 (Claude app with a code workspace) | Identified the plants from photos, wrote all care content, wrote and tested the page, deployed it | Covered by the builder's existing Claude plan; exact cost not recorded | Any capable coding assistant |
| Claude Code (on the builder's Windows PC) | Installed and configured Home Assistant for the optional sensors. Model version not recorded. | Not recorded | Any coding assistant with shell access, or manual setup |
| Single HTML file (HTML, CSS, vanilla JavaScript) | The whole app | Free | — |
| Google Fonts (Frank Ruhl Libre, Assistant) | Hebrew typography | Free | System fonts |
| Pillow (Python) | Cropped and resized plant photos to 480×640 JPEG | Free | Any image editor |
| Playwright (headless Chromium) | Automated checks of the page during the build | Free | Manual testing in a browser |
| GitHub Pages | Hosting (optional) | Free tier | Any static host, or just open the file |
| Firebase Realtime Database | Cross-device sync over REST (optional) | Free tier used; no charge recorded | No sync: each device keeps its own data |
| Home Assistant OS in VirtualBox, with the official Tuya integration (QR login) | Reads the soil sensors and pushes them to Firebase (optional) | Free software | Leave sensors out |
| Smart Life app with a Tuya Zigbee gateway and Zigbee soil sensors | Sensor hardware (optional) | Purchase price not recorded | Analog moisture meter only |

Note: earlier sessions of this build may have used other Claude versions. Only the version above was recorded.

## 3. Prerequisites and accounts

Required:
- Any capable AI coding assistant.
- Photos of the plants, one per pot, taken from the side in daylight.
- A phone or computer with a modern browser.

Optional, only if the person wants these features:
- Cross-device sync: a free Firebase project with a Realtime Database. Values: `<YOUR_FIREBASE_DB_URL>`, `<YOUR_HOUSE_CODE>`.
- Web address: a free static host of the person's choice.
- Live sensors: Tuya Zigbee gateway plus Zigbee soil sensors paired in the Smart Life app, and an always-on computer (or Raspberry Pi) running Home Assistant. Values: `<HA_URL>`, `<HA_TOKEN>`.

## 4. Architecture

Components:
- `index.html`: all markup, CSS and JavaScript in one file.
  - Plant data is a built-in array. Each entry has `id`, `name`, `alias`, `lat`, `img`, `room`, `wk:[summerWeeks, winterWeeks]`, `m:[water, light, humidity, hardiness, difficulty, growth]` (1–5), `fg` (fertilizer group), `sn` (moisture-meter threshold 1–10), `low`, `easy`, `pet` (1 safe, 0 toxic, 2 unclear), and text fields `desc, water, light, fert, temp, hum, hard, grow, prune, prop, prob, tox, fun, mine`.
- State in `localStorage`:
  - `log`: last watering date per plant.
  - `prev`: the date before it, for undo.
  - `fert` and `fprev`: fertilizing dates per group.
  - `nod`: no-drainage flags.
  - `moist`: last meter reading, with value and date.
  - `rooms` and `roomOf`: the room list and each plant's room.
  - `wd`: the weekly watering day.
  - `custom`: user-added plants, with the photo as a data URL.
  - `hidden`: deleted built-in plants.
  - The sort choice.
- Optional sync: the page sends the whole state as one JSON document with `PUT <YOUR_FIREBASE_DB_URL>/h/<YOUR_HOUSE_CODE>.json`. It listens for changes with `EventSource` on the same URL, and applies a remote document only if its `updated` timestamp is newer than its own last push.
- Optional sensors: Home Assistant runs an automation every 10 minutes. It PUTs `{soil, ec, lux, rh, t, bat, ts}` per plant to `<YOUR_FIREBASE_DB_URL>/h/<YOUR_HOUSE_CODE>_s/<PLANT_ID>.json`. This is a sibling path, so the dashboard's whole-document PUT never overwrites sensor data.
- Auto-update: the page has a version constant. On load it fetches itself with `no-store` and reloads with `?v=` if the version changed, because phones cache old copies.

Data flow:

```
person ──taps──▶ index.html ──localStorage──▶ same device
                     │ (optional) PUT / EventSource
                     ▼
              Firebase Realtime DB  ◀── PUT every 10 min ── Home Assistant ◀── Tuya cloud ◀── Zigbee gateway ◀── soil sensors
```

Final file tree:

```
plants-dashboard/
├── index.html
├── manifest.webmanifest
├── apple-touch-icon.png
├── favicon.png
├── icon-192.png
├── icon-512.png
└── img/
    └── v2/
        └── <plant_id>.jpg   (480×640 JPEG, one per plant)
```

## 5. Build steps

Tell the assistant this before step 1: infer sensible defaults, write all files, and continue without asking optional questions. Ask the person only for things only they can give: plant photos, room names, their weekly watering day, and whether they want sync or sensors (default: no).

### Step 1: Identify the plants
- **Goal:** Get a reliable list of plants.
- **Prompt:**
  > Here are photos of my houseplants, one pot per photo. Identify each plant (common name in my language plus Latin name). Mark uncertain IDs as "likely". If one pot holds two species, say so. Note anything visible in the photo: pests, burnt tips, legginess, no drainage. Don't ask me anything; I'll correct you.
- **Expected result:** A list of plants with a confidence note for each. The person corrects any misidentification.

### Step 2: Build the single-file dashboard
- **Goal:** A working page with full care content.
- **Prompt:**
  > Build one self-contained index.html in my language (right-to-left if needed) that works on phones and computers. Use one card per plant with the photo (cropped 3:4, 480×640 JPEG in img/), name, Latin name, and full care info: water, light, fertilizer, temperature, humidity, hardiness, growth, pruning, propagation, problems, pet toxicity, fun fact, and notes from my photo. Add six 1–5 indicators (water, light, humidity, hardiness, difficulty, growth) shown as bars, with the levels in words. Store all state in localStorage. Write all content yourself and don't ask me questions.
- **Expected result:** index.html and img/ open in any browser and show every plant.

### Step 3: Add watering logic
- **Goal:** Reliable "when to water".
- **Prompt:**
  > Water on one fixed weekday (default Saturday, changeable). Each plant has an interval in weeks for summer and winter (1, 2 or 4). Winter is November to February, chosen from today's date with no toggle. Round each plant's due date to the nearest watering day. Add a countdown ring per card, a 4-week watering board grouped by room (weekly plants must appear in every week column), a "watered today" button that turns green with a check and undoes on a second tap, and a "last watered" line above it. Use local dates, not UTC.
- **Expected result:** Tapping "watered today" moves the plant to the right future week, and tapping again restores the previous date.

### Step 4: Add rooms, filters and sorting
- **Goal:** Organize by place.
- **Prompt:**
  > Add rooms: a room selector per card; add, rename and delete rooms; filter chips per room; group by room. Add a sort menu (most urgent, sensitivity, light, ease, water need, humidity, growth, name) with a reverse button, remembered on the device. After watering or measuring, keep the card order until reload or a filter, sort or room change.
- **Expected result:** The cards regroup and re-sort only when the view changes.

### Step 5: Add fertilizing, salt flush and drainage
- **Goal:** Seasonal reminders.
- **Prompt:**
  > Put each plant in a fertilizer group: foliage (half strength every 3–4 weeks), fertilizer-sensitive (quarter strength monthly), or succulents and cacti (monthly in the growing season). Show fertilizing only March to October, with a "fertilized" button per group. Add salt-flush reminders in March, June and October, and a per-plant "no drainage" flag that changes the advice. Put both sections at the end of the page.
- **Expected result:** Two sections at the bottom that change with the month.

### Step 6: Add the analog moisture meter
- **Goal:** Water by measurement, not only by calendar.
- **Prompt:**
  > Give each plant a threshold on a 1–10 analog meter (for example ferns 4, most foliage plants 3, hardy plants 2, succulents 1). Show it as a 10-cell colored gauge (red 1–3, green 4–7, blue 8–10) with only the color and number. Add a "today's reading" select per card. Estimate days to the threshold: assume 8 right after watering, decay linearly, and learn the rate from the reading. When a reading exists, the ring, status line and text must show the same countdown. Clear the reading when the plant is watered.
- **Expected result:** Entering a reading changes the countdown consistently in all three places.

### Step 7: Add and delete plants from the page
- **Goal:** Let the person manage the list without code.
- **Prompt:**
  > Add a "+ Add plant" button that opens a form: name (required), photo (camera or gallery, resized in the browser to 480×640 JPEG data URL), room, and last watering date (default today). A new plant shows only the person's data, a default weekly schedule, and a note that care info will be added later. Add a small trash icon on every photo, with a confirm, that deletes the plant (built-in plants are hidden, added ones removed). Escape all user text.
- **Expected result:** Added plants appear and persist after reload. Deleted ones disappear.

### Step 8: Make it installable and self-updating
- **Goal:** It feels like an app on the phone.
- **Prompt:**
  > Add a manifest and 180/192/512 px plant icons for "Add to Home Screen". Add a version constant. On load, fetch the page with cache: 'no-store' and reload with ?v= when the version differs.
- **Expected result:** The home-screen icon opens the page, and new versions appear without clearing the cache.

### Step 9: Publish
- **Goal:** Open it anywhere.
- **Action:** The simplest option needs no account: send index.html plus img/ (zipped) to yourself and open it on each device. Without sync, each device keeps its own data.
- **Optional:** Upload the folder to any static host you prefer to get a web address.
- **Expected result:** The page opens on phone and computer.

### Step 10 (optional): Sync across devices
- **Goal:** Same data on every device.
- **[CAUTION]** This creates a cloud database and stores your plant data in it. Anyone who knows both the URL and the house code can read and write it.
- **Prompt:**
  > Add optional sync with a Firebase Realtime Database over REST, with no SDK and no login. PUT the whole state {log, prev, fert, fprev, nod, moist, rooms, roomOf, wd, custom, hidden, updated} to <YOUR_FIREBASE_DB_URL>/h/<YOUR_HOUSE_CODE>.json, debounced. Listen with EventSource and apply only documents newer than my last push. If no house code is set, work offline. Also give me these security rules to paste in the Firebase console, so the list of codes cannot be read and short codes are refused: {"rules": {".read": false, ".write": false, "h": {"$code": {".read": "$code.length >= 24", ".write": "$code.length >= 24"}}}}. Generate a random house code of at least 24 characters. It works like a password, so never put it in the page source or in a public repository.
- **Expected result:** Watering on the phone shows on the computer within seconds.

### Step 11 (optional): Live soil sensors
- **Goal:** Show sensor readings on the cards.
- **[CAUTION]** This installs software on an always-on computer and links your Smart Life account to Home Assistant.
- **Action:** Pair the gateway and sensors in Smart Life. Install Home Assistant, then add the Tuya integration (it uses a QR code from the Smart Life app, with no developer account). Then give your coding assistant the instructions in section 6.
- **Dashboard prompt:**
  > Read <YOUR_FIREBASE_DB_URL>/h/<YOUR_HOUSE_CODE>_s.json live. Show a "smart sensor, info only" box on matching cards: soil %, temperature, battery, time since the last report. Warn if one sensor has gone silent (keep its last reading), and give a separate warning if no sensor has reported for 40 minutes (Home Assistant is down). Do not use sensors for watering decisions.
- **Expected result:** Fresh readings appear on the matching plant cards within 10 minutes.

### Step 12: Ask the two questions
- **Goal:** Fit the result to the person.
- **Action:** Right after building, the assistant asks exactly these two questions in the person's language:
  1. Does it work? If not, write what is not right.
  2. What would you like to add or change so it fits you?

  In Hebrew: "1. זה עובד? אם לא, כתבו מה לא טוב." and "2. מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?"

  When the person answers, the assistant fixes what is not right first, then makes the changes, and gives the full updated result again.
- **Expected result:** A second, improved version.

## 6. Key prompts and instruction files

Instruction to give a coding assistant on the always-on computer for the optional sensor bridge (condensed from the original file; secrets replaced):

```
Set up a free, permanent bridge from Tuya Zigbee soil sensors to my plant dashboard. Talk to me in my language.
Ask before changing power, update or startup settings. I create every account, password and token myself; never store them anywhere except a local .env file.

1. Install Home Assistant OS in VirtualBox: 2 GB RAM, 2 CPUs, EFI, bridged network. Start it headless and auto-start it with Windows using Task Scheduler.
2. Install the Samba share add-on so you can edit configuration.yaml. I create a long-lived token: HA_URL=<HA_URL>, HA_TOKEN=<HA_TOKEN> in .env.
3. Add the official Tuya integration (User Code from Smart Life → Me → ⚙ → Account and Security, then scan the QR code). List the sensor entities and map them to plant ids.
4. Add the rest_command and automation below. Fire the automation once and show me the curl output of <YOUR_FIREBASE_DB_URL>/h/<YOUR_HOUSE_CODE>_s.json.
5. Never write to <YOUR_FIREBASE_DB_URL>/h/<YOUR_HOUSE_CODE>.json (that is the dashboard's own document).
6. Make a full backup. Add a phone notification if a sensor has not reported for 2 hours.
```

Home Assistant `configuration.yaml`:

```yaml
rest_command:
  plant_sensor_push:
    url: "<YOUR_FIREBASE_DB_URL>/h/<YOUR_HOUSE_CODE>_s/{{ plant }}.json"
    method: PUT
    content_type: "application/json"
    timeout: 20
    payload: "{{ body | to_json }}"
```

Automation body per plant (trigger: `time_pattern` every 10 minutes; use `repeat: for_each` over a list of plants):

```yaml
body: >-
  {{ {
    "soil": states('sensor.<SOIL_ENTITY>') | float(none),
    "ec":   states('sensor.<EC_ENTITY>')   | float(none),
    "lux":  states('sensor.<LUX_ENTITY>')  | float(none),
    "rh":   states('sensor.<RH_ENTITY>')   | float(none),
    "t":    states('sensor.<TEMP_ENTITY>') | float(none),
    "bat":  states('sensor.<BAT_ENTITY>')  | float(none),
    "ts":   (now().timestamp() * 1000) | int
  } }}
```

Prompt used later to add a sensor:

```
Add the new Tuya soil sensor "<SENSOR_NAME>" to the plant_sensor_push automation as plant "<PLANT_ID>" (same keys), fire it once, and show me the Firebase output.
```

Prompt to turn an added plant into a full card:

```
Fill in the care info for the plants I added from the page. Identify each one from its photo, write all care fields and indicators, keep its id so its watering history stays, and remove it from the added-plants list.
```

## 7. Configuration and placeholders

| Placeholder | What to put there | Where to get it |
|---|---|---|
| `<YOUR_FIREBASE_DB_URL>` | Realtime Database URL, no trailing slash | Firebase console → Realtime Database |
| `<YOUR_HOUSE_CODE>` | Long random string that names your data | Generate one (20+ random letters and digits) |
| `<PLANT_ID>` | Short id of a plant in the page (e.g. `fern`) | The plant array in index.html |
| `<HA_URL>` | Home Assistant address, e.g. `http://<IP>:8123` | Your router or the VM's IP |
| `<HA_TOKEN>` | Long-lived access token | Home Assistant → Profile → Security |
| `<SOIL_ENTITY>`, `<EC_ENTITY>`, `<LUX_ENTITY>`, `<RH_ENTITY>`, `<TEMP_ENTITY>`, `<BAT_ENTITY>` | Sensor entity ids | Home Assistant → Developer tools → States |
| `<SENSOR_NAME>` | Device name you gave in Smart Life | Smart Life app |

## 8. Acceptance tests

1. **Given** a plant with a 2-week interval last watered today, **when** the page loads, **then** its ring shows about 2 weeks and it appears in the board column about two weeks ahead.
2. **Given** a plant not watered today, **when** "watered today" is tapped twice, **then** the button turns green with a check after the first tap, and the second tap restores the previous last-watered date.
3. **Given** a plant with meter threshold 1, **when** a reading of 4 is entered, **then** the ring, the status line and the text all show the same number of days.
4. **Given** the list sorted by "most urgent", **when** a plant is marked watered, **then** card order does not change until the page is reloaded or the filter changes.
5. **Given** the add form, **when** a name, photo and room are submitted, **then** a new card appears with that photo and room, no "all info" button, and it is still there after reload. Deleting it (with confirm) removes it.
6. **Given** sync is set up on two devices, **when** a plant is watered on one device, **then** the other device shows it within a few seconds.
7. **Given** today is in December, **when** the page loads, **then** winter intervals are used, and the fertilizing section shows that fertilizing is out of season (March to October).

## 9. Known pitfalls and fixes

- Dates were off by one day. `toISOString()` uses UTC. Fix: format dates from local year, month and day.
- "In 3 weeks" showed for 4-week plants, because weeks were counted from the next watering day. Fix: count days and weeks from today.
- Weekly plants were missing from future board columns. Fix: project each plant recurrently (`for k = slot; k < 4; k += interval`).
- The phone kept showing an old version from cache. Fix: version constant, a `no-store` fetch, and reload with `?v=`.
- Dark mode showed white text on white cards. Fix: use CSS variables for all card colors.
- Ring and text disagreed (1 day vs 3 days). The ring counted to the fixed watering day; the text counted from the meter reading. Fix: one estimate drives all three places when a reading exists.
- The dashboard's whole-document PUT would erase sensor data. Fix: store sensors at a sibling path (`<HOUSE_CODE>_s`).
- The database rules allowed only one path prefix, so writes elsewhere were denied. Fix: keep sensor data under the same allowed prefix.
- The Smart Life app showed "Unable to open the Mini-Program (error code: 10010)" when opening the gateway. The device was paired; only its panel failed to load. Fix: update or restart the app, and add sub-devices with "+ Add device". It cleared on its own later.
- Tuya's cloud developer API needs a trial that must be renewed periodically. Fix: use the Home Assistant Tuya integration with QR login, which needs no developer account.
- A sensor showed "connection failure" while reporting 100% battery. Fix: take the batteries out and put them back.
- Home Assistant stopped pushing for about 21 hours because the host PC or VM was down. Fix: auto-start the VM, add a dashboard warning when no sensor reports for 40 minutes, and add a phone alert.
- Cheap capacitive sensors gave misleading absolute values (soil % rose over 10 days without watering; probably soil settling and temperature drift). Fix: show sensors as information only; watering follows the analog meter and the schedule.
- A GitHub Pages deploy failed once (the build passed, the deploy failed). Fix: push an empty commit to redeploy.
- Plant misidentifications from photos (e.g. aglaonema vs cordyline). Fix: mark uncertain IDs and let the person correct them.

## 10. Cost and time

- Money: no paid service was required. GitHub Pages and Firebase were used on free tiers. Sensor and gateway prices were not recorded.
- AI cost: not recorded.
- Time: built over several weeks of short sessions. Total hours were not recorded. The core page without sync and sensors is the smallest part.

## 11. Variations and next ideas

- Fill in care info automatically for newly added plants from their photos.
- Push notifications on watering day.
- A watering history chart per plant.
- Calibrate each sensor against the analog meter, and re-enable sensor-driven estimates only if they prove reliable.
- Outdoor and balcony plants with frost alerts from a weather service.
- Export and import the data as a JSON file, for backup without any cloud service.

## 12. Safety checklist

[x] secrets removed
[x] personal data removed
[x] third-party material linked, not pasted
