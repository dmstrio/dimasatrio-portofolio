# Design System — Dimas Satrio Nugroho Portfolio

## Visual Direction

**Premium · Editorial · Technical · Warm Dark**

The design for Dimas's portfolio draws from the editorial minimalism observed in the reference but creates its own identity through a warmer dark palette, distinctive typography pairing, and a layout philosophy that prioritizes storytelling over decoration.

Key principles:
- Typography is the primary design element
- Whitespace creates hierarchy and breathing room
- Motion is purposeful and restrained
- Every element earns its place

---

## Color Palette

### Core Colors (Dark Theme)

```
--background:        #0c0c0e       /* Deep charcoal-black */
--background-subtle: #111113       /* Slightly elevated surface */
--surface:           #18181b       /* Card/component surface */
--surface-elevated:  #1f1f23       /* Elevated cards, hover states */

--foreground:        #ededec       /* Primary text (warm off-white) */
--foreground-muted:  rgba(237, 237, 236, 0.55)  /* Secondary text */
--foreground-subtle: rgba(237, 237, 236, 0.30)  /* Tertiary/label text */
--foreground-faint:  rgba(237, 237, 236, 0.12)  /* Borders, dividers */

--accent:            #c8a882       /* Warm brass/sand — subtle distinction */
--accent-muted:      rgba(200, 168, 130, 0.60)

--border:            rgba(237, 237, 236, 0.08)
--border-hover:      rgba(237, 237, 236, 0.15)
```

### Semantic Colors

```
--success:           #7cb07f       /* Available/active indicator */
--link:              var(--foreground)
--link-hover:        var(--accent)
```

### Rationale
The warm brass accent (`#c8a882`) differentiates from the reference's sage green, giving Dimas's portfolio a warmer, more approachable tone while remaining sophisticated. The palette avoids cold blue-gray tones that feel generic.

---

## Typography

### Font Stack

| Role | Font | Fallback | Source |
|------|------|----------|--------|
| Display / Headings | **Instrument Serif** | Georgia, serif | Google Fonts |
| Body / UI | **Inter** | system-ui, sans-serif | Google Fonts |
| Mono / Labels | **JetBrains Mono** | monospace | Google Fonts |

### Why This Pairing
- **Instrument Serif** creates elegant, editorial display headings
- **Inter** is the industry-standard UI font — highly legible at all sizes
- **JetBrains Mono** signals developer identity and works for metadata/labels

### Font Scale

```
--text-display-xl:   clamp(3.5rem, 8vw, 7rem)      /* Hero name */
--text-display-lg:   clamp(2.2rem, 5vw, 4rem)       /* Hero role / about statement */
--text-display-md:   clamp(1.8rem, 3.5vw, 2.8rem)   /* Section titles */
--text-display-sm:   clamp(1.4rem, 2.5vw, 2rem)     /* Sub-section titles */
--text-xl:           1.25rem                          /* Large body */
--text-lg:           1.125rem                         /* Body emphasis */
--text-base:         1rem                             /* Body text */
--text-sm:           0.875rem                         /* Small text */
--text-xs:           0.75rem                          /* Caption/meta */
--text-micro:        0.6875rem                        /* Mono labels */
--text-nano:         0.625rem                         /* Tiny labels */
```

### Letter Spacing

```
--tracking-tight:    -0.04em     /* Display headings */
--tracking-tighter:  -0.06em     /* Large display */
--tracking-normal:   0           /* Body text */
--tracking-wide:     0.06em      /* Monospace labels */
--tracking-wider:    0.12em      /* Uppercase labels */
--tracking-widest:   0.2em       /* Micro labels */
```

### Line Height

```
--leading-none:      1           /* Display headings */
--leading-tight:     1.15        /* Headings */
--leading-snug:      1.35        /* Sub-headings */
--leading-normal:    1.6         /* Body text */
--leading-relaxed:   1.75        /* Long-form reading */
```

### Weight Usage

| Weight | Use Case |
|--------|----------|
| 300 (Light) | Role subtitle in hero, decorative text |
| 400 (Regular) | Body text, descriptions |
| 500 (Medium) | Navigation, links, card text |
| 600 (Semibold) | Section titles, emphasized text, buttons |
| 700 (Bold) | Hero name, strong emphasis |

---

## Spacing Scale

Based on a 4px grid:

```
--space-1:   0.25rem    /* 4px */
--space-2:   0.5rem     /* 8px */
--space-3:   0.75rem    /* 12px */
--space-4:   1rem       /* 16px */
--space-5:   1.25rem    /* 20px */
--space-6:   1.5rem     /* 24px */
--space-8:   2rem       /* 32px */
--space-10:  2.5rem     /* 40px */
--space-12:  3rem       /* 48px */
--space-16:  4rem       /* 64px */
--space-20:  5rem       /* 80px */
--space-24:  6rem       /* 96px */
--space-32:  8rem       /* 128px */

--section-y:     clamp(5rem, 12vh, 8rem)
--section-x:     clamp(1.5rem, 6vw, 6rem)
--container-max: 76rem   /* 1216px */
```

