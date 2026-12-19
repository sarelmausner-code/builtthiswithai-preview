---
name: "Koi Pond Garden — בריכת דגי קוי אינטראקטיבית"
one_liner: "בריכת דגי קוי יפנית חיה ומרגיעה בקובץ HTML אחד: דגים ששוחים בטבעיות, עלים צפים, אדוות מים והאכלה בלחיצה."
what_it_does: "גן יפני ובריכת דגי קוי אינטראקטיבית בקובץ HTML אחד, בהשראת פרויקט Koi Pond Garden של souranyp-stack שנבנה עם Claude. כל דג שוחה בתנועת עמוד שדרה טבעית, עלי מייפל ונופרים צפים על המים, לחיצה או נגיעה במסך מפזרת אוכל ויוצרת אדוות מים כשהדגים שוחים לעברו, ואפשר להפעיל צליל מים וגשם מרגיע, לשנות מזג אוויר (שמש, גשם, ערב) ולהוסיף דגים."
problem: "לפעמים רוצים הפסקה מרגיעה ומעוררת השראה על המסך — או הדגמה ויזואלית מרשימה של מה ש-AI מסוגל לייצר בקובץ אחד בלי אף תמונה או קובץ סאונד חיצוני."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "Canvas / Three.js"
  - "Web Audio API"
models_detail: "הפרויקט המקורי Koi Pond Garden של souranyp-stack נבנה בסבבים עם Claude באמצעות Three.js ו-Web Audio API בקובץ HTML אחד. קובץ הבנייה מחדש מייצר בריכה חלקה ב-60fps (Canvas 2D / WebGL) שעובדת מעולה גם במחשב וגם באייפון בלי תלות בנכסים חיצוניים."
category: "כיף ומשחקים"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. עובד בחינם לגמרי בדפדפן."
screenshot_files:
  - "images/koi-pond-desktop.png"
  - "images/koi-pond-iphone13.png"
screenshot_captions:
  - "צילום מסך אמיתי של בריכת דגי הקוי האינטראקטיבית במחשב."
  - "צילום מסך אמיתי של בריכת דגי הקוי ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "souranyp-stack"
link_github: "https://github.com/souranyp-stack/koi-pond-garden"
verification_status: "נבדק"
verification_note: "נבנה מחדש ונבדק במחשב וב-iPhone (Safari)."
source_url: "https://github.com/souranyp-stack/koi-pond-garden"
source_home: "https://github.com/souranyp-stack/koi-pond-garden"
facts_checked_on: "19.12.2026"
order: 13
---

## 1. Goal and expected result

Build a serene, interactive Japanese koi pond garden as a single self-contained HTML file (`index.html`) inspired by `souranyp-stack/koi-pond-garden` — zero build step, zero external image/audio files, and smooth 60fps performance on both desktop and iPhone Safari.

The pond features:
- Clear turquoise/emerald water with animated dappled sunlight caustics and smooth pebbles on the pond floor.
- 8–12 procedural koi across classic varieties (Kohaku red-and-white, Showa tricolour, Golden Ogon, Platinum) swimming with fluid multi-segment spine undulation, pectoral fins, flowing tails, soft shadows on the pond bed, and natural boids/avoidance steering.
- Floating lily pads, lotus blossoms, and drifting red maple leaves.
- Click or tap anywhere on the water to create expanding concentric water ripples and drop food pellets that nearby koi smoothly turn and swim toward.
- Minimal translucent HUD controls: Weather/Time presets (**Sunny**, **Rain** with raindrops & ripples, **Lantern Night**), **Add Koi**, **Sound On/Off** (procedural Web Audio water droplets & gentle rain/stream), and **Hide UI** for full-screen zen mode.

## 2. Models and tools

- Original creator: `souranyp-stack` (GitHub, built iteratively with Claude using Three.js + procedural shaders + Web Audio).
- Rebuild stack: Single self-contained `index.html` using HTML5 Canvas 2D (zero CDN dependencies, instant load, guaranteed smooth on iPhone Safari and desktop) + Web Audio API for procedural sound.

## 3. Prerequisites and accounts

- Any modern desktop or mobile browser (Chrome, Safari, iPhone Safari).
- No accounts, downloads, or paid services.

## 4. Architecture

Single full-viewport HTML file (`index.html`):
- **Procedural Pond Bed**: Offscreen cached canvas with layered river stones, moss shading, and depth vignette so the frame loop stays fast at 60fps.
- **Koi Physics & Spine Kinematics**: Each koi is an 8–10 segment articulated spine following a smooth steering head with sine-wave tail oscillation proportional to swim speed, drawn with layered organic Bezier body shapes, variety spot patterns, translucent fins, and offset drop shadows on the pond floor.
- **Water Surface Layer**: Expanding ripple rings, gentle caustic light shimmer, drifting maple leaves, lily pads with lotus flowers, and raindrop rings in Rain mode.
- **Food & Interaction**: Click/tap drops 2–3 floating food pellets + water ripple; koi within sensing range smoothly steer to eat them.
- **Procedural Web Audio**: Filtered pink/white noise for soft water/rain ambience + sine-chirp water plops when feeding (muted by default until toggled).

