# Pressed Flowers — Keepsake Album Blueprint

- **Source:** 9-page design blueprint (*Pressed Flowers: a keepsake album blueprint*, 31 December 2026)
- **Project:** Gifts
- **Status:** Locked reference specification

## The Idea

The album is a small book of thanks. It asks for nothing: no reply button, no "come back", no countdown. The guiding image is a flower pressed between pages — something once given, kept carefully, and no longer expected to grow.

> **Guiding rule:** When a design choice is unclear, pick the quieter one.

---

## Visual Identity

### Palette

| Role | Name | Hex | Use |
| --- | --- | --- | --- |
| Background | Warm paper | `#F4F1EA` | Main pages |
| Surface | Print white | `#FBF9F4` | Photo mats |
| Text | Deep charcoal | `#1E1D1B` | Headings, body |
| Secondary text | Graphite | `#5C5852` | Dates, captions |
| Hairline | Mist | `#D9D4CA` | Rules, borders |
| Accent | Faded rose | `#A8877F` | Petals and one pressed bloom, never small text |
| Accent | Dried sage | `#8A8F7E` | Stems, sparingly |
| Lightbox | Ink | `#141312` | Full-screen viewing |

### Typography

| Use | English | Bengali |
| --- | --- | --- |
| Titles | `Cormorant Garamond`, 300 to 500 | `Tiro Bangla` |
| Note and captions | `EB Garamond`, 400 and italic | `Noto Serif Bengali`, 400 |
| Dates and controls | `Inter`, 400, small and letter-spaced | `Hind Siliguri` |

- Body text: `17px–18px`, line-height `1.7` (English) and ~`1.85` (Bengali, so vowel marks have room).
- Do **not** letter-space or fake-italicise Bengali.
- Mark Bengali passages with `lang="bn"`.
- Self-host the fonts.

### Space & Texture

- 8px spacing grid, 24px side margins on phones, 96–128px between moments. Empty paper is part of the design.
- Mat each photo like a print: thin off-white border (`#FBF9F4`), slightly deeper at the bottom, very soft shadow, square corners.
- Film grain: one small tiled PNG/WebP at 3–5% opacity, `pointer-events: none`. Keep it static on album pages (animated grain drains battery).
- Convert photos to black and white with one consistent grade: lifted blacks, soft highlights, gentle contrast.

---

## Screen-by-Screen Flow

Single vertical scroll (most natural for a thumb). Aim for 12–18 curated photos and a 2–3 minute visit.

| Screen | What she sees | What she can do |
| --- | --- | --- |
| 0. Gate (optional) | Plain paper, one line, one field | Enter a shared word or date |
| 1. Intro Film (replaces Cover) | Graphite & ink-wash short film (~41s after tap) | Tap to begin, Skip after 3s |
| 2. Note | Four to six short lines | Read, scroll |
| 3. First chapter | One large photo, date, short caption | Tap to view full screen |
| 4. Middle chapters | Alternating layouts: single print, pair, detail with margin note | Scroll, tap |
| 5. The flowers | One quiet page about the flowers she gave | Pause |
| 6. Last photo | A calm image with plenty of space around it | Tap to view |
| 7. Closing | A short thank-you, your initial, a pressed bloom, replay link | Close the book / Replay intro |

### Starting Copy (rewrite in your own voice)
- **Cover:** "Some flowers, kept."
- **Note:** "This is not a request for anything. You gave me many good things, and I wanted to say thank you properly. Look if you like, close it whenever you like."
- **Flowers page:** "প্রতিটি ফুলের জন্য, ধন্যবাদ।" *(Thank you for the flowers you gave.)*
- **Closing:** "I am grateful it happened. I wish you well, truly."
- Optional acknowledgment: one plain sentence only, e.g. *"I know I made mistakes, and I am sorry."* Keep it free of explanation.

### Thumb Ergonomics & Desktop
- Touch targets >= 48px; primary actions in the lower third.
- Lightbox: swipe sideways between photos, swipe down to close, pinch to zoom, visible close button.
- Phone's back button closes the lightbox rather than leaving the album.
- Respect safe areas; size full-screen scenes with `100svh`.
- Desktop: centred column ~560px wide, or two facing pages above 1024px with a soft centre crease, arrow-key and Escape support.

---

## Motion (Album Pages)

Easing: `cubic-bezier(0.22, 1, 0.36, 1)` — slow, small, no bounce.

