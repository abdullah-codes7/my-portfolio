# Agent Speed Spec: Abdullah's Portfolio

Fast-start context for any AI agent working in this repo. Keep this file in sync when the design system, section order, or major components change.

---

## Tech Stack

- **Framework**: React 18.2 + Vite 6 (ESM)
- **Routing**: `react-router-dom` v7 (lazy-loaded pages, `<Suspense>`)
- **Animation**: `gsap` + `gsap/ScrollTrigger` (About page horizontal pin), `motion` (FloatingDock magnifier)
- **Smooth scroll**: `lenis`
- **Icons**: `lucide-react`
- **GitHub graph**: `react-github-calendar`
- **SEO**: `react-helmet-async` via `components/SEO.jsx`
- **Contact**: Web3Forms API (`src/lib/contact.js`), simulated delay when no `VITE_WEB3FORMS_KEY`
- **Stack shape**: plain JSX + co-located CSS; **no Tailwind, TypeScript, or shadcn**. Keep new components in the existing token/CSS system rather than adding a second UI stack.

### Commands
- `npm run dev` / `npm run build` / `npm run preview`
- There is **no lint or typecheck script**. Verify changes with `npm run build` plus a browser pass.

---

## Design System (do not regress)

The redesign is deliberately **blueprint/editorial with a single signal-blue accent** (layout reference: chanhdai.com; color cue: mohanx.in). Avoid colored neon, glows, gradients-as-decoration, and rainbow accents.

- **Default theme is LIGHT** on warm paper (`--bg-primary: #f7f6f2`), driven by `prefers-color-scheme` with a saved override. `index.html` applies `data-theme` before paint (no flash).
- **Accent is signal blue**: `--accent` = royal blue in light, light blue in dark. Used for links, focus, verified badges, primary buttons, arrows, active states. `--accent-soft` + `--accent-border` tint the hero role chip; `--accent-contrast` is text on primary buttons.
- **Green is status only**: `--positive` (+ `--positive-strong`, `--positive-soft`, `--positive-border`) is used *exclusively* for availability/live/success dots and badges. Never use green as a general accent; never use blue for status.
- **No glows**: no `box-shadow: 0 0 Npx` on dots/accents. No neon.
- **GitHub calendars are grayscale** (both themes).
- **Blog cards are text-only** (no cover image/art).
- **Handwritten notes**: sparse blue script via `--font-hand` (Caveat), used for the hero "follow me" note and the LinksPage dock note. Decorative (`aria-hidden`); hidden on small screens.
- **Doodle arrows**: shared gray sketch-arrow glyph (`DrawnArrow`) with mono labels (`DoodleArrow.jsx`). Used for the navbar theme hint, About video "Watch this", Projects "Open a case study", and Contact "Say hello"; muted `--text-secondary` at ~70% opacity, draw on visibility, and hide in narrow margins.

### Tokens (`src/index.css`)
`:root` holds light values; `[data-theme="dark"]` overrides. Key vars:
`--bg-primary/secondary/elevated`, `--bg-card`, `--border-subtle/hover/active/edge`,
`--text-primary/secondary/tertiary/muted`, `--accent`, `--accent-strong`, `--accent-soft`, `--accent-border`, `--accent-contrast`, `--positive*`,
`--font-display` (Space Grotesk), `--font-body` (Plus Jakarta Sans), `--font-mono`, `--font-hand` (Caveat),
`--arch-max` (860px rail), `--hatch-line`, `--crosshair`, radii, easings.

Rule: use tokens, never hardcode theme colors. `rgba(255,255,255,...)` is only acceptable over dark media scrims.

---

## Layout System (`src/App.css`)

Centered 860px structural rail without visible boundary lines.

