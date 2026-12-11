# React Conversion Plan — Varsha Shidling Portfolio

**Branch:** `react-conversion`  
**Base:** Static HTML/CSS/JS portfolio on `main`  
**Goal:** Convert to a React + Vite project while preserving the existing design, optimizations, and content.

---

## 1. Target Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Build tool | **Vite** | Fast dev server, minimal config, production-ready static build |
| Framework | **React 18+** | Component-based UI, shared sidebar (single source of truth) |
| Routing | **React Router DOM v6** | Multi-page feel (`/`, `/case-study/travelease`) without SSR complexity |
| Styling | **Existing `css/style.css`** (imported globally) | All design tokens, breakpoints, and component classes already defined |
| Icons | **Lucide React** | Lightweight, tree-shakable icons for external links, nav, social |
| Images | HTML `` with WebP + PNG fallback | Already optimized (~86% smaller); no heavy image lib needed |
| Video | HTML5 `<video>` | Already optimized MP4 renditions (720p/1080p) + poster |
| Forms | No build-time form backend | Email `mailto:` links, keep as-is |

---

## 2. Component Structure

```
src/
├── main.jsx                  # React entry point
├── App.jsx                   # Router setup + route definitions
├── index.css                 # Global styles (existing css/style.css content)
├── assets/
│   ├── images/               # PNG + WebP (copied from assets/images/)
│   │   ├── profile.jpg
│   │   └── travel-case/      # TravelEase case-study images (PNG + WebP)
│   ├── videos/               # MP4 renditions + poster (copied from assets/videos/travel-case-demo/)
│   │   ├── poster.jpg
│   │   ├── demo-720p.mp4
│   │   └── demo-1080p.mp4
│   └── docs/
│       └── Varsha-Shidling-Resume.pdf
├── components/
│   ├── layout/
│   │   ├── Layout.jsx        # Sidebar + main-content wrapper
│   │   ├── Sidebar.jsx       # Fixed sidebar: brand, nav, profile, social, contact
│   │   ├── NavItem.jsx       # Single nav link with active-state logic
│   │   └── SocialPill.jsx    # LinkedIn / Email pill buttons
│   ├── sections/
│   │   ├── HeroSection.jsx           # Home: name, bio, philosophy, CTA
│   │   ├── ProjectsSection.jsx       # Featured project card + case-study link
│   │   ├── AboutSection.jsx          # Education + skills grid
│   │   ├── ContactSection.jsx        # Contact box + contact tiles
│   │   ├── PhilosophyBlock.jsx       # "Clarity over clutter" block
│   │   └── ConnectBlock.jsx          # Connect & location block
│   ├── ui/
│   │   ├── Button.jsx            # btn-dark / btn-sand variants
│   │   ├── CaseLink.jsx          # Bold case-study link
│   │   ├── SkillTag.jsx          # Skill pill
│   │   ├── TagPill.jsx           # Project tag pill
│   │   └── ProjectCard.jsx       # Featured project card wrapper
│   └── case-study/
│       ├── CaseStudyPage.jsx     # Full case-study page layout
│       ├── CaseStudyHero.jsx     # Title + intro paragraph
│       ├── MetaGrid.jsx          # Role / type / team / platform / deliverable
│       ├── TLDGrid.jsx           # Problem / Intent / Solution / Contribution cards
│       ├── CSDetailGrid.jsx      # Section: content + image gallery side-by-side
│       ├── CSScreenGallery.jsx   # Horizontal scrollable screen gallery (section 01)
│       ├── CSImage.jsx           # Reusable image: WebP source + PNG fallback + aspect-ratio
│       ├── PrototypeBlock.jsx    # Video embed wrapper (720p/1080p + poster)
│       └── CaseStudyNavBottom.jsx # Back to projects + contact buttons
└── pages/
    ├── HomePage.jsx            # Composes Hero, Projects, About, Contact sections
    └── CaseStudyPage.jsx       # TravelEase case study page
```

---

## 3. Page Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `HomePage` | Home / Projects / About / Contact (single scrolling page) |
| `/case-study/travelease` | `CaseStudyPage` | Dedicated TravelEase case study |

Navigation between pages uses React Router `<Link>`. The shared `Sidebar` component persists across routes.

