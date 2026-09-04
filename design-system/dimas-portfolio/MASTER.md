# Design System Master File — Dimas Satrio Nugroho Portfolio

> **LOGIC:** This is the Global Source of Truth for the portfolio's UI/UX, typography, color palette, spacing, and interaction architecture.
> Defined using the `ui-ux-pro-max` framework.

---

**Project:** Dimas Satrio Nugroho Developer Portfolio  
**Category:** Developer / Creative Engineer Portfolio  
**Design Philosophy:** Minimalist + Editorial + Developer + Monochrome High-Contrast  
**Core Hierarchy:** `Typography → Whitespace → Image → Motion → Content Hierarchy`  

---

## 1. Color Palette (Strict Monochrome & High Contrast)

| Role | Hex / RGBA | CSS Token | Notes / Contrast Ratio |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#0b0b0d` | `--background` | Deep neutral obsidian black |
| **Subtle Background** | `#111114` | `--background-subtle` | Section alternate cadence |
| **Surface / Card** | `#16161a` | `--surface` | Structural card backgrounds |
| **Elevated Surface** | `#1e1e24` | `--surface-elevated` | Hovered & active cards |
| **Primary Foreground** | `#f4f4f1` | `--foreground` | **18.5:1 contrast against `#0b0b0d` (WCAG AAA)** |
| **Muted Foreground** | `rgba(244, 244, 241, 0.60)` | `--foreground-muted` | **7.8:1 contrast (WCAG AAA)** |
| **Subtle Foreground** | `rgba(244, 244, 241, 0.35)` | `--foreground-subtle` | Micro-labels & metadata |
| **Faint Foreground** | `rgba(244, 244, 241, 0.10)` | `--foreground-faint` | Decorative indexing |
| **Structural Border** | `rgba(255, 255, 255, 0.08)` | `--border` | Minimal structural hairline |
| **Strong Border** | `rgba(255, 255, 255, 0.16)` | `--border-strong` | Active / hover card outlines |
| **Ink Color (Inverted)**| `#0b0b0d` | `--color-ink` | Text on solid light button pills |

---

## 2. Typography Triad Hierarchy

| Role | Font Family | Weight | Scale / Fluid Formula | Leading / Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Display Name** | *Instrument Serif* | 400 (Regular/Italic) | `clamp(3.6rem, 8vw, 6.8rem)` | `leading-[0.92] tracking-tight` |
| **Section Headings**| *Inter* | 600 (SemiBold) | `clamp(1.8rem, 4vw, 3.2rem)` | `leading-[1.08] tracking-tight` |
| **Statement Prose** | *Inter* | 400 & 600 | `clamp(1.75rem, 3.8vw, 3.2rem)` | `leading-[1.18] tracking-tight` |
| **Body Reading** | *Inter* | 400 (Regular) | `1rem` (`16px`) to `1.125rem` | `leading-[1.70] tracking-normal` |
| **Micro-Labels** | *JetBrains Mono* | 500 (Medium) | `0.625rem` (`10px`) | `leading-none tracking-[0.22em] uppercase` |
| **Buttons & Pills** | *JetBrains Mono* | 600 (SemiBold) | `0.68rem` (`11px`) | `leading-none tracking-[0.14em] uppercase` |

---

## 3. Spacing & Grid System

- **Container Ceiling:** `max-w-[76rem]` (`1216px`)
- **Vertical Section Spacing:** `clamp(5rem, 10vh, 8.5rem)` (`py-20` to `py-32`)
- **Horizontal Page Gutters:** `clamp(1.5rem, 6vw, 6rem)` (`px-6` to `px-24`)
- **Card Padding:** `p-7 sm:p-10 lg:p-12`
- **Internal Component Gaps:** `gap-4`, `gap-6`, `gap-12`

---

## 4. Interaction & Motion Principles

1. **Subtle & Purposeful:** Animations serve content comprehension, never decoration.
2. **Scroll Reveal:** Smooth `fade-up` using `cubic-bezier(0.16, 1, 0.3, 1)` with `600ms` duration.
3. **Hover Physics:** `200ms–300ms` transition on color, border-color, and subtle scale (`scale-105` on portrait photo).
4. **Ticker / Marquee:** Infinite linear loop with dual edge gradient alpha masks (`mask-fade-x`).
5. **Accessibility:** Strict `prefers-reduced-motion: reduce` overrides all transitions.
