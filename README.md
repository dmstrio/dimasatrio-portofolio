# Dimas Satrio Nugroho — Portfolio

A premium personal developer portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Setup

### Prerequisites

- Node.js 18+ (22 recommended)
- npm

### Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Configuration

All personal content is configured in two locations:

### 1. `src/config/site.ts`

Update these values with your real information:

```typescript
email: "your@email.com",       // Your email address
github: "https://github.com/your-username",
linkedin: "https://linkedin.com/in/your-profile",
url: "https://your-domain.com",  // Your deployed domain
```

### 2. `src/data/`

All content is structured as TypeScript data files:

| File | Content |
|------|---------|
| `projects.ts` | Project case studies and metadata |
| `experience.ts` | Work experience entries |
| `skills.ts` | Technology stack |
| `education.ts` | Academic background |

Look for `TODO:` comments — these mark fields that need your real data.

## Adding Your Resume

Place your resume PDF at:

```
public/resume.pdf
```

The Resume CTA section and Download button both reference this file.

## Environment Variables

Create a `.env.local` file for optional configuration:

```env
NEXT_PUBLIC_GITHUB_USERNAME=your-github-username
```

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This project can be deployed to:
- **Vercel** (recommended for Next.js) — connect your repository, deploy automatically
- **Netlify** — use the build command `npm run build` and output directory `.next`
- Any Node.js hosting provider

## Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── layout.tsx               # Root layout + fonts
│   ├── globals.css              # Design tokens + base styles
│   ├── sitemap.ts               # SEO sitemap
│   ├── robots.ts                # robots.txt
│   └── projects/
│       ├── page.tsx             # All projects index
│       └── [slug]/page.tsx      # Project detail pages
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Technologies.tsx
│   │   ├── Experience.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── Education.tsx
│   │   ├── GitHubSection.tsx
│   │   └── ResumeCTA.tsx
│   └── ui/
│       ├── AnimateOnScroll.tsx
│       └── SectionHeader.tsx
├── config/
│   └── site.ts                  # Site-wide configuration
└── data/
    ├── projects.ts
    ├── experience.ts
    ├── skills.ts
    └── education.ts

public/
├── resume.pdf                   # Place your resume here
└── projects/                    # Place project screenshots here
    └── bs-finance/
        └── [screenshot].png

docs/
├── reference-analysis.md
├── design-system.md
└── implementation-notes.md
```

## Design System

See `docs/design-system.md` for the full design token specification.

The color palette uses:
- Background: `#0c0c0e` (deep charcoal)
- Accent: `#c8a882` (warm brass/sand)
- Typography: Inter + Instrument Serif + JetBrains Mono