| Moment | Animation | Timing |
| --- | --- | --- |
| Cover stem | The line draws itself once | 1.8 s |
| Opening | Cover hinges from the left edge with fading shadow | 900 ms |
| Note | Lines fade in one after another | 600 ms each, 150 ms apart |
| Photo reveal | Fade and rise 16px, once only (`whileInView`, `once: true`) | 800 ms |
| Photo settle | Scale from `1.04` to `1` inside its mat | 1.4 s |
| Lightbox | Photo grows from its place into ink background | 400 ms |
| Petals | 3–5 petals on cover and closing only, then rest | 8–12 s |

- Animate only `transform` and `opacity`. Avoid animated blur, shadow, or filter.
- Native scrolling only — no scroll hijacking.
- Honour `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` and disable petals/line-drawing with `useReducedMotion`.

---

## Flowers in a Monochrome World

Rule: **at most one floral gesture per screen**, and many screens with none.

- **One stem, growing:** 1px fine-line SVG stem appears on the cover as a bud, opens slightly in the middle, lies pressed on the last page.
- **A single colour:** Everything is monochrome except one faded-rose (`#A8877F`) bloom on the Flowers page.
- **Her flowers:** If a photo of a flower she actually gave exists, it can be the one image that keeps a trace of colour.
- **Pressed shadow:** Barely visible petal impression behind one caption.
- **Chapter marks:** Tiny leaf or seed replacing ornamental dividers.
- **Bookmark progress:** Thin stem in the margin lengthening as she reads.

---

## Sound, Privacy & Architecture

- **Music:** Start silent with a small labelled toggle. Load audio only after she taps, fade in over 2s, pause when tab is hidden.
- **Privacy:**
  - Server-side passcode gate on Cloudflare Worker (secure `HttpOnly` cookie, rate-limit attempts, protect image requests as well as page).
  - `X-Robots-Tag: noindex, nofollow` + matching meta tag.
  - Strip location and camera metadata from every photo.
  - Neutral page title and link preview (no names or faces).
  - Zero analytics or visit notifications.
- **Stack:** React, Vite, Tailwind CSS, Motion (`motion/react`), deployed on Cloudflare Workers with static assets (via `cf` CLI).
- **Target structure:**
  ```text
  src/
    content/album.ts        # captions, dates, image paths, language
    components/             # IntroFilm, Gate, Note, Moment, Lightbox, Closing
    components/flora/       # SVG stems and petals
    styles/tokens.css       # colours, type, spacing
  worker/index.ts           # gate, headers, protected files
  private-media/            # photos, kept out of any public repository
  ```
- Export photos as AVIF/WebP (~800px and 1600px wide), explicit `width`/`height`, lazy-load below cover, target < 250 KB per phone-sized image.

---

## The Intro Film (Graphite & Ink Wash)

Replaces the cover screen (Screen 1). Ends seamlessly on the opening note.

### Consistency Workflow
1. Make **one style anchor** image and approve it first. (`assets/intro/00-style-anchor.png`)
2. Make **one character sheet** for an invented girl and boy (back, side, three-quarter views; fixed clothes and hair). Do **not** feed real photos into the generator. (`assets/intro/01-character-sheet.png`)
3. Make **one tall park plate** with no people, and reuse it.
4. Add figures by editing/inpainting with the anchor and sheet as references. Export as separate transparent layers.
5. Run every asset through the same tone curve and paper texture.

### Exact Style Block (paste unchanged into every prompt)
```text
Hand-drawn graphite and diluted ink wash on warm off-white cotton paper.
Monochrome only, except for very sparse muted faded-rose (#A8877F) watercolour blossoms on the park tree branches and rare fallen petals.
Soft low sunset light from the left, long gentle shadows.
Visible pencil grain, restrained linework, large areas of untouched paper.
Eye-level 50mm view, calm composition, vertical 9:16.
Faces turned away, in shadow or left unfinished.
```

> **Selective-colour accent:** 95%+ of the artwork remains strictly monochrome graphite and diluted ink wash; only delicate, muted faded-rose (`#A8877F`) blossoms on the tree (plus the 1–2 falling petals) carry a whisper of colour, tying directly into the Flowers page accent.

**Exclusions:** photorealism, 3D render, glossy skin, glow, lens flare, neon, bokeh hearts, text, watermark, extra limbs.

### Scene-by-Scene (~41s after tap, 1440×2560+, central 75% safe zone)

