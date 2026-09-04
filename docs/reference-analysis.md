# Reference Analysis — iqmal.dev

## Overall Visual Direction

The reference site follows a **dark, editorial, developer-oriented** aesthetic. It uses a near-black background (`#0b0b0d` to `#111114`) with warm off-white text (`#f4f4f1`, `#e8e8e5`). The design is confidently minimal — it doesn't rely on gimmicks but instead uses strong typography, generous whitespace, and carefully restrained motion to create a premium feel. The overall temperature is **cool-neutral** with subtle warm accents (muted sage green `#aeb8b0` used sparingly).

## Page Architecture

Single-page scrolling homepage with distinct anchored sections:

1. **Hero** (`#home`) — Full viewport, name + role + profile card + social links
2. **About** (`#about`) — Statement paragraph + tech marquee
3. **Experience** (`#experience`) — Split layout with sticky header
4. **Projects** (`#projects`) — Vertically stacked project showcases with image carousels
5. **GitHub Contributions** — Stats + activity grid
6. **Contact / Footer** (`#contact`) — CTA + clock + social links + copyright

Additional pages:
- `/projects` — Filterable project index (2-column grid)
- `/projects/[slug]` — Individual project case studies
- `/resume` — Direct PDF redirect

## Section Hierarchy

Each section uses a consistent information hierarchy:
- **Mono micro-label** (category/context) — `0.58–0.65rem`, uppercase, heavy letter-spacing, 45% opacity
- **Section title** — Large, semibold, uppercase, tight tracking
- **Supporting description** — Right-aligned on desktop, normal weight, ~45% opacity
- **Content body** — Cards, lists, or featured content

## Typography Observations

### Fonts
- **Serif (display):** Instrument Serif — used for the hero greeting ("Hi, I'm *Iqmal.*") with italic emphasis
- **Sans-serif (body):** Manrope — used for body text, descriptions, headings
- **Monospace (utility):** Geist Mono or system monospace — used for labels, buttons, metadata, tech tags, navigation

### Scale & Contrast
- Extreme scale contrast: Display headings at `clamp(2.4rem, 4.2vw, 4rem)` down to micro-labels at `0.58rem`
- Heavy use of letter-spacing on monospace elements (`0.12em` to `0.28em`)
- Negative letter-spacing on display text (`-0.035em` to `-0.075em`)
- Line heights are very tight on headings (~0.98–1.0), relaxed on body text

### Weight Strategy
- `font-thin` / `font-light` for role title (creates contrast with bold name)
- `font-semibold` for headings and emphasized words
- `font-normal` for de-emphasized words within sentences (creates visual rhythm)
- `font-medium` for navigation and links

## Color Observations

### Background
- Primary: `#0b0b0d` (near-black) / themed as `bg-background`
- Section alternate: `bg-subtle` (slightly lighter dark)
- Card backgrounds: `bg-card` with subtle borders

### Text
- Primary: `#f4f4f1` / `#e8e8e5` (warm off-white)
- Muted: `text-white/45`, `text-white/50`, `text-foreground/45`
- De-emphasized: `text-white/20` (dividers, separators)

### Accent
- Sage/muted green: `#aeb8b0` — used for menu hover states, social label, numbering
- Green dot: `bg-green-400/80` for availability indicator
- No bright, saturated colors anywhere

### Borders
- Subtle: `border-white/10`, `border-white/12`, `border-foreground/15`

## Spacing Observations

- Very generous section padding: `px-6 sm:px-10 lg:px-24`
- Vertical section spacing: `py-20` to `pb-32`
- Internal gaps: `gap-8 sm:gap-10 lg:gap-12`
- Card internal padding: `p-[2em]` with `gap-5`
- Uses clamp() for responsive spacing: `clamp(1.25rem, 3vw, 2.5rem)`
- Overall feel: lots of breathing room, never cramped

## Grid / Layout Observations

- Hero: 2-column on desktop (`lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.7fr)]`)
- Experience: Split layout — sticky left header + scrolling right cards
- Projects homepage: Full-width vertically stacked cards with internal image/text split
- Projects index: 2-column responsive grid
- Project detail: Full-width hero + split contribution/impact columns
- Maximum content width: `max-w-7xl` (~80rem)

## Component Patterns

### Navigation
- Minimal header: logo left, menu toggle right
- Menu toggle is a pill-shaped button with monospace text
- Full-screen overlay menu with large uppercase links
- Menu panel slides from right, dark background (`#1e1e1e`)
- Numbered items in menu (CSS counter)
- Social links at bottom of menu panel

