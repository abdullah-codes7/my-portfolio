# Agent Speed Spec: Abdullah's Portfolio

Fast-start context for any AI agent working in this repo. Keep this file in sync when the design system, section order, or major components change.

---

## Tech Stack

- **Framework**: React 18.2 + Vite 6 (ESM)
- **Routing**: `react-router-dom` v7 (lazy-loaded pages, `<Suspense>`)
- **Animation**: `gsap` + `gsap/ScrollTrigger` (About page horizontal pin)
- **Smooth scroll**: `lenis`
- **Icons**: `lucide-react`
- **GitHub graph**: `react-github-calendar`
- **SEO**: `react-helmet-async` via `components/SEO.jsx`
- **Contact**: Web3Forms API (`src/lib/contact.js`), simulated delay when no `VITE_WEB3FORMS_KEY`

### Commands
- `npm run dev` / `npm run build` / `npm run preview`
- There is **no lint or typecheck script**. Verify changes with `npm run build` plus a browser pass.

---

## Design System (do not regress)

The redesign is deliberately **monochrome, blueprint/editorial** (reference: chanhdai.com). Avoid colored neon, glows, gradients-as-decoration, and rainbow accents.

- **Default theme is LIGHT** on warm paper (`--bg-primary: #f7f6f2`), driven by `prefers-color-scheme` with a saved override. `index.html` applies `data-theme` before paint (no flash).
- **Accent is ink**: `--accent` = near-black in light, near-white in dark. Used for links, focus, arrows, active states.
- **Green is status only**: `--positive` (+ `--positive-strong`, `--positive-soft`, `--positive-border`) is used *exclusively* for availability/live/success dots and badges. Never use green as a general accent.
- **No glows**: no `box-shadow: 0 0 Npx` on dots/accents. No neon.
- **GitHub calendars are grayscale** (both themes).
- **Blog cards are text-only** (no cover image/art).

### Tokens (`src/index.css`)
`:root` holds light values; `[data-theme="dark"]` overrides. Key vars:
`--bg-primary/secondary/elevated`, `--bg-card`, `--border-subtle/hover/active/edge`,
`--text-primary/secondary/tertiary/muted`, `--accent`, `--positive*`,
`--font-display` (Space Grotesk), `--font-body` (Plus Jakarta Sans), `--font-mono`,
`--arch-max` (860px rail), `--hatch-line`, `--crosshair`, radii, easings.

Rule: use tokens, never hardcode theme colors. `rgba(255,255,255,...)` is only acceptable over dark media scrims.

---

## Layout System (`src/App.css`)

Centered 860px structural rail with full-bleed hairlines and hatch dividers.

- `.arch-band` — full-width section wrapper (bottom hairline).
- `.arch-shell` — centered `max-width: var(--arch-max)` with left/right hairlines.
- `.arch-panel` / `.arch-panel--tight` — inner padding (horizontal ≈ `clamp(1.25rem,3vw,2rem)`).
- `.arch-divider` + `.arch-divider-inner` — crosshatch separator with `+` registration ticks.
- `.arch-head` / `.arch-h2` / `.arch-count` / `.arch-head-link` — shared section header.
- `.arch-btn` / `.arch-btn--primary`, `.arch-tag`, `.arch-eyebrow` (+ `.arch-eyebrow-dot`), `.page-head-panel/title/sub`.
- Reveal helpers: `.anim-fade-up`, `.anim-slide-right`, `.anim-scale-in` (respect reduced motion).

Grids: `ProjectsPage` (`.pp-grid`) and blog (`BlogPage .bp-grid`, `BlogSection .blog-grid-2col`) are 2-column, collapsing to 1 column at ≤680px. `ProjectsPage`'s odd trailing card spans full width (`.pp-card:last-child:nth-child(odd)`).

---

## Directory Structure

