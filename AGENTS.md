# Varsha Shidling — UI/UX Designer Portfolio

This is a **static, single-page portfolio website** (HTML/CSS/JS) for Varsha Shidling, a UI/UX designer based in Bengaluru. There is **no build step, no framework, and no package manager** — just plain HTML, CSS, and JavaScript served statically.

## Project structure

```
index.html                      # Homepage: Home / Projects / About / Contact sections
css/style.css                   # All styles (custom properties, components, responsive)
js/main.js                      # Nav highlighting via IntersectionObserver, clipboard helper
js/analytics.js                 # Behaviour analytics — Clarity event tracking
assets/images/                  # Project screenshots, profile photo, mockups
  profile.jpg                   # Profile photo
  travel-case/                  # TravelEase case study images (PNG + WebP)
    Splash.png / Splash.webp
    Home.png / Home.webp
    Stay details.png / Stay details.webp
    List View.png / List View.webp
    Map view.png / Map view.webp
    Checkout.png / Checkout.webp
    Trip Booked Sucess.png / Trip Booked Sucess.webp
    My favourites.png / My favourites.webp
    My favourites-1.png / My favourites-1.webp
    UI Kit .png / UI Kit .webp
    Walk through.png / Walk through.webp
    Walk through-1.png / Walk through-1.webp
    Sign In-1.png / Sign In-1.webp
    otp-2.png / otp-2.webp
assets/docs/Varsha-Shidling-Resume.pdf  # Downloadable résumé
assets/videos/travel-case-demo/                          # Demo video (optimized MP4 + poster)
  poster.jpg              # Poster frame (JPG)
  demo-720p.mp4           # Mobile / tablet rendition (MP4)
  demo-1080p.mp4          # Desktop rendition (MP4)
case-studies/travelease/index.html      # Dedicated case study page for TravelEase
.gitignore
AGENTS.md
```

## Key details

- **Fonts**: Google Fonts — Anton (display), Plus Jakarta Sans (body), JetBrains Mono (mono/UI).
- **Navigation**: Fixed left sidebar on desktop; stacks on top on mobile. Sections scroll with `IntersectionObserver` to highlight the active nav item and update the URL hash.
- **Case study**: `case-studies/travelease/index.html` links back to `../../index.html#projects` and shares `css/style.css`, `js/main.js` and `js/analytics.js` via relative paths.
- **Images**: Stored in `assets/images/` (PNG originals + WebP optimizations). TravelEase case-study images are in `assets/images/travel-case/` and referenced with `../../assets/images/travel-case/...` from the case-study page. All images use `loading="lazy"`, explicit `width`/`height` attributes, and `<picture>` elements with WebP sources + PNG fallbacks.
- **Resume**: `assets/docs/Varsha-Shidling-Resume.pdf` — linked from Home and Contact sections.
- **Contact**: `shidlingvarsha@gmail.com` and LinkedIn `https://www.linkedin.com/in/varsha-shidling-169340180`. Open to internships & full-time roles in Bengaluru or remote.
- **Design tokens**: Defined in `:root` in `css/style.css` (cream/sand palette, dark sidebar `#0B0B0B`, accent `#FF3500`, TravelEase teal `#4F8A81`). Fonts, spacing, and sidebar width (`260px`) are all variable-driven.

## Video optimization (TravelEase demo)

The TravelEase case study embeds a prototype walkthrough video at
`case-studies/travelease/index.html`. Optimization was applied to keep page
load fast while preserving quality across devices.

**Original source**: `stay-booking-app-demo.mov` (31 MB, QuickTime) — compressed into the renditions below; source removed from repo to keep size down.

**Production renditions** (MP4 only, universal browser support):

| Rendition | Format | Size | Codec | Target |
|-----------|--------|------|-------|--------|
| 720p | MP4 | ~1.1 MB | H.264 + AAC | Mobile / tablet (max-width: 768px) |
| 1080p | MP4 | ~2.2 MB | H.264 + AAC | Desktop |
| Poster | JPG | ~56 KB | — | Fallback frame before play |

**Folder structure** (flat, no subfolders):

