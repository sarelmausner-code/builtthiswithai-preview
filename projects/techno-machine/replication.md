---
name: "RACK-02 — מכונת טכנו וסיקוונסר בקובץ אחד"
one_liner: "מכונת תופים וטכנו מודולרית שרצה בדפדפן בקובץ HTML אחד: לוחצים Play, מסובבים כפתורים או לוחצים Reroll ללופ חדש."
what_it_does: "מכונת טכנו וסיקוונסר מבוססת Web Audio API של היוצר SSX360 (שהגיעה ל-240 נקודות ב-Show HN), כולה בתוך קובץ HTML אחד בלי ספריות חיצוניות ובלי התקנה. לוחצים Play ונוצר מיד לופ טכנו היפנוטי עם ערוצי Kick, Hi-Hat, Clap ו-Bassline, אפשר לשנות BPM, לסובב פילטר, רזוננס ודיליי בזמן אמת, ללחוץ Reroll או Mutate כדי לייצר תבנית חדשה, ולשמור סצנות."
problem: "תוכנות הפקה מוזיקלית (DAW) וסינתיסייזרים כבדים דורשים התקנות, פלאגינים וזמן למידה ארוך. כאן פותחים קובץ אחד בדפדפן ומתחילים לנגן וליצור לופים תוך שניות."
models:
  - "AI coding assistant"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "Web Audio API"
models_detail: "הפרויקט המקורי RACK-02 של SSX360 פורסם ב-Show HN באוגוסט 2026 כקובץ HTML יחיד ללא ספריות חיצוניות (שם המודל הספציפי לא צוין). קובץ זה מאפשר לבנות מכונת טכנו וסיקוונסר מלאה בקובץ HTML אחד עם Web Audio API."
category: "יצירה ומדיה"
difficulty: "מתקדם"
build_time: "כמה שעות"
needs_paid_services: "לא. עובד בחינם לגמרי בדפדפן."
screenshot_files:
  - "images/techno-machine-desktop.png"
  - "images/techno-machine-iphone13.png"
screenshot_captions:
  - "צילום מסך אמיתי של מכונת הטכנו והסיקוונסר במחשב."
  - "צילום מסך אמיתי של מכונת הטכנו ב-iPhone (Safari)."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "SSX360"
link_website: "https://ssx360.github.io/rack-02/rack.html"
verification_status: "נבדק"
verification_note: "נבנה מחדש ונבדק במחשב וב-iPhone (Safari)."
source_url: "https://news.ycombinator.com/item?id=49419351"
source_home: "https://ssx360.github.io/rack-02/rack.html"
facts_checked_on: "19.12.2026"
order: 12
---

## 1. Goal and expected result

Build a standalone, single-file (`index.html`) modular techno synthesizer and 16-step sequencer inspired by SSX360's RACK-02 (`https://ssx360.github.io/rack-02/rack.html`), running purely in the browser via the Web Audio API with zero external libraries or audio sample files.

Users press **Play** to start a driving techno loop (default 132 BPM), toggle steps on a 16-step grid for 4 synthesized voices (Kick with punch/rumble, Closed/Open Hi-Hat, Clap/Snare, and Acid Bassline with pitch & accent), tweak live rotary/slider controls (Filter Cutoff, Resonance, Decay, Delay Feedback, Drive), click **Reroll** for a brand-new musical pattern or **Mutate** to evolve the current loop, and switch between saved **Scenes (A/B/C/D)** plus live performance buttons (**Fill**, **Drop**, **Mute tracks**).

## 2. Models and tools

- Original creator: SSX360 (Show HN, August 2026 — single HTML file, zero external libraries).
- Rebuild stack: Single `index.html` using vanilla HTML5, CSS3, ES6 JavaScript, and the browser's native **Web Audio API** (synthesized drums + acid synth + lookahead clock scheduler).

## 3. Prerequisites and accounts

- A modern desktop or mobile browser with Web Audio support (Chrome, Safari, iPhone Safari).
- Speakers or headphones.
- No accounts, plugins, or paid services.

## 4. Architecture

Single-file dark hardware-inspired rack (`index.html`):
- **Audio Engine (Web Audio API)**:
  - Master bus with soft-clipping saturator + DynamicsCompressor to prevent clipping.
  - Lookahead scheduler (`setInterval` + `audioCtx.currentTime` lookahead window of 100ms) for tight, jitter-free 16th-note timing.
  - Synthesized voices: Kick (pitch-enveloped sine + subtle sub rumble), Hi-Hat (high-pass filtered white noise), Clap (multi-burst bandpass noise), Acid Bass (sawtooth/square osc through resonant low-pass filter with envelope + stereo feedback delay).