---

## 4. Porting Details

### What stays identical
- **Design tokens**: `:root` CSS variables (cream/sand palette, sidebar `#0B0B0B`, accent `#FF3500`, TravelEase teal `#4F8A81`)
- **Responsive breakpoints**: 1120px, 860px, 520px
- **WebP images**: All 14 case-study PNGs converted to WebP (~86% smaller)
- **Video renditions**: `demo-720p.mp4`, `demo-1080p.mp4`, `poster.jpg`
- **`aspect-ratio` + `loading="lazy"` + `fetchpriority="high"`** optimizations on above-fold images
- **Google Fonts**: Anton, Plus Jakarta Sans, JetBrains Mono

### What changes
- **Sidebar**: Single `Sidebar.jsx` component instead of duplicated HTML in two pages
- **Nav highlighting**: `IntersectionObserver` logic moved into a React hook (`useActiveNav`)
- **Clipboard copy**: Moved into a small hook/component (`useCopyToClipboard`)
- **Routing**: React Router replaces separate HTML files
- **Build step**: Vite replaces the no-build static setup

---

## 5. Libraries to Install

```bash
npm create vite@latest . -- --template react
npm install react-router-dom lucide-react
npm install -D vite
```

### Dev dependencies
- `vite` — build tool & dev server
- `@vitejs/plugin-react` — React plugin for Vite

### Production dependencies
- `react` + `react-dom` — UI framework
- `react-router-dom` — client-side routing
- `lucide-react` — icon library

---

## 6. Migration Steps

1. **Initialize Vite project** in `react-conversion` branch
2. **Copy assets**: `assets/images/`, `assets/videos/travel-case-demo/`, `assets/docs/` → `src/assets/`
3. **Copy CSS**: `css/style.css` → `src/index.css`
4. **Build components** bottom-up: `ui/` → `layout/` → `sections/` → `case-study/`
5. **Create pages**: `HomePage.jsx`, `CaseStudyPage.jsx`
6. **Wire up routing** in `App.jsx`
7. **Test**: Dev server (`npm run dev`), production build (`npm run build`)
8. **Update `AGENTS.md`** with React-specific context
9. **Commit** to `react-conversion` branch (do not push without approval)

---

## 7. Files to Create / Modify

### New files
```
vite.config.js
package.json
index.html (vite entry)
src/main.jsx
src/App.jsx
src/index.css
src/components/layout/Layout.jsx
src/components/layout/Sidebar.jsx
src/components/layout/NavItem.jsx
src/components/layout/SocialPill.jsx
src/components/sections/HeroSection.jsx
src/components/sections/ProjectsSection.jsx
src/components/sections/AboutSection.jsx
src/components/sections/ContactSection.jsx
src/components/sections/PhilosophyBlock.jsx
src/components/sections/ConnectBlock.jsx
src/components/ui/Button.jsx
src/components/ui/CaseLink.jsx
src/components/ui/SkillTag.jsx
src/components/ui/TagPill.jsx
src/components/ui/ProjectCard.jsx
src/components/case-study/CaseStudyPage.jsx
src/components/case-study/CaseStudyHero.jsx
src/components/case-study/MetaGrid.jsx
src/components/case-study/TLDGrid.jsx
src/components/case-study/CSDetailGrid.jsx
src/components/case-study/CSScreenGallery.jsx
src/components/case-study/CSImage.jsx
src/components/case-study/PrototypeBlock.jsx
src/components/case-study/CaseStudyNavBottom.jsx
src/pages/HomePage.jsx
src/pages/CaseStudyPage.jsx
```

### Files from `main` to carry over
```
assets/images/ (all PNG + WebP)
assets/videos/travel-case-demo/ (poster.jpg, demo-720p.mp4, demo-1080p.mp4)
assets/docs/Varsha-Shidling-Resume.pdf
.gitignore
AGENTS.md (update with React context)
```

### Files to retire (from `main`)
```
index.html
css/style.css
js/main.js
case-studies/travelease/index.html
```

---

## 8. Notes

- **Do not push** `react-conversion` to remote without explicit approval.
- Keep the `main` branch untouched as the static reference.
- Once React conversion is complete and tested, merge via PR when approved.