### Cards
- Bordered with subtle white/10 borders
- Dark card backgrounds
- Consistent internal structure: index number, title, metadata, description, highlights
- Shadow: `shadow-[0_32px_90px_rgba(0,0,0,0.28)]`

### Buttons / CTAs
- Pill-shaped (fully rounded)
- Monospace text, uppercase, tiny size
- Heavy letter-spacing
- Inverted on hover (bg-foreground → bg-transparent)

### Profile Card (Hero)
- 3D perspective card with portrait photo
- Dark gradient overlay at bottom
- Glassmorphic status bar at bottom
- Grayscale filter that reduces on hover
- Code bracket SVG decorations (subtle)

## Animation Patterns

- **Smooth scrolling**: Lenis library
- **Scroll-triggered reveals**: GSAP ScrollTrigger
- **Text typing effect**: Terminal cursor (`█`) with blink animation
- **Marquee**: Infinite horizontal scroll for tech stack
- **Hover transitions**: Subtle Y-translation (`-translate-y-1`), color transitions
- **Image carousels**: Swiper with custom bullet navigation
- **Menu transitions**: Slide-in panel with staggered link reveals
- **Scroll indicator**: Bouncing dot + arrow at hero bottom
- **Profile card**: 3D tilt on mouse move (perspective transform)

### Motion Philosophy
- Animations are **purposeful**, not decorative
- Transitions are smooth with cubic-bezier easing
- No excessive bouncing or spinning
- `prefers-reduced-motion` is respected

## Interaction Patterns

- Menu toggle changes text from "Menu" to "Close"
- Links use underline-on-hover with offset
- Social links dim siblings on hover (focus one)
- Project cards have image carousel navigation
- Previous/Next project navigation at bottom of detail pages
- Resume opens in new tab (direct PDF)
- Scroll-down indicator at hero bottom

## Responsive Behavior

- **Mobile**: Full-width menu panel, smaller text sizes, single-column layouts
- **Tablet**: Intermediate sizing, some 2-column layouts
- **Desktop**: Full grid layouts, sticky elements, hover interactions
- Header padding adjusts: `1.25rem` on mobile → `2.5rem` on desktop
- Menu panel width: `100%` on mobile → `clamp(360px, 44vw, 620px)` on desktop
- Typography uses `clamp()` extensively for fluid scaling

## Project Showcase Patterns

### Homepage
- Large vertically stacked cards
- Each card has an image carousel (Swiper) + text details
- Text includes: index, title, description, key highlights, tech tags
- "View project" link per card
- "View all projects" button at end

### Project Detail Page
- Hero with project title, role, discipline
- Link back to related experience section
- Full-width image gallery
- Split "Contribution & Impact" section with metrics
- Technology tags
- Previous/Next project navigation footer

## UX Strengths

1. **Strong first impression** — Hero communicates identity within seconds
2. **Clear information hierarchy** — Mono labels → titles → content pattern is consistent
3. **Editorial quality** — Feels like a designed publication, not a template
4. **Purposeful motion** — Animations enhance rather than distract
5. **Good project storytelling** — Projects presented as case studies with context
6. **Professional navigation** — Menu is distinctive and well-executed
7. **Consistent design language** — Every element shares the same DNA

## UX Weaknesses

1. **Hero height** — Full viewport hero pushes content below fold
2. **Experience section** — Scroll-based carousel can be confusing
3. **Text-only tech showcase** — Marquee is elegant but not very informative
4. **Limited accessibility cues** — Some contrast ratios may be borderline
5. **No visible search** — Finding specific projects requires scrolling

## Ideas Worth Adapting

- [ ] Micro-label + title section header pattern
- [ ] Monospace utility text for metadata/labels
- [ ] Subtle opacity hierarchy (100% → 45% → 20%)
- [ ] Full-screen menu with large typography
- [ ] Tech stack marquee (modified for Dimas's stack)
- [ ] Project case study format (problem → solution → impact)
- [ ] Numbered index pattern for experience/projects
- [ ] "Available for work" status indicator
- [ ] Previous/Next project navigation
- [ ] Dynamic local clock in footer

## Things That Should NOT Be Copied

- ❌ Exact color values (need original palette)
- ❌ Instrument Serif font choice (need original type selection)
- ❌ Profile card 3D tilt effect (too signature)
- ❌ Swiper carousel implementation (different approach needed)
- ❌ Exact menu animation (staggered-menu library)
- ❌ Experience scroll-carousel (use different layout)
- ❌ Personal content, images, or identity
- ❌ Supabase-specific architecture
- ❌ Exact section proportions