- **16-Step Sequencer Grid**: 4 rows × 16 steps with active step playhead highlight, per-track mute/volume, and bass note/accent editing.
- **Generative Controls**: `Reroll` (generates a coherent techno pattern using musical rules: 4-on-the-floor kick options, offbeat hats, syncopated bassline) and `Mutate` (subtly varies 15–25% of steps).
- **Scenes & Performance**: 4 scene slots (A–D) to save/recall patterns, plus momentary `Drop` (mutes kick) and `Fill` (snare/hat roll) buttons.

## 5. Build steps

1. Create `index.html` with a dark modular-rack UI (industrial charcoal background, crisp LED-style step indicators, tactile sliders/knobs, responsive layout for desktop and iPhone).
2. Implement the Web Audio API context initializer on first user click/tap (required by Safari/iOS audio policy).
3. Build the 4 synthesized drum/bass voices and master compressor/delay send.
4. Implement the lookahead 16-step clock scheduler synced with visual step LEDs.
5. Add `Reroll`, `Mutate`, BPM slider (110–150 BPM), track mutes, and 4 scene slots saved in `localStorage`.
6. Test audio playback, zero clipping, and responsive layout on desktop and iPhone Safari.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, single-file `index.html` modular techno synthesizer and 16-step sequencer inspired by RACK-02, using pure vanilla JavaScript and the native Web Audio API (zero external libraries, zero audio sample files).
>
> Requirements:
> 1. **Tight Lookahead Clock**: 16-step sequencer with BPM control (110–150 BPM, default 132) using Web Audio lookahead scheduling so timing never drifts, synced with a glowing playhead LED.
> 2. **4 Synthesized Voices**:
>    - **Kick**: punchy pitch-envelope sine + optional low-end rumble.
>    - **Hi-Hat**: crisp filtered noise with adjustable decay.
>    - **Clap/Perc**: layered bandpass noise burst.
>    - **Acid Bass**: sawtooth/square synth through a resonant low-pass filter with cutoff, resonance, and delay send.
> 3. **Master Safety**: Route everything through a master gain + DynamicsCompressor/soft-limiter so it sounds punchy and never clips.
> 4. **Instant Fun Controls**: Big **Play/Stop** button, **Reroll** (generates a great-sounding techno pattern immediately), **Mutate** (subtle variation), track Mute buttons, momentary **Drop** (cuts kick while held/toggled), and 4 **Scene** memory slots (A/B/C/D).
> 5. **Mobile & Safari Ready**: Unlock `AudioContext` cleanly on first tap, show a small live waveform visualizer, and keep the dark hardware-rack UI usable on both desktop (16:9) and iPhone Safari (390px) with zero horizontal scroll.
>
> **After delivering the finished app (MANDATORY):** End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Default BPM: `132`.
- Default musical scale for Acid Bass: Minor pentatonic / Phrygian root notes (e.g., F1–F2) so every `Reroll` sounds authentically techno.

## 8. Acceptance tests

1. Open `index.html` and press Play — audio starts cleanly with 0 console errors and visible moving playhead.
2. Adjust BPM, Filter Cutoff, Resonance, and Delay sliders while playing — hear immediate smooth changes with no audio pops or clipping.
3. Click `Reroll` and `Mutate` — patterns visually update on the 16-step grid and sound musical.
4. Save Scene A, reroll, save Scene B, switch back to A — exact pattern restores.
5. Check at 390×844 (iPhone viewport) — controls stay accessible with zero horizontal overflow.

**After you build and deliver the project (MANDATORY):**
End your reply to the user with exactly these two questions in the user's language (Hebrew if they wrote in Hebrew, otherwise their language), and wait for their reply:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When the user answers, fix what is not right first, then make their requested changes, and deliver the full updated result again.

## 9. Known pitfalls and fixes

- **No sound on iOS Safari**: Always create or call `audioCtx.resume()` directly inside the Play button click/touchstart handler.
- **Audio distortion / clipping**: Keep individual voice gains moderate (0.2–0.5) and place a `DynamicsCompressorNode` on the master bus.
- **Timing jitter**: Never trigger audio directly inside `setInterval`; schedule audio events slightly ahead using `audioCtx.currentTime`.

## 10. Cost and time

- Cost: Free ($0). Runs entirely in the browser.
- Build time: 1–3 hours to build and tune the synth voices.

## 11. Variations and next ideas

- WAV loop recorder using `MediaRecorder` or offline rendering (`OfflineAudioContext`).
- Export pattern as a standard `.mid` MIDI file.
- Add an "Auto-Evolve every 8 bars" toggle like RACK-02.

## 12. Safety checklist

- Runs 100% locally in the browser; no external network calls or libraries.
- Starts muted/stopped until the user explicitly presses Play, with safe default master volume.