```
assets/videos/travel-case-demo/
  poster.jpg              # Poster frame
  demo-720p.mp4           # Mobile / tablet rendition
  demo-1080p.mp4          # Desktop rendition
```

**Optimizations applied**:
- **Resolution switching** via `media` attribute on `<source>`: 720p for
  `(max-width: 768px)`, 1080p for desktop.
- **MP4 (H.264)** only — universal browser support (Safari, Chrome, Firefox,
  Edge). WebM variants were dropped to keep the file count minimal.
- **Poster frame** extracted at 1 second (`-ss 00:00:01 -vframes 1`) so
  something displays before playback.
- **`preload="metadata"`** and `playsinline` to avoid preloading the full file.
- **`movflags +faststart`** on MP4 so playback can start before download
  completes.
- **CRF-based encoding** (MP4: crf 23–25) balances quality and file size.
- **Letterbox/pillarbox scaling** preserves aspect ratio without stretching.

**Total**: reduced from 31 MB → ~3.3 MB across all production files (~89% smaller).

To regenerate from the source `.mov` (kept locally, not in repo):

```bash
# Poster
ffmpeg -ss 00:00:01 -i stay-booking-app-demo.mov \
  -vframes 1 -q:v 2 assets/videos/travel-case-demo/poster.jpg

# 1080p MP4
ffmpeg -i stay-booking-app-demo.mov \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
  -c:v libx264 -crf 23 -preset slow -movflags +faststart -c:a aac -b:a 128k \
  assets/videos/travel-case-demo/demo-1080p.mp4

# 720p MP4
ffmpeg -i stay-booking-app-demo.mov \
  -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2" \
  -c:v libx264 -crf 25 -preset slow -movflags +faststart -c:a aac -b:a 96k \
  assets/videos/travel-case-demo/demo-720p.mp4
```

## Image optimization (TravelEase case study)

The TravelEase case study uses large PNG screenshots (originally ~9 MB total). All were converted to WebP to drastically reduce page weight while keeping PNGs as fallbacks.

**PNG → WebP conversion results**:

| File | PNG Size | WebP Size | Saved |
|------|----------|-----------|-------|
| Home.png | 2.6 MB | 266 KB | 90% |
| Stay details.png | 2.0 MB | 244 KB | 88% |
| My favourites.png | 2.0 MB | 200 KB | 90% |
| List View.png | 1.0 MB | 119 KB | 89% |
| Checkout.png | 440 KB | 101 KB | 77% |
| Splash.png | 335 KB | 11 KB | 97% |
| Map view.png | 369 KB | 53 KB | 86% |
| UI Kit .png | 243 KB | 116 KB | 53% |
| Sign In-1.png | 246 KB | 25 KB | 90% |
| Trip Booked Sucess.png | 327 KB | 71 KB | 78% |
| Walk through.png | 37 KB | 12 KB | 68% |
| My favourites-1.png | 101 KB | 40 KB | 60% |
| Walk through-1.png | 31 KB | 11 KB | 65% |
| otp-2.png | 20 KB | 8 KB | 60% |

**Total**: reduced from ~9 MB → ~1.3 MB across all case-study images (~86% smaller).

**Optimizations applied**:
- **WebP format** at quality 85 (Pillow `method=6`) — ~85–90% smaller than PNG
- **`<picture>` element** with WebP `<source>` + PNG `<img>` fallback for Safari compatibility
- **`loading="lazy"`** on all images — offscreen images only download when scrolled into view
- **Explicit `width`/`height` attributes** — browser reserves layout space, preventing CLS (cumulative layout shift)
- **Folder restructured**: case-study images moved to `assets/images/travel-case/` for clarity

To regenerate WebP files from PNG:

```python
from PIL import Image
import os, glob

for f in glob.glob('assets/images/travel-case/*.png'):
    base = os.path.splitext(f)[0]
    with Image.open(f) as im:
        im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
        im.save(base + '.webp', 'WEBP', quality=85, method=6)
```

## Analytics (Microsoft Clarity)