| Scene | Framing | Camera | Time | Transition out |
| --- | --- | --- | --- | --- |
| 0. Stillness | Blank paper, then "Tap to begin" | None | 1s, then waits | Paper fades to reveal the park |
| 1. Park | Wide: trees, lake, low sun, far birds | Slow downward pan on tall plate | 6s | No cut, pan continues |
| 2. Bench | She sits alone facing the lake, looking gently left and right | Pan settles, push in `1.00 → 1.08` | 7s | 1.2s dissolve into her first-person POV |
| 3. Approach | **First-person POV from her eyes on the bench** looking down the curving gravel path beside the water (NO third-person view) | 3 drawn positions (far, middle, near), slow dissolves + gentle breeze swaying hair/branches | 8s | Match dissolve to the album in his hands |
| 4. The gift | Close on two pairs of hands and closed album (`04-the-gift.png`) | Push in `1.00 → 1.05`; line appears | 7s | 1s dissolve |
| 5. Leaving | **First-person POV from her eyes on the bench**: his back walking away along the same path without looking back | Still camera; smaller in 2–3 dissolves | 7s | Slow tilt down to her lap |
| 6. Opening | Top view (`06a-opening-closed.png` → open): album on lap, hands at cover | Beat 1.5s, cover opens, **soft watercolour colour blooms outward across the monochrome scene**, push into page | 5s | Becomes the album page |

### Updated Creative Direction (Locked 31 Dec 2026)
- **Keep approved assets unchanged:** Full locked storyboard in `assets/intro/` (`00-style-anchor.png`, `01-character-sheet.png`, `02-bench.png`, `03-approach-far.png`, `04-approach-near.png`, `05-handing-over.png`, `06-holding-album.png`, `07-he-leaves.png`, `08-opening-closed.png`).
- **No speech cloud or "Thank you" during the intro film:** The entire intro film is pure, silent visual storytelling with music and gentle motion only.
- **Colour-bloom reveal (`08-opening-closed.png`):** When she opens the album cover, a 3D hinged linen cover swings open and soft muted watercolour colour blooms gently outward across the monochrome scene before seamlessly expanding into the main album page.
- **Closing Keepsake Token:** The written note lives inside a delicate keepsake token tucked at the very end of the album (tap to open/read), along with a quiet "Replay" link.

### Live Motion Layer
- **Film grain:** One small tile, 4% opacity, nudged ~8×/sec during film.
- **Birds:** 3–5 small two-stroke shapes on one canvas (scenes 1 & 2), uneven wing timing.
- **Water:** Two masked strips of highlights drifting a few pixels in opposite directions (no SVG turbulence).
- **Petals:** At most 2 faded-rose petals falling slowly with slight rotation (scenes 2 & 5).
- **Hair/hem:** Separate layer rotating < 1° (scene 2 only).
- **Speech cloud:** Thin irregular pencil outline on paper white, two tiny trailing circles toward him. Real HTML text in `Cormorant Garamond` italic (~20px). Fades in from 8px below over 900ms (`cubic-bezier(0.22, 1, 0.36, 1)`), holds 4s, fades out 700ms. No bounce, no typewriter.
  - English: `"Thank you for every flower."`
  - Bengali: `"প্রতিটি ফুলের জন্য, ধন্যবাদ।"`

### Seamless Handover into Album
Album page is already mounted underneath (no route change):
1. Cover opens over 1.4s showing a blank page straight on.
2. Real HTML sheet placed over the drawn page, same paper colour (`#F4F1EA`).
3. Over 1.6s, scale & translate sheet via `transform` until it fills the screen; fade artwork/grain behind it.
4. Fade in opening note 300ms before movement ends.
5. Unmount film, unlock scrolling, keep music playing.

`object-fit: cover` coordinate conversion:
```ts
const s = Math.max(vw / artW, vh / artH);
const x = (vw - artW * s) / 2 + page.x * s;
const y = (vh - artH * s) / 2 + page.y * s;
const width = page.w * s;
const height = page.h * s;
```

### Engineering Rules for Intro Film
- Single timeline file listing scene start, duration, layers, camera values. Pause when tab is hidden.
- Start audio inside the tap handler; fade in over 2s.
- Decode first two scenes with `img.decode()` before enabling "Tap to begin"; load the rest behind them.
- Animate only `transform` and `opacity`; pre-blur soft-focus assets.
- Cap canvas `devicePixelRatio` at 2; keep only current & next scene mounted; target < 2.5 MB artwork.
- Quiet "Skip" after 3s, sound toggle, replay link on closing page.
- Respect `prefers-reduced-motion` (still images + gentle fades, no particles or camera motion).

### Testing Checkpoint
Test **Scenes 2 and 3** on a phone first and verify the two figures look consistent and restrained before generating the remaining scenes.
