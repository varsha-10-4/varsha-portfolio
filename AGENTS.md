# Varsha Shidling — UI/UX Designer Portfolio

This is a **static, single-page portfolio website** (HTML/CSS/JS) for Varsha Shidling, a UI/UX designer based in Bengaluru. There is **no build step, no framework, and no package manager** — just plain HTML, CSS, and JavaScript served statically.

## Project structure

```
index.html                      # Homepage: Home / Projects / About / Contact sections
css/style.css                   # All styles (custom properties, components, responsive)
js/main.js                      # Nav highlighting via IntersectionObserver, clipboard helper
assets/images/                  # Project screenshots, profile photo, mockups
assets/docs/Varsha-Shidling-Resume.pdf  # Downloadable résumé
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