Behaviour analytics only — session replays, scroll/click heatmaps, and smart
events. There is no page-view/traffic-counting tool (no GA4), by design.

- **Project ID**: `zqz577x9xk` — dashboard at `https://clarity.microsoft.com`.
- **Install**: the Clarity tag sits inline in the `<head>` of both
  `index.html` and `case-studies/travelease/index.html`. It is the official
  snippet wrapped in a guard that **skips `file://` and `localhost`** so local
  previews never pollute the project. To test locally, append `?clarity=1`:
  `http://localhost:8000/?clarity=1`.
- **Event code**: `js/analytics.js` (deferred, loaded after `js/main.js` on
  both pages). Every signal goes through one `track(eventName, tags)` helper —
  that function plus the `<head>` tag is the entire provider surface, so
  swapping to another tool later means editing those two places only. All
  calls no-op when `window.clarity` is absent (ad blocker, localhost).
- **Section reach**: `js/main.js` re-broadcasts its IntersectionObserver result
  as a `section:active` `CustomEvent` on `document`; `js/analytics.js` listens
  and fires `section_view` once per section per page load. Don't add a second
  observer for this.

| Event | Fired when | Tags |
|---|---|---|
| `section_view` | A homepage section scrolls into view (once each) | `section_reached` |
| `case_study_open` | Click on the TravelEase card | `case_study` |
| `resume_view` | Click on the résumé PDF link | — |
| `email_click` | Click on any `mailto:` link | — |
| `linkedin_click` | Click on any LinkedIn link | — |
| `video_start` | First `play` on the case-study demo video | `video` |
| `video_25` / `50` / `75` / `100` | Playback passes each quartile (once each) | — |

Clarity's built-in video engagement only covers YouTube embeds, which is why
the native `<video>` needs its own listeners. A stable `video` tag comes from
`data-analytics-label` on the `<video>` element.

### Every new screen or interaction must be tracked

**Tracking is part of the definition of done, not a follow-up.** When you add or
change a screen, section, link, or control, update analytics in the same commit.

**1. New HTML page** — copy the inline Clarity tag from `index.html` into the new
page's `<head>` **verbatim**, including the `file://`/localhost guard. It must
also load `js/analytics.js` with its own relative prefix (`js/analytics.js` at
the root, `../../js/analytics.js` one level down, and so on). This failure is
silent — a page with no tag never appears in Clarity at all — so grep for
`clarity.ms/tag/` and confirm every `.html` file has exactly one match.

**2. New homepage section** — nothing to wire if it follows the existing
`<section id="..." class="page-section">` convention: `section_view` fires
automatically. A new section outside that selector needs adding to the
`IntersectionObserver` in `js/main.js`, or it will be invisible in reports.

**3. New link or control** — move it to the table above in the same commit:

| What you added | How to track it |
|---|---|
| New external site (Behance, Dribbble, X…) | Explicit `track('<name>_click')` in the click handler — the pattern list in `analytics.js` only knows LinkedIn today |
| New downloadable file | Extend the file-extension check in `trackLinkClick()`, or add a dedicated event |
| New contact method (WhatsApp, Calendly…) | Its own event, e.g. `track('whatsapp_click')` |
| New `<video>` | Automatic, provided you set `data-analytics-label="<stable-name>"` |
| New `<a href>` on an existing page | Automatic if it matches an existing pattern (mailto, linkedin, .pdf, `case-studies/`) |
| New **non-anchor** control (button, accordion, filter) | Needs its own listener — the delegated handler only matches `a[href]` |
| New page/screen itself | Tag in `<head>` (step 1); its visits show up as its own URL |

**4. Naming rules** — event names are stable public identifiers. Renaming an
event starts a new filter row in Clarity and splits its history, so add a new
event rather than repurposing an old one. Keep keys descriptive and plural-safe:
`section_reached`, `case_study`, `video`. Stay under Clarity's 128-tag-per-page
limit — pass extra context through `track()`'s `tags` argument, never by calling
`window.clarity()` directly.

**5. Verify** — `python3 -m http.server 8000`, open
`http://localhost:8000/?clarity=1`, and confirm the event appears in Clarity's
recordings filter for that session. There is no automated test for this; the
`?clarity=1` override is the only way to exercise the tag locally.