```text
src/
├── main.jsx                     # Mount
├── App.jsx                      # Router, Lenis, SplashCursor, PageTransition, Navbar/Footer/BottomNav
├── App.css                      # Architectural rail/grid system
├── index.css                    # Design tokens, warm-paper light / obsidian dark, fonts, grain
├── components/
│   ├── About.jsx/.css           # Home About (bullets, dotted-leader stats, quote)
│   ├── AIAssistantChat.jsx/.css
│   ├── BlogCard.jsx/.css        # Text-only post card (category, meta, title, excerpt)
│   ├── BlogSection.jsx/.css     # Home "Writing" 2-col grid
│   ├── BottomNav.jsx/.css       # Fixed mobile pill nav (≤720px) + theme toggle
│   ├── CommandMenu.jsx/.css     # ⌘K search
│   ├── Contact.jsx/.css         # Home contact form/terminal
│   ├── Experience.jsx/.css
│   ├── Footer.jsx/.css          # Stripe divider, spec grid, links, TechText wordmark, signature
│   ├── GitHubActivity.jsx/.css  # Grayscale contribution calendar
│   ├── Hero.jsx/.css            # Identity strip + spec tiles
│   ├── HeroBlueprint.jsx/.css   # Blueprint "A" banner (hatch/outline/spotlight, dimensions)
│   ├── Loading.jsx/.css
│   ├── Navbar.jsx/.css
│   ├── PageTransition.jsx/.css
│   ├── Projects.jsx/.css        # Home accordion project list
│   ├── SEO.jsx
│   ├── Signature.jsx/.css       # Animated script signature + drafting pen (GSAP)
│   ├── Stack.jsx/.css
│   ├── TechHeading.jsx/.css     # TechText heading wrapper (sizes to label, no overflow)
│   └── reactbits/
│       └── TechText.jsx/.css    # Canvas interactive wordmark (React Bits)
├── context/ThemeContext.jsx     # Light default, localStorage key "portfolio-theme"
├── data/                        # profile.js, projects.js, blog.js, products.js
├── hooks/useScrollAnimation.js  # Scroll/mouse/tilt/count-up/magnetic hooks
├── lib/contact.js
└── pages/
    ├── Home.jsx                 # Section composition
    ├── AboutPage.jsx/.css       # GSAP horizontal journey
    ├── ProjectsPage.jsx/.css    # Filterable 2-col project grid
    ├── ProjectDetail.jsx/.css
    ├── BlogPage.jsx/.css        # Filter + search grid
    ├── BlogPostPage.jsx/.css
    ├── ContactPage.jsx/.css
    ├── OpenSourcePage.jsx/.css
    ├── ResumePage.jsx/.css
    ├── LinksPage.jsx/.css       # Standalone link-in-bio (no Navbar/Footer)
    └── NotFound.jsx/.css
```

---

## Home Section Order (`src/pages/Home.jsx`)

`Hero → About → Projects → Experience → Stack → BlogSection → GitHubActivity → Contact`

Sections are separated by `<ArchDivider />`. To reorder, move the component blocks and keep dividers between them.

---

## Key Component Notes