## 5. Build steps

1. Create `index.html` with full-screen canvas (`100vw × 100vh`, `devicePixelRatio` capped at 2, zero scrollbars, `touch-action: none`).
2. Render the cached procedural pond bed (pebbles + subtle gradient depth).
3. Implement articulated multi-segment koi swimming with realistic steering, wall avoidance, and 4 distinct koi color varieties.
4. Add lily pads, lotus flowers, drifting maple leaves, sunlight caustics, and expanding water ripples.
5. Add click/tap feeding interaction, weather presets (Sunny / Rain / Night), Add Koi button, Hide UI toggle, and optional Web Audio soundscape.
6. Verify smooth animation and crisp visuals on desktop (1280×800) and iPhone Safari (390×844).

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a serene, ultra-smooth interactive Japanese koi pond garden in ONE self-contained `index.html` file with zero external dependencies (pure HTML5 Canvas 2D + Web Audio API, no CDN scripts, no image or audio files).
>
> Requirements:
> 1. **Full-Screen 60fps Canvas**: Fill the viewport with no scrollbars, handle window resize and `devicePixelRatio` (capped at 2), and use delta-time animation.
> 2. **Lifelike Procedural Koi**: Start with 9 koi across 4 authentic varieties (Kohaku white/red, Showa white/red/black, Golden Ogon, Platinum). Each fish must have an articulated multi-segment spine that undulates naturally as it swims, pectoral fins, flowing translucent tail, and a soft shadow projected onto the pond floor below.
> 3. **Rich Pond Environment**: Smooth pebbles and depth shading on the pond floor (cached for speed), gentle animated sunlight caustics, floating lily pads with pink lotus flowers, and slowly drifting autumn maple leaves.
> 4. **Interactive Feeding & Ripples**: Clicking or tapping anywhere creates expanding water ripples and drops food pellets; nearby koi notice the food, accelerate smoothly, and eat it with a small splash ripple.
> 5. **Minimal Translucent Controls**: Compact floating bar at the bottom with: Time/Weather toggle (**Sunny**, **Rain** with falling drops & ripples, **Night** with warm lantern glow), **Add Koi** button, **Sound** toggle (procedural Web Audio water plops + gentle rain/stream, off until tapped), and **Hide UI** button.
> 6. **Mobile & Desktop Polish**: Match UI labels to the user's language (Hebrew RTL if asked in Hebrew), work seamlessly with touch on iPhone Safari and mouse on desktop.
>
> **After delivering the finished app (MANDATORY):** End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Initial koi count: `9` (configurable via UI up to ~20 for smooth mobile performance).
- Default preset: `Sunny`, audio `Off` until user clicks Sound.

## 8. Acceptance tests

1. Open `index.html` — pond fills screen with 0 console errors, pebbles, lily pads, maple leaves, and 9 swimming koi visible immediately.
2. Click/tap on water — expanding ripples and food pellets appear, and nearby koi swim toward the food.
3. Switch between Sunny, Rain, and Night modes — lighting and rain effects change smoothly.
4. Toggle Sound — gentle procedural water sound plays without errors and stops cleanly when muted.
5. Check on 390×844 mobile viewport — smooth framerate, floating control bar fits cleanly with zero horizontal overflow.

**After you build and deliver the project (MANDATORY):**
End your reply to the user with exactly these two questions in the user's language (Hebrew if they wrote in Hebrew, otherwise their language), and wait for their reply:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When the user answers, fix what is not right first, then make their requested changes, and deliver the full updated result again.

## 9. Known pitfalls and fixes

- **Slow framerate on Retina/iPhone**: Cap `window.devicePixelRatio` at `2` and pre-render the static pebble pond bed onto an offscreen canvas instead of redrawing hundreds of stones every frame.
- **Unnatural stiff fish**: Use a chain of 8–10 spine joints that follow the head at fixed segment distances, plus gentle sine-wave tail sway.
- **Page scrolling on mobile tap**: Set `touch-action: none` on the canvas and `overflow: hidden` on `html, body`.

## 10. Cost and time

- Cost: Free ($0).
- Build time: 30–90 minutes.

## 11. Variations and next ideas

- Three.js / WebGL 3D upgrade with orbit camera and stone bridge.
- Drag-to-stroke the water surface to create continuous wake ripples.
- Daily zen quote or Pomodoro focus timer tucked unobtrusively into the corner.

## 12. Safety checklist

- 100% client-side, zero external network requests, zero tracking.
- Audio stays muted until user explicitly enables it.