**Timing expectations** — recordings appear immediately, but custom tags take
30 min–2 hours to show up as filters and API events a few hours. Don't assume
a broken install if events aren't filterable right away.

**Known constraints** (accepted, not bugs):

- Recordings are retained **30 days**; favourites and a random sample up to
  **9 months**. So this is "recent behaviour", not long-term history.
- No GA-style traffic-source/channel reporting. If lifetime traffic counts are
  ever needed, add a cookie-free tool (GoatCounter/Umami) alongside — but ask
  first, since it means a third script on every page.
- Consent Mode is **denied by default for EEA/UK/CH**, so Clarity sets no
  cookies for those visitors and their sessions degrade to one-page-per-session
  counts. There is no consent banner on the site; keep it that way unless asked.
- Masking is **Balanced** (input fields, numbers and email addresses are
  masked before upload), so `shidlingvarsha@gmail.com` never reaches Clarity.

## How to run / preview

No install needed. Open `index.html` directly in a browser, or serve with any static server:

```bash
# Python 3
python3 -m http.server 8000

# Node (if available)
npx serve .
```

Then visit `http://localhost:8000`.

## Things an agent should know before editing

1. **No build tooling.** Do not add npm, Vite, React, etc. unless explicitly asked. Keep edits to plain HTML/CSS/JS.
2. **Relative paths matter.** From `case-studies/travelease/index.html`, assets and shared files use `../../` prefixes (CSS, JS, images, back to index).
3. **Responsive breakpoints** are at `1120px`, `1024px`, `860px`, and `520px` in `css/style.css`. The `1024px` breakpoint handles tablet transitions (hero split grid stacks, featured card stacks to single column, project visual min-height reduces).
4. **Placeholders exist** in the case study for checkout, favourites, and style-guide screens (`cs-image-placeholder` divs) and a Figma prototype embed (`prototype-embed-wrap`). These are intentional TODOs.
5. **Contact email appears in multiple places** (sidebar, Home quick-links, Contact section, case-study footer). Keep it consistent: `shidlingvarsha@gmail.com`.
6. **Images use `loading="lazy"`** where appropriate. New images should go in `assets/images/` and be referenced relatively.
7. **Responsive image strategy**: All large TravelEase case-study images now use `<picture>` with `srcset` (`-600`, `-1200`, original widths) and `sizes` attributes. Resized WebP/PNG variants (`*-600.webp`, `*-600.png`, `*-1200.webp`, `*-1200.png`) live alongside originals in `assets/images/travel-case/`. Above-fold images (Splash) use `loading="eager"` + `fetchpriority="high"`; all below-fold images use `loading="lazy"`.
8. **Clickable cards**: The TravelEase featured card on the homepage wraps the entire `.featured-project-card` in an `<a class="card-link-wrap">` anchor. The inner "Read case study" link was replaced with a `<span>` to avoid invalid nested anchors. Keyboard focus is indicated via `.card-link-wrap:focus-visible .featured-project-card` (accent outline).
9. **UI Kit image**: `.ui-kit-section img` uses `max-width: 100%` (not `max-width: none`) to prevent overflow on narrow screens, with `max-height: 600px` cap preserved for desktop.
10. **The `.gitignore`** covers OS files, editor/IDE artifacts, env files, logs, `node_modules/`, and common build dirs.
11. **Analytics is part of the definition of done.** Any new page, section, link or control must be tracked in the same commit — follow the "Every new screen or interaction must be tracked" checklist in the Analytics section above. All tracking goes in `js/analytics.js` behind one `track()` helper, plus the Clarity tag in each page's `<head>`; route new events through `track()` rather than calling `clarity()` directly, and keep the `file://`/localhost guard intact. New pages without the tag are silently invisible in Clarity, so verify every `.html` file contains exactly one `clarity.ms/tag/` reference. Ask before adding any other third-party script.

## When in doubt

Ask before adding dependencies, changing the contact email, or restructuring folders. The site is intentionally minimal and dependency-free.