- `.arch-band` — full-width section wrapper.
- `.arch-shell` — centered `max-width: var(--arch-max)`, borderless.
- `.arch-panel` / `.arch-panel--tight` — inner padding (horizontal ≈ `clamp(1.25rem,3vw,2rem)`).
- `.arch-divider` + `.arch-divider-inner` — invisible 26px inter-section spacing band (no hatch or ticks).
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
├── App.css                      # Architectural rail and section spacing system
├── index.css                    # Design tokens, warm-paper light / obsidian dark, fonts, grain
├── components/
│   ├── AIAssistantChat.jsx/.css
│   ├── BlogCard.jsx/.css        # Text-only post card (category, meta, title, excerpt)
│   ├── BlogSection.jsx/.css     # Home "Writing" 2-col grid
│   ├── BottomNav.jsx/.css       # Fixed mobile pill nav (≤720px) + theme toggle
│   ├── CommandMenu.jsx/.css     # ⌘K search
│   ├── Contact.jsx/.css         # Home contact form/terminal
│   ├── DoodleArrow.jsx/.css     # Hand-drawn gray annotation arrows + labels
│   ├── DrawnArrow.jsx           # Shared sketch-arrow glyph (doodle + follow-me)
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
│   ├── Signature.jsx/.css       # Hand-drawn signature + drafting pen (GSAP)
│   ├── SiteDock.jsx/.css        # Global desktop quick-link dock (hidden ≤720px)
│   ├── Stack.jsx/.css
│   ├── TechHeading.jsx/.css     # TechText heading wrapper (sizes to label, no overflow)
│   ├── reactbits/
│   │   └── TechText.jsx/.css    # Canvas interactive wordmark (React Bits)
│   └── ui/
│       └── FloatingDock.jsx/.css # Magnifying quick-link dock (Motion for React)
├── context/ThemeContext.jsx     # Light default, localStorage key "portfolio-theme"
├── data/                        # profile.js, projects.js, blog.js, products.js, dock.jsx
├── hooks/useScrollAnimation.js  # Scroll/mouse/tilt/count-up/magnetic hooks
├── lib/                          # contact.js, utils.js (cn), dockSound.js (Web Audio)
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
    ├── LinksPage.jsx/.css       # Standalone link-in-bio + FloatingDock/annotation
    └── NotFound.jsx/.css
```

---

## Home Section Order (`src/pages/Home.jsx`)

`Hero → Projects → Experience → Stack → BlogSection → GitHubActivity → Contact`

Sections are separated by invisible `<ArchDivider />` spacing bands. To reorder, move the component blocks and keep the spacing bands between them.

---

## Key Component Notes

- **Hero** (`Hero.jsx` + `HeroBlueprint.jsx`): framed blueprint banner with a giant "A" (repeating hatch, outline stroke, and a solid fill revealed by a radial cursor spotlight via `--mx`/`--my`), dimension lines, corner ticks, meta block (identity/coords/availability, role "Full Stack / AI Engineer") and a scale footer. No video. Spotlight follows the pointer via rAF on the figure; scan line is hidden for reduced motion. Below: avatar identity strip with name + blue verified badge, a role line (`I'm a [Full Stack Developer] & AI Engineer` with a signal-blue tinted chip), then an "about me." intro — two short bio paragraphs with underlined emphasis and a "Get my formal resume here." link — followed by metadata/social tiles. A blue handwritten "follow me" annotation sits in the left margin of the socials bar on wide screens (hidden ≤1180px); its arrow uses the shared `DrawnArrow` glyph. The avatar intentionally breaks the banner frame; `.ah-bp-foot` starts at `9rem` (desktop) / `8rem` (mobile) so it clears the avatar. Dimension labels are hidden ≤720px.
- **Footer** (`Footer.jsx`): diagonal stripe divider, outlined `imabdullah.xyz` brand row + role, a hairline `gap:1px` CAD grid (4 cols desktop / 2 mobile): Crafted by, Local time, Build, Status, Source code, License, Typeface, Theme, Stack (span 2), Inspired by (span 2), then a full-width Links row whose fourth column is "Approved by" with the animated `Signature`. The bottom bar has copyright + Top (no inspiration credit). Then the giant "ABDULLAH" TechText wordmark + a ResizeObserver-measured width dimension.
- **Signature** (`Signature.jsx`): a filled, hand-lettered "Abdullah" SVG path (generated offline from the Italianno script font and inlined) revealed left-to-right with an animated clip; no pen. Draws once when scrolled into view; click to re-sign. Reduced motion shows the full signature immediately.
- **BottomNav** (`BottomNav.jsx`): fixed bottom-center pill, visible only ≤720px; 5 `NavLink`s (Home/Work/Blog/About/Contact) + a Search button that opens the command menu. Uses `--bg-glass` + blur + hairline border (no glow). `.app` gets `padding-bottom: calc(72px + env(safe-area-inset-bottom))` so the footer bottom bar clears it. The top nav hides its search pill and desktop links at the same 720px breakpoint; the theme toggle stays in the top header. The old hamburger/drawer was removed.
- **Footer wordmark** (`Footer.jsx`): `TechText` renders the giant "ABDULLAH" wordmark. `sweep={false}` keeps it calm; hover reveals per-letter outlines, drag + click-kick are enabled. Container `.af-wordmark-tech` sets height and `color: var(--text-primary)` — TechText reads `currentColor` from computed style, so do **not** pass CSS vars as `color`/`accentColor` props (canvas cannot parse them).
- **TechHeading** (`TechHeading.jsx`): wraps `TechText` for section/page headings. A hidden nowrap label sizes the container; the canvas is absolutely positioned and clipped (`max-width:100%`) to prevent overflow. Defaults `size=30 weight=600 letterSpacing=-0.025`; page titles use `size={50} weight={700} letterSpacing={-0.03}`. `TechText` left-align margin is patched to 0.
- **BlogCard** (`BlogCard.jsx`): text-only. Shows category chip, optional "Featured", date · reading time, title + arrow, 2-line excerpt. No cover art. Used by both `BlogSection` (home) and `BlogPage`.
- **FloatingDock** (`components/ui/FloatingDock.jsx`): the shadcn/Tailwind demo adapted to JSX + CSS tokens. Desktop icons magnify with the cursor via Motion springs; mobile is an expanding pill. Internal links use React Router; clicks play a short Web Audio tick; respects `prefers-reduced-motion`. It is mounted globally for non-`/links` routes through `SiteDock` (desktop only, hidden ≤720px so it never fights `BottomNav`). On `/links` it is portaled to `body` so `PageTransition`'s transform cannot trap the fixed dock.
- **SiteDock** (`components/SiteDock.jsx`): fixed desktop-only quick-link dock using the shared `dockItems` from `src/data/dock.jsx`; hidden on mobile where `BottomNav` is the primary navigation.
- **LinksPage** (`pages/LinksPage.jsx`): standalone link-in-bio; fixed `FloatingDock` plus a handwritten "follows your cursor / click for a sound" note (hidden ≤900px); dock links navigate in-app.
- **DoodleArrow** (`components/DoodleArrow.jsx`): reusable sketch arrow (`DrawnArrow` glyph, mirrored left) with optional mono label. Draws on intersection via clip reveal; respects reduced motion; decorative (`aria-hidden`); accepts `variant` for contextual class hooks and `labelPosition`.
- **Projects (home)**: accordion rows (first open by default); **ProjectsPage**: filterable grid with status badges (`--positive` for Live). A gray "Open a case study" arrow sits in the right margin on wide screens.
- **AboutPage**: GSAP horizontal pin on desktop via `matchMedia`; vertical fallback on mobile / reduced motion. The bio video has a gray "Watch this" arrow in the right margin on wide screens.
- **Contact (home)**: a gray "Say hello" arrow sits in the right margin on wide screens; the navbar theme toggle has a "click to switch / or press d" hint above the same breakpoint.
- **ThemeContext**: `getInitialTheme()` = saved `portfolio-theme` → system preference → light; updates `data-theme` and `<meta name="theme-color">`.
- **GitHubActivity / AboutPage calendars**: grayscale palettes only.

