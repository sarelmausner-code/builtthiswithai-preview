---
name: "ערפל: סינתיסייזר אווירה בדפדפן"
one_liner: "מחזיקים פד לאקורד, מחליקים על פס למלודיה, ומקליטים לופ. גם מי שלא מנגן נשמע טוב."
what_it_does: "כלי נגינה שרץ בדפדפן. שבעה פדים מנגנים אקורדים שתמיד מתאימים לסולם, ופס מלודיה שמגיב להחלקה: לצדדים משנים צליל, למעלה הצליל נפתח. יש ארפג׳, השארת צליל, הקלטת לופ, חמישה צלילים מוכנים, מרחב והד. הרקע זז לפי עוצמת הצליל. מנגנים במגע, בעכבר או במקלדת."
problem: "סינתיסייזרים אמיתיים יקרים ומסובכים, ותוכנות מוזיקה דורשות לימוד. כאן פותחים דף ומתחילים ליצור צליל תוך שניות, בלי לדעת תווים."
models:
  - "Claude"
tools:
  - "HTML"
  - "CSS"
  - "JavaScript"
  - "Web Audio API"
models_detail: "הפרויקט המקורי DR-01 של Jamie Marsland נבנה עם Claude בשיחה אחת. את הגרסה שלנו כתב ובנה Claude לפי קובץ הפרומפט שכאן."
category: "יצירה ומדיה"
difficulty: "בינוני"
build_time: "כמה שעות"
needs_paid_services: "לא. כל הצלילים נוצרים בדפדפן, בלי קבצים ובלי הרשמה."
screenshot_files:
  - "images/ambient-synth-desktop.png"
  - "images/ambient-synth-mobile.png"
screenshot_captions:
  - "הסינתיסייזר עם שני אקורדים פעילים, במחשב."
  - "הסינתיסייזר עם שני אקורדים פעילים, בתצוגת נייד."
screenshot_labels:
  - "צילום מסך אמיתי"
  - "צילום מסך אמיתי"
credit_mode: "display_name"
creator_name: "Jamie Marsland"
verification_status: "נבדק"
verification_note: "נבנה ונבדק במחשב ובתצוגת נייד."
source_url: "https://www.pootlepress.com/2026/03/i-built-an-ambient-synth/"
facts_checked_on: "22.12.2026"
order: 18
---

## 1. Goal and expected result

Build a single-file ambient synthesizer (`index.html`) with the Web Audio API. Someone with no musical training should make a pleasant sound in the first five seconds, because every note stays in the chosen scale.

## 2. Models and tools

- Original project: Jamie Marsland, https://www.pootlepress.com/2026/03/i-built-an-ambient-synth/
- This file was written by Built This With AI from the public description. It is not the original prompt and contains no code from the original.
- Rebuild stack: HTML, CSS, JavaScript, Web Audio API.

## 3. Prerequisites and accounts

- A modern browser on a computer or a phone.
- No accounts and no paid services.

## 4. Architecture

- Signal path: three detuned oscillators per note, stereo panned, into an envelope, a shared low-pass filter with a slow LFO, then dry, delay and reverb, then a compressor.
- The reverb impulse response is generated in code. No audio files.
- The arpeggio is scheduled ahead on the audio clock, not with plain timers.
- The looper records gestures (press, release, slide), not audio, so the sound can change while the loop plays.

## 5. Build steps

1. Show a start screen. Browsers allow sound only after a tap.
2. Build the voice, the filter and the envelope, then seven chord pads.
3. Add the melody ribbon: left to right picks the note, up opens the filter.
4. Generate the reverb and add a tempo-based delay.
5. Add arpeggio, hold, looper, key, scale and chord type.
6. Add five presets, each with its own sky colours, and a background that reacts to the sound level.

## 6. Key prompts and instruction files

Paste this prompt into any AI coding assistant to build the app from scratch:

> Build a complete, polished single-file `index.html`: build a single-file ambient synthesizer (`index.html`) with the Web Audio API. Someone with no musical training should make a pleasant sound in the first five seconds, because every note stays in the chosen scale.
>
> Match the language of the user (Hebrew with right-to-left layout if asked in Hebrew, otherwise English). No build tools. Write original text, names and graphics.
>
> Requirements:
> 1. **Pads**: seven chords built on the degrees of the chosen key and scale (minor, major, dorian). Chord types: triad, seventh, add 9, sus 4. Hold to play, release to fade.
> 2. **Hold mode**: a tap keeps the chord, another tap releases it, so chords can be stacked.
> 3. **Melody ribbon**: about two octaves of scale notes. Sliding glides between notes, and moving up makes the sound brighter.
> 4. **Arpeggio** with a tempo slider from 50 to 140.
> 5. **Looper**: record, play, pause and stop. It records the gestures.
> 6. **Presets**: five different sounds that change waveform, envelope, filter, reverb, delay and the colours of the page.
> 7. **Controls**: brightness, space, echo, tempo and volume.
> 8. **Keyboard**: keys 1 to 7 for the pads and A to L for the melody.
> 9. **Safety**: a compressor on the output, no clicks, and a stop button that silences everything.
> 10. **Design**: seven tall translucent columns over a gradient sky. Pads and ribbon run left to right, also in a Hebrew page.
>
> Check your work against these tests before delivering:
> - After the start button, holding a pad gives a sound and releasing it fades out.
> - Record a short loop: it plays in a cycle and releases all its notes at the end.
> - The stop button leaves no hanging notes.
> - Two chords can be held together in hold mode.
> - At 390px all pads fit with no horizontal scroll.
>
> After delivering the finished app (MANDATORY):
> End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
> 1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
> 2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
> When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 7. Configuration and placeholders

- Default: A minor, triads, 84 BPM.
- Volume starts at 70 percent.

## 8. Acceptance tests

1. After the start button, holding a pad gives a sound and releasing it fades out.
2. Record a short loop: it plays in a cycle and releases all its notes at the end.
3. The stop button leaves no hanging notes.
4. Two chords can be held together in hold mode.
5. At 390px all pads fit with no horizontal scroll.

**After you build and deliver the project (MANDATORY):**

End your reply by asking the user in their language (Hebrew if they wrote in Hebrew) exactly these two questions, and wait for the answer:
1. "זה עובד? אם לא, כתבו מה לא טוב." (Does it work? If not, write what is not right.)
2. "מה תרצו להוסיף או לשנות כדי שזה יתאים לכם?" (What would you like to add or change so it fits you?)
When they answer, fix what is not right first, then apply their changes and return the full updated result.

## 9. Known pitfalls and fixes

- **No sound on iPhone**: create and resume the audio context inside the tap. Also check the silent switch.
- **Stuck notes**: handle pointer cancel and losing window focus.
- **Clicks**: never set the gain directly. Always ramp it.
- **Unsteady arpeggio**: schedule notes slightly ahead with the audio clock.

## 10. Cost and time

- Cost: free to run. Your AI tool may have its own usage limits.
- Estimated build time: 1 to 2 hours including changes.

## 11. Variations and next ideas

- Export the recording as an audio file.
- MIDI keyboard support.
- More scales and your own presets.

## 12. Safety checklist

- Start at a moderate volume, especially with headphones.
- Runs locally, with no network requests.