- **Hero** (`Hero.jsx` + `HeroBlueprint.jsx`): framed blueprint banner with a giant "A" (repeating hatch, outline stroke, and a solid fill revealed by a radial cursor spotlight via `--mx`/`--my`), dimension lines, corner ticks, grid, meta block (identity/coords/availability) and a scale footer. No video. Spotlight follows the pointer via rAF on the figure; scan line is hidden for reduced motion. Below: avatar identity strip (name, rotating tagline, CTAs) and metadata/social tiles. The avatar intentionally breaks the banner frame; `.ah-bp-foot` starts at `9rem` (desktop) / `8rem` (mobile) so it clears the avatar. Dimension labels are hidden ≤720px.
- **Footer** (`Footer.jsx`): diagonal stripe divider, outlined `imabdullah.xyz` brand row + role, a hairline `gap:1px` CAD grid (4 cols desktop / 2 mobile): Crafted by, Local time, Build, Status, Source code, License, Typeface, Theme, Stack (span 2), Inspired by (span 2), Links (span 2), Approved by (span 2) with the animated `Signature`, then the giant "ABDULLAH" TechText wordmark + a ResizeObserver-measured width dimension + bottom bar. The old Caveat TechText signature was replaced by `Signature.jsx`.
- **Signature** (`Signature.jsx`): Great Vibes script signature revealed by an animated SVG mask, with the drafting technical pen (same pen geometry as chanhdai.com) driven by GSAP. Draws once when scrolled into view; click to re-sign. Pen body fills `--bg-primary`; reduced motion fades in instead. No name label below it.
- **BottomNav** (`BottomNav.jsx`): fixed bottom-center pill, visible only ≤720px; 5 `NavLink`s (Home/Work/Blog/About/Contact) + a Search button that opens the command menu. Uses `--bg-glass` + blur + hairline border (no glow). `.app` gets `padding-bottom: calc(72px + env(safe-area-inset-bottom))` so the footer bottom bar clears it. The top nav hides its search pill and desktop links at the same 720px breakpoint; the theme toggle stays in the top header. The old hamburger/drawer was removed.
- **Footer wordmark** (`Footer.jsx`): `TechText` renders the giant "ABDULLAH" wordmark. `sweep={false}` keeps it calm; hover reveals per-letter outlines, drag + click-kick are enabled. Container `.af-wordmark-tech` sets height and `color: var(--text-primary)` — TechText reads `currentColor` from computed style, so do **not** pass CSS vars as `color`/`accentColor` props (canvas cannot parse them).
- **TechHeading** (`TechHeading.jsx`): wraps `TechText` for section/page headings. A hidden nowrap label sizes the container; the canvas is absolutely positioned and clipped (`max-width:100%`) to prevent overflow. Defaults `size=30 weight=600 letterSpacing=-0.025`; page titles use `size={50} weight={700} letterSpacing={-0.03}`. `TechText` left-align margin is patched to 0.
- **BlogCard** (`BlogCard.jsx`): text-only. Shows category chip, optional "Featured", date · reading time, title + arrow, 2-line excerpt. No cover art. Used by both `BlogSection` (home) and `BlogPage`.
- **Projects (home)**: accordion rows (first open by default); **ProjectsPage**: filterable grid with status badges (`--positive` for Live).
- **AboutPage**: GSAP horizontal pin on desktop via `matchMedia`; vertical fallback on mobile / reduced motion.
- **ThemeContext**: `getInitialTheme()` = saved `portfolio-theme` → system preference → light; updates `data-theme` and `<meta name="theme-color">`.
- **GitHubActivity / AboutPage calendars**: grayscale palettes only.

### React Bits integration
- `TechText` lives in `src/components/reactbits/` (copied from React Bits, behavior unmodified except the left-align margin patch).
- `BranchedMenu` and the `@hugeicons/*` dependencies were removed along with the Resources section.
- `HoloMosaic` was intentionally **not** integrated (iridescent palette conflicts with the monochrome system).
- Removed legacy/demo files: `Process`, `SideNav`, `ProductsPage`, `AsciiArt`, `BorderGlow`, `AnimatedTitle`, `HowIWork`, `Resources`, `BranchedMenu` (previously unrouted or replaced and still contained neon/rainbow styles).

---

## Data

- `src/data/profile.js` — name, title, location, timezone (`Asia/Karachi`), avatar, socials, taglines, stats, about points, quote.
- `src/data/projects.js` — `allProjects` (`id, title, category, description, longDescription, tech, year, status, role, link, image, features`). Images live in `public/projects/`.
- `src/data/blog.js` — `allPosts` (`slug, title, category, excerpt, date, readingTime, tags, featured`), `blogCategories`. Cover fields are legacy/unused.
- `src/data/products.js` — legacy dataset (not routed).

---

## Conventions & Gotchas

- **No code comments** unless asked.
- Match existing CSS conventions (kebab classes, tokens, `clamp()` spacing).
- Status semantics: green via `--positive` only; everything interactive uses ink `--accent`.
- Respect `prefers-reduced-motion` in any new animation; gate heavy canvas/video.
- Keep new UI inside the `.arch-band/.arch-shell/.arch-panel` rail for alignment.
- Routes are lazy-loaded in `App.jsx`; `/links` renders without Navbar/Footer/BottomNav.
- After changes: run `npm run build`, then check light + dark at ~1440px and ~390px for horizontal overflow.
