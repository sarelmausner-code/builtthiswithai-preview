---
name: "Voidstruck — חקר גלקסיה ב-HTML אחד"
one_liner: "משחק חקר חלל פרוצדורלי בקובץ HTML אחד: טסים בין מערכות שמש, נוחתים על כוכבי לכת, חוקרים עם ג׳טפק ומוצאים דרך הביתה."
what_it_does: "משחק חקר חלל בהשראת Voidstruck של vitaminclaude — משחק שנוצר כולו עם Claude Code ב-4 ימים ודחס 150 מיליון מערכות שמש פרוצדורליות לתוך קובץ HTML אחד של 299KB, בלי אף תמונה או קובץ סאונד חיצוני. ממריאים בחללית, קופצים בין כוכבים על מפת גלקסיה, נוחתים על כוכבי לכת מסוגים שונים (אוקיינוס, לבה, קריסטל, קרח), יוצאים לחקור ברגל ובג׳טפק, כורים משאבים, משדרגים את החללית ומתקדמים במסע חזרה הביתה."
problem: "משחקי חקר חלל פתוחים בדרך כלל דורשים הורדות של עשרות ג׳יגה ומחשב חזק. הפרויקט מדגים איך אפשר לבנות עולם חלל שלם שנוצר בזמן אמת מקוד בלבד, ורץ ישירות בדפדפן."
models:
  - "Claude"
tools:
  - "Claude Code"
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "Web Audio API"
models_detail: "הפרויקט המקורי Voidstruck של vitaminclaude נבנה עם Claude Code (Claude Fable 5.2) ב-4 ימים ו-170 קומיטים כקובץ HTML יחיד בגודל 299KB. גרסת הבנייה מחדש משתמשת ב-HTML5 Canvas + Web Audio API כך שהיא רצה חלק בכל דפדפן, כולל iPhone Safari, בלי תלות ב-WebGPU."
category: "כיף ומשחקים"
difficulty: "מתקדם"
build_time: "יום ויותר"
needs_paid_services: "לא. עובד בחינם לגמרי בדפדפן."
screenshot_files:
  - "images/voidstruck-desktop.png"
  - "images/voidstruck-iphone13.png"
screenshot_captions:
  - "צילום מסך אמיתי של Voidstruck (חקר גלקסיה) במחשב."
  - "צילום מסך אמיתי של Voidstruck ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "vitaminclaude"
link_github: "https://github.com/vitaminclaude/voidstruck"
link_website: "https://voidstruck.com/original/"
verification_status: "נבדק"
verification_note: "נבנה מחדש ונבדק במחשב וב-iPhone (Safari)."
source_url: "https://github.com/vitaminclaude/voidstruck"
source_home: "https://voidstruck.com/original/"
facts_checked_on: "19.12.2026"
order: 15
---

## 1. Goal and expected result

Build a standalone, single-file (`index.html`) procedural space exploration game inspired by `vitaminclaude/voidstruck` — zero downloads, zero image/audio assets, everything generated live from deterministic seeds in pure HTML5 Canvas + Web Audio API so it runs smoothly on both desktop and iPhone Safari.

Story & loop: A jump-drive test throws your ship 2,500 light-years from Sol (Home). Navigate a vast seed-generated galaxy map, fly your starship inside star systems, land on diverse procedural planets (Ocean, Lava, Crystal, Ice, Desert biomes), step out on foot with a jetpack to scan anomalies and mine minerals, trade/upgrade your jump drive and fuel tank at orbital stations, and chart your way home — with save-game persistence in `localStorage` and a synthesized ambient space soundtrack.

## 2. Models and tools

- Original creator: `vitaminclaude` (built in 4 days / 170 commits using Claude Code with Claude Fable 5.2, 299 kB single HTML file using WebGPU + Web Audio).
- Rebuild stack: Single self-contained `index.html` using HTML5 Canvas 2D (universal compatibility across desktop Chrome/Safari and iPhone Safari without requiring WebGPU), Mulberry32 deterministic PRNG for infinite seeded star systems, and Web Audio API for procedural ambient synth & thruster SFX.

## 3. Prerequisites and accounts

- Any modern desktop or mobile browser (Chrome, Safari, iPhone Safari).
- No accounts, downloads, or paid services.

## 4. Architecture

Single self-contained HTML file (`index.html`) with 3 seamless game modes:
1. **Galaxy Map Mode**: Pan/zoom infinite seed-generated star field (deterministic integer hash + Mulberry32 PRNG), showing star spectral types, distance to Sol (starting at 2,500 LY), fuel range ring, visited markers, and one-click Warp Jump animation.
2. **Star System Flight Mode**: Top-down 2D Newtonian-lite ship flight around a glowing central star, orbiting procedural planets (each with unique biome palette, rings/moons, and resource profile), and an orbital trade/upgrade station. Approach any solid planet and press **Land** (or tap button).
3. **Planet Surface Exploration Mode**: Side-view procedural terrain generated from the planet's seed (hills, craters, glowing crystals, sky gradient, gravity matched to planet size). Walk and fly with a **Jetpack** (WASD/Arrows + Space on desktop; clean on-screen touch D-pad + Jetpack/Mine buttons on mobile), mine mineral nodes, collect ancient jump-beacon logs, and return to your landed ship to take off.
- **Progression & HUD**: Fuel, Hull, Credits, Cargo, Jump Range upgrade, Jetpack upgrade, Beacon Story Log (3 endings or return-to-Sol victory), auto-saved to `localStorage`.