### React Bits integration
- `TechText` lives in `src/components/reactbits/` (copied from React Bits, behavior unmodified except the left-align margin patch).
- `BranchedMenu` and the `@hugeicons/*` dependencies were removed along with the Resources section.
- `HoloMosaic` was intentionally **not** integrated (iridescent palette conflicts with the monochrome system).
- Removed legacy/demo files: `Process`, `SideNav`, `ProductsPage`, `AsciiArt`, `BorderGlow`, `AnimatedTitle`, `HowIWork`, `Resources`, `BranchedMenu` (previously unrouted or replaced and still contained neon/rainbow styles).

---

## Data

- `src/data/profile.js` — name, title, location, timezone (`Asia/Karachi`), avatar, socials, stats, about points, quote.
- `src/data/projects.js` — `allProjects` (`id, title, category, description, longDescription, tech, year, status, role, link, image, features`). Images live in `public/projects/`.
- `src/data/blog.js` — `allPosts` (`slug, title, category, excerpt, date, readingTime, tags, featured`), `blogCategories`. Cover fields are legacy/unused.
- `src/data/products.js` — legacy dataset (not routed).

---

## Conventions & Gotchas

- **No code comments** unless asked.
- Match existing CSS conventions (kebab classes, tokens, `clamp()` spacing).
- Status semantics: green via `--positive` only; everything interactive uses signal blue `--accent`; primary buttons use `--accent` with `--accent-contrast`.
- Sparse handwritten notes use `--font-hand` + `--accent`; doodle arrows use `DoodleArrow` with `--text-secondary` at reduced opacity. Both stay `aria-hidden` and hide on small screens so they never cover controls.
- Respect `prefers-reduced-motion` in any new animation; gate heavy canvas/video.
- Keep new UI inside the `.arch-band/.arch-shell/.arch-panel` rail for alignment.
- Routes are lazy-loaded in `App.jsx`; `/links` renders without Navbar/Footer/BottomNav.
- After changes: run `npm run build`, then check light + dark at ~1440px and ~390px for horizontal overflow.
