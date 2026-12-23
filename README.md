<div align="center">

# Dimas Satrio Nugroho

### Personal Developer Portfolio

*A bilingual digital portfolio showcasing software projects, technical skills, professional experience, and academic achievements.*

[![Live Portfolio](https://img.shields.io/badge/LIVE_PORTFOLIO-dimasatrio.net-222222?style=for-the-badge&logo=vercel&logoColor=white)](https://www.dimasatrio.net/)

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

[Overview](#overview) · [Features](#features) · [Project Showcase](#project-showcase) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [Developer](#developer)

</div>

<!-- Save the authentic website screenshot as docs/preview.png, then uncomment:
<p align="center">
  <img src="docs/preview.png" alt="Dimas Satrio Nugroho developer portfolio homepage" width="900" />
</p>
-->

---

## Overview

**Live website:** [www.dimasatrio.net](https://www.dimasatrio.net/)

This personal developer portfolio serves as a centralized platform for presenting my work, technical background, and development journey. Rather than simply listing technologies or repository links, it documents selected projects through detailed case studies that communicate their purpose, approach, implementation, and outcomes.

The website is built with the Next.js App Router, TypeScript, and Tailwind CSS, featuring a dual-tone editorial design, smooth navigation, and bilingual content in English and Indonesian.

## Features

| Feature | Description |
| --- | --- |
| **Personal Profile** | Introduction, technical background, and developer information. |
| **Technology Showcase** | A structured overview of technologies and technical competencies. |
| **Professional Experience** | Work and project experience presented in a dedicated section. |
| **Project Archive** | A dedicated project listing and individual case-study pages. |
| **Detailed Case Studies** | Project overview, problems, solutions, features, development process, challenges, outcomes, and technology stack, where supplied. |
| **English / Indonesian** | Language switching with preferences stored in browser local storage. |
| **Education & Documents** | Academic background and a searchable transcript interface. |
| **Resume Viewer** | CV preview and PDF download. |
| **Motion & Navigation** | Animated sections, Lenis smooth scrolling, floating navigation dock, and scroll progress. |
| **SEO Foundation** | Page metadata, Open Graph and Twitter metadata, sitemap generation, and robots configuration. |

## Project Showcase

The current portfolio includes the following project case studies:

| Project | Category |
| --- | --- |
| **BS-Finance** | Financial and business management web application |
| **Multi Akses Jaya** | Corporate website / web portal |
| **SIDiJAD** | Information system |
| **Sistem Faktur Penjualan** | Sales invoice system |
| **Aplikasi Gaji Karyawan** | Desktop payroll management application |
| **MobileApp Workstation** | Academic and productivity mobile application |
| **BNSP Programmer Exam Training** | Payroll and loan management certification-training project |

Project details are managed in [`src/data/projects.ts`](src/data/projects.ts). Each entry can include a project slug, category, summary, role, status, features, technologies, case-study content, and optional repository or live website links.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| **Next.js 16** | App Router, project routes, static parameters, and page metadata |
| **React 19** | Component-based user interface |
| **TypeScript** | Typed application code and content models |
| **Tailwind CSS 4** | Responsive styling and design tokens |
| **Framer Motion** | Interface animations and transitions |
| **Lenis** | Smooth scrolling and anchor navigation |
| **Lucide React** | Interface icons |
| **ESLint** | Code quality and linting |
| **Google Fonts through Next.js** | Inter, Instrument Serif, and JetBrains Mono |

## Design & Architecture

The current interface uses a restrained visual system with warm off-white and deep obsidian sections, muted sage accents, and editorial typography.

| Design token | Value |
| --- | --- |
| Primary light background | `#f5f5f2` |
| Primary light text | `#111114` |
| Dark background | `#0b0b0d` |
| Dark section text | `#f4f4f1` |
| Accent | `#aeb8b0` |

The application separates routes, reusable components, site configuration, and structured content. Content updates can be made through TypeScript data files without redesigning the page components.

```mermaid
flowchart LR
    A[Site configuration and content data] --> B[Next.js App Router]
    B --> C[Homepage]
    B --> D[Project archive]
    B --> E[Dynamic project case studies]
    F[Language and modal contexts] --> C
    F --> D
    F --> E
    G[Reusable UI and motion components] --> C
    G --> D
    G --> E
```

## Project Structure

```text
dimas-portfolio/
├── public/                      # Public images, icons, and approved documents
├── src/
│   ├── app/
│   │   ├── page.tsx              # Portfolio homepage
│   │   ├── layout.tsx            # Root layout and metadata
│   │   ├── globals.css           # Design tokens and global styles
│   │   ├── robots.ts             # Robots rules
│   │   ├── sitemap.ts            # XML sitemap
│   │   └── projects/
│   │       ├── page.tsx          # Project archive
│   │       └── [slug]/page.tsx   # Project case studies
│   ├── components/
│   │   ├── layout/              # Navbar and footer
│   │   ├── sections/            # Homepage sections
│   │   ├── projects/            # Project listing and detail UI
│   │   ├── education/           # Transcript modal
│   │   ├── resume/              # Resume viewer
│   │   ├── motion/              # Smooth scrolling
│   │   ├── navigation/          # Floating dock and scroll progress
│   │   └── ui/                  # Reusable UI components
│   ├── config/
│   │   └── site.ts              # Site-wide metadata and links
│   ├── context/                 # Language and resume-modal providers
│   └── data/                    # Structured portfolio content
├── docs/                        # Design documentation
├── design-system/               # Design reference
├── next.config.ts
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20.9.0 or later (Node.js 22 recommended).
- npm.
- Internet access to install dependencies and retrieve the configured fonts.

### 1. Clone the repository

After the repository has been renamed to `dimas-portfolio`:

```bash
git clone https://github.com/dmstrio/dimas-portfolio.git
cd dimas-portfolio
```

If the repository retains its original name, use its current clone URL and directory instead.

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### 4. Build and preview production

```bash
npm run build
npm start
```

### 5. Run lint checks

```bash
npm run lint
```

## Configuration & Personalization

| File | What to update |
| --- | --- |
| `src/config/site.ts` | Site title, description, confirmed deployment URL, social links, contact details, and resume path |
| `src/data/projects.ts` | Project content, case studies, repository links, and live URLs |
| `src/data/experience.ts` | Professional experience |
| `src/data/skills.ts` | Technology and skills list |
| `src/data/education.ts` | Academic background |
| `src/data/transcript.ts` | Academic transcript information (review privacy before publishing) |
| `src/data/translations.ts` | English and Indonesian interface copy |
| `src/app/globals.css` | Active design tokens and typography styles |

### Environment Variables

No mandatory external API keys or database configuration were identified in the current application source. The optional standalone GitHub section component supports:

```dotenv
NEXT_PUBLIC_GITHUB_USERNAME=dmstrio
```

This component is not currently rendered by the homepage. If enabled, set the username to the intended GitHub profile.

> The older design documentation describes a previous color palette. The active interface styling is defined by `src/app/globals.css`.

## Main Routes

| Route | Description |
| --- | --- |
| `/` | Homepage: introduction, about, skills, experience, featured work, education, and resume |
| `/projects` | All project case studies |
| `/projects/[slug]` | Individual project detail pages |
| `/sitemap.xml` | Generated sitemap |
| `/robots.txt` | Generated search crawler rules |

## Deployment

The project can be deployed to a hosting platform that supports Next.js, such as Vercel, using the repository's build configuration.

Before publishing:

1. Update `src/config/site.ts` to match the live domain, `https://www.dimasatrio.net`, so metadata and sitemap URLs are correct.
2. Update repository links in the project data after any GitHub repository rename.
3. Verify that resume and transcript files contain only information intended for public viewing.
4. Run lint and production build checks.
5. Keep the live website link and screenshot in this README up to date.

The archived source contains a different configured domain and an Open Graph image setting marked for completion. The live portfolio is available at [www.dimasatrio.net](https://www.dimasatrio.net/).

## Developer

**Dimas Satrio Nugroho** · Web Developer

[![GitHub](https://img.shields.io/badge/GitHub-dmstrio-181717?style=for-the-badge&logo=github)](https://github.com/dmstrio)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Dimas_Satrio_Nugroho-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/dimas-satrio-nugroho)

---

<div align="center">

**Design. Develop. Document.**

Built with care to communicate meaningful work through a professional developer portfolio.

</div>