## 5. Build steps

1. Create `index.html` with a crisp sci-fi HUD (deep space `#05040c`, cyan/amber telemetry accents, responsive full-viewport canvas).
2. Implement deterministic Mulberry32 PRNG + coordinate hash so every star sector `(x, y)` and planet always generates the exact same name, biome, terrain, and resources.
3. Build Star System Flight mode (smooth ship thrust, starlight parallax, orbiting planets, station docking modal for fuel/trading/upgrades).
4. Build Galaxy Map mode with warp-jump tunnel transition and progress counter toward Sol.
5. Build Planet Surface mode with procedural terrain, walking + jetpack physics, mineral mining, and ship takeoff.
6. Add synthesized Web Audio ambient drone + thruster/mining/warp SFX (mutable) and mobile touch controls.
7. Verify smooth 60fps playability on desktop (1280×800) and iPhone Safari (390×844).

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, playable procedural space exploration game inspired by **Voidstruck** in ONE self-contained `index.html` file with zero external libraries, zero images, and zero audio files (pure HTML5 Canvas 2D + Web Audio API so it runs smoothly on both desktop and iPhone Safari). Match UI text to the user's language (Hebrew RTL if asked in Hebrew, otherwise English).
>
> Requirements:
> 1. **Deterministic Seeded Galaxy**: Use a fast PRNG (Mulberry32) so thousands/millions of star systems are generated on the fly from coordinates, each with a procedural name, star color, 2–6 orbiting planets across 5 biomes (Ocean, Lava, Crystal, Ice, Desert), and an orbital station. You start 2,500 light-years from Home (Sol).
> 2. **3 Seamless Modes**:
>    - **System Flight**: Pilot your ship smoothly around the star system with thruster particles; approach planets to Land or stations to Dock.
>    - **Planet Surface**: Side-scrolling procedural terrain matching the planet's biome and gravity. Explore on foot and with a **Jetpack**, mine glowing mineral nodes, discover story beacons, and return to your ship to launch back to orbit.
>    - **Galaxy Map & Warp**: Interactive star map showing jump range circle and direction toward Sol; click a star in range to trigger a brief warp-tunnel transition.
> 3. **Station Upgrades & Persistence**: Sell mined minerals at stations to refuel and upgrade Jump Range, Fuel Tank, and Jetpack. Auto-save progress in `localStorage` with a New Game option.
> 4. **Synthesized Space Audio**: Procedural Web Audio ambient space pad, gentle thruster hum, mining chime, and warp whoosh (with a clear Mute/Sound toggle).
> 5. **Desktop & Mobile Controls**: Keyboard controls (WASD/Arrows, Space, E, M) on desktop, plus automatic clean touch controls (joystick/buttons) on touchscreens / iPhone Safari (390px) with zero scrollbars.
>
> **After delivering the finished app (MANDATORY):** End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Starting distance from Home (Sol): `2500` LY.
- Default galaxy seed: `4201` (changeable on the title screen).
- Storage key: `btwai_voidstruck_save_v1`.

## 8. Acceptance tests

1. Open `index.html` — title screen renders with 0 console errors; starting a game spawns the ship in a live star system with orbiting planets.
2. Fly to a planet and press Land — smoothly transitions to procedural planet surface where walking, jetpack flight, and mining work.
3. Return to ship, launch to orbit, dock at station — sell minerals and buy fuel/upgrade.
4. Open Galaxy Map and warp to a neighboring star — fuel decreases, distance to Sol updates, and new procedural star system loads.
5. Check on 390×844 mobile viewport — touch controls appear cleanly, canvas fills screen with no horizontal scroll.

**After you build and deliver the project (MANDATORY):**
End your reply to the user with exactly these two questions in the user's language (Hebrew if they wrote in Hebrew, otherwise their language), and wait for their reply:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When the user answers, fix what is not right first, then make their requested changes, and deliver the full updated result again.

## 9. Known pitfalls and fixes

- **WebGPU compatibility on iOS/older browsers**: Using Canvas 2D guarantees the rebuilt game works immediately on iPhone Safari and every desktop browser without hardware flags.
- **Unreachable stars / softlock**: Always guarantee at least 2 neighboring stars within base jump range and allow emergency solar fuel scooping near any star so the player can never get permanently stranded.
- **Cluttered mobile HUD**: Keep telemetry compact in the top bar and show touch buttons only on touch devices or narrow viewports.

## 10. Cost and time

- Cost: Free ($0). Runs locally in the browser.
- Build time: 2–6 hours (or iterative rounds to polish biomes, story logs, and audio).

## 11. Variations and next ideas

- Add WebGL / Three.js 3D planet flyover mode.
- Add ship-to-ship distress beacons and branching story choices with multiple endings.
- Add a shareable Galaxy Seed code so friends can explore the exact same star sector.

## 12. Safety checklist

- 100% client-side, zero external libraries or network calls.
- All saves stay locally in `localStorage`.
