# Varsha Shidling — UI/UX Designer Portfolio

This is a **static, single-page portfolio website** (HTML/CSS/JS) for Varsha Shidling, a UI/UX designer based in Bengaluru. There is **no build step, no framework, and no package manager** — just plain HTML, CSS, and JavaScript served statically.

## Project structure

```
index.html                      # Homepage: Home / Projects / About / Contact sections
css/style.css                   # All styles (custom properties, components, responsive)
js/main.js                      # Nav highlighting via IntersectionObserver, clipboard helper
assets/images/                  # Project screenshots, profile photo, mockups
assets/docs/Varsha-Shidling-Resume.pdf  # Downloadable résumé
assets/videos/travel-case-demo/                          # Demo video (optimized MP4/WebM + poster)
  source/                               # Original .mov source (not for production)
  poster/                               # Poster frame (JPG)
  720p/                                 # Mobile/tablet renditions (mp4 + webm)
  1080p/                                # Desktop renditions (mp4 + webm)
case-studies/travelease/index.html      # Dedicated case study page for TravelEase
.gitignore
AGENTS.md
```

## Key details

- **Fonts**: Google Fonts — Anton (display), Plus Jakarta Sans (body), JetBrains Mono (mono/UI).
- **Navigation**: Fixed left sidebar on desktop; stacks on top on mobile. Sections scroll with `IntersectionObserver` to highlight the active nav item and update the URL hash.
- **Case study**: `case-studies/travelease/index.html` links back to `../../index.html#projects` and shares `css/style.css` and `js/main.js` via relative paths.
- **Images**: Stored in `assets/images/` (PNG screenshots: Home, List View, Stay details, Map view, Splash, Walk through, Sign In, otp, profile.jpg, etc.). Case-study images are referenced with `../../assets/images/...` from the case-study page.
- **Resume**: `assets/docs/Varsha-Shidling-Resume.pdf` — linked from Home and Contact sections.
- **Contact**: `shidlingvarsha@gmail.com` and LinkedIn `https://www.linkedin.com/in/varsha-shidling-169340180`. Open to internships & full-time roles in Bengaluru or remote.
- **Design tokens**: Defined in `:root` in `css/style.css` (cream/sand palette, dark sidebar `#0B0B0B`, accent `#FF3500`, TravelEase teal `#4F8A81`). Fonts, spacing, and sidebar width (`260px`) are all variable-driven.

## Video optimization (TravelEase demo)

The TravelEase case study embeds a prototype walkthrough video at
`case-studies/travelease/index.html`. Optimization was applied to keep page
load fast while preserving quality across devices.

**Source**: `assets/videos/travel-case-demo/source/stay-booking-app-demo.mov` (31 MB, QuickTime)

**Renditions generated with ffmpeg 9.1**:

| Rendition | Format | Size | Codec | Target |
|-----------|--------|------|-------|--------|
| 720p | MP4 | ~1.1 MB | H.264 + AAC | Mobile / tablet (max-width: 768px) |
| 720p | WebM | ~1.2 MB | VP9 + Opus | Mobile / tablet (max-width: 768px) |
| 1080p | MP4 | ~2.1 MB | H.264 + AAC | Desktop |
| 1080p | WebM | ~2.2 MB | VP9 + Opus | Desktop |
| Poster | JPG | ~56 KB | — | Fallback frame before play |

**Optimizations applied**:
- **Resolution switching** via `media` attribute on `<source>`: 720p for
  `(max-width: 768px)`, 1080p for desktop.
- **Dual format**: MP4 (H.264) for Safari/broad compatibility, WebM (VP9)
  for smaller file size on Chrome/Firefox/Edge.
- **Poster frame** extracted at 1 second (`-ss 00:00:01 -vframes 1`) so
  something displays before playback.
- **`preload="metadata"`** and `playsinline` to avoid preloading the full file.
- **`movflags +faststart`** on MP4 so playback can start before download
  completes.
- **CRF-based encoding** (MP4: crf 23–25; WebM: crf 32–35) balances quality
  and file size.
- **Letterbox/pillarbox scaling** preserves aspect ratio without stretching.

**Total**: reduced from 31 MB → ~6.7 MB across all renditions (~78% smaller).

To regenerate from the source `.mov`:

```bash
# Poster
ffmpeg -ss 00:00:01 -i assets/videos/travel-case-demo/source/stay-booking-app-demo.mov \
  -vframes 1 -q:v 2 assets/videos/travel-case-demo/poster/stay-booking-app-demo-poster.jpg

# 1080p MP4
ffmpeg -i assets/videos/travel-case-demo/source/stay-booking-app-demo.mov \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
  -c:v libx264 -crf 23 -preset slow -movflags +faststart -c:a aac -b:a 128k \
  assets/videos/travel-case-demo/1080p/stay-booking-app-demo-1080p.mp4

# 720p MP4
ffmpeg -i assets/videos/travel-case-demo/source/stay-booking-app-demo.mov \
  -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2" \
  -c:v libx264 -crf 25 -preset slow -movflags +faststart -c:a aac -b:a 96k \
  assets/videos/travel-case-demo/720p/stay-booking-app-demo-720p.mp4

# 1080p WebM
ffmpeg -i assets/videos/travel-case-demo/source/stay-booking-app-demo.mov \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
  -c:v libvpx-vp9 -crf 32 -b:v 0 -c:a libopus -b:a 128k \
  assets/videos/travel-case-demo/1080p/stay-booking-app-demo-1080p.webm

# 720p WebM
ffmpeg -i assets/videos/travel-case-demo/source/stay-booking-app-demo.mov \
  -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2" \
  -c:v libvpx-vp9 -crf 35 -b:v 0 -c:a libopus -b:a 96k \
  assets/videos/travel-case-demo/720p/stay-booking-app-demo-720p.webm
```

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
3. **Responsive breakpoints** are at `1120px`, `860px`, and `520px` in `css/style.css`.
4. **Placeholders exist** in the case study for checkout, favourites, and style-guide screens (`cs-image-placeholder` divs) and a Figma prototype embed (`prototype-embed-wrap`). These are intentional TODOs.
5. **Contact email appears in multiple places** (sidebar, Home quick-links, Contact section, case-study footer). Keep it consistent: `shidlingvarsha@gmail.com`.
6. **Images use `loading="lazy"`** where appropriate. New images should go in `assets/images/` and be referenced relatively.
7. **The `.gitignore`** covers OS files, editor/IDE artifacts, env files, logs, `node_modules/`, and common build dirs.

## When in doubt

Ask before adding dependencies, changing the contact email, or restructuring folders. The site is intentionally minimal and dependency-free.