---

## Container Width

```
--container-sm:   40rem    /* 640px - text content */
--container-md:   48rem    /* 768px - medium content */
--container-lg:   64rem    /* 1024px - wide content */
--container-xl:   76rem    /* 1216px - max width */
```

---

## Border Radius

```
--radius-sm:   0.375rem    /* 6px - small elements */
--radius-md:   0.5rem      /* 8px - buttons, inputs */
--radius-lg:   0.75rem     /* 12px - cards */
--radius-xl:   1rem        /* 16px - large cards */
--radius-2xl:  1.5rem      /* 24px - hero elements */
--radius-full: 9999px      /* Pill shapes */
```

---

## Shadows

```
--shadow-sm:       0 2px 8px rgba(0, 0, 0, 0.15)
--shadow-md:       0 8px 30px rgba(0, 0, 0, 0.12)
--shadow-lg:       0 20px 60px rgba(0, 0, 0, 0.2)
--shadow-xl:       0 32px 80px rgba(0, 0, 0, 0.28)
--shadow-glow:     0 0 20px rgba(200, 168, 130, 0.08)
```

---

## Component Specifications

### Buttons

**Primary (Pill)**
- Background: `var(--foreground)`
- Text: `var(--background)`
- Font: JetBrains Mono, 0.6875rem, semibold, uppercase, tracking 0.12em
- Padding: `0.75rem 1.5rem`
- Border-radius: `9999px`
- Border: `1px solid var(--foreground-faint)`
- Hover: Background transparent, text `var(--foreground)`
- Transition: `all 300ms cubic-bezier(0.16, 1, 0.3, 1)`

**Secondary (Outline)**
- Background: transparent
- Text: `var(--foreground)`
- Border: `1px solid var(--border-hover)`
- Same font/sizing as primary
- Hover: Background `var(--surface-elevated)`

**Text Link Button**
- No background/border
- Underline on hover with offset
- Color transition on hover

### Cards

**Project Card**
- Background: `var(--surface)`
- Border: `1px solid var(--border)`
- Border-radius: `var(--radius-lg)`
- Padding: `var(--space-8)`
- Shadow: `var(--shadow-lg)`
- Hover: border-color transitions to `var(--border-hover)`

**Experience Card**
- Similar to project card but with numbered index
- Internal structure: Index | Role + Company | Dates | Description

### Links

- Color: `var(--foreground-muted)`
- Hover: `var(--foreground)` with underline
- Transition: `color 300ms, text-decoration-color 300ms`
- Focus: `outline: 2px solid var(--accent); outline-offset: 4px`

### Navigation

**Header**
- Fixed at top, transparent background with backdrop-blur on scroll
- Logo left: "D" mark + "Dimas / Portfolio" in pill
- Menu toggle right: "Menu" pill button
- Height: auto (padding-based)
- Z-index: 50

**Menu Panel**
- Full-screen overlay on mobile, side panel on desktop
- Dark background (`var(--surface)`)
- Large uppercase links in serif font
- Numbered items
- Social links at bottom
- Close with button/Escape/backdrop click

### Section Headers

Pattern:
```
[MONO MICRO-LABEL]    ← 0.625rem, uppercase, tracking 0.2em, muted
[SECTION TITLE]       ← clamp(1.8rem, 3.5vw, 2.8rem), semibold, uppercase, tight tracking
```

---

## Animation Principles

### Timing
```
--duration-fast:     150ms
--duration-normal:   300ms
--duration-slow:     500ms
--duration-slower:   700ms

--ease-out:          cubic-bezier(0.16, 1, 0.3, 1)
--ease-in-out:       cubic-bezier(0.65, 0, 0.35, 1)
--ease-spring:       cubic-bezier(0.34, 1.56, 0.64, 1)
```

### Scroll Reveal
- Elements fade in and slide up (Y: 30px → 0)
- Staggered children with 50-80ms delay
- Duration: 500-700ms
- Ease: ease-out

### Hover States
- Y-translation: `translateY(-2px)`
- Color transitions: 300ms
- Border/opacity transitions: 300ms
- No scale transforms (keeps things subtle)

### Marquee
- Infinite horizontal scroll
- CSS animation, no JavaScript
- Edge fade masks (gradient mask)

### Reduced Motion
- All animations disabled
- Opacity-only transitions
- No transform animations
- `@media (prefers-reduced-motion: reduce)` support

---

## Responsive Breakpoints

```
sm:   640px    /* Large phones */
md:   768px    /* Tablets */
lg:   1024px   /* Small laptops */
xl:   1280px   /* Desktops */
2xl:  1440px   /* Large desktops */
```

### Mobile-First Approach
- Base styles target 360px minimum
- Content stacks vertically on mobile
- Navigation becomes full-screen overlay
- Typography scales down proportionally
- Touch targets minimum 44x44px
- Horizontal padding: 1.5rem on mobile → 6rem on desktop
