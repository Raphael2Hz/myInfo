# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal website for 曾弘焯 / Hongzhuo Zeng — showcasing About, Projects, and Experience. The site is fully bilingual (Chinese / English) with URL-based locale routing.

**Live deploy target:** Vercel

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| i18n | `next-intl` — URL-prefix strategy (`/en/*`, `/zh/*`) |
| Deployment | Vercel (zero-config) |

---

## Development Commands

```bash
npm run dev        # Start dev server at localhost:3000
npm run build      # Production build
npm run lint       # ESLint check
npm run type-check # tsc --noEmit
```

---

## Routing & i18n Architecture

- Locale is determined by the URL prefix: `/en/...` or `/zh/...`
- All pages live under `src/app/[locale]/`
- Translation strings are in `src/messages/en.json` and `src/messages/zh.json`
- `next-intl` middleware (`src/middleware.ts`) handles redirect and locale detection
- The language switcher in the Navbar swaps the locale prefix while keeping the current path

```
/               → redirects to /en or /zh based on browser language
/en             → Home (EN)
/zh             → Home (ZH)
/en/about       → About (EN)
/en/experience  → Experience (EN)
/en/projects    → Projects (EN)
```

---

## Page Structure

### Home (`/`)
Full-screen Hero section: large name display, one-line tagline, two CTA buttons (→ About, → Projects).

### About (`/about`)
Avatar + bio paragraph + skill tag cloud + education timeline.

### Experience (`/experience`)
Vertical timeline. Each entry: company/institution, role, date range, bullet-point description.

### Projects (`/projects`)
Responsive card grid. Each card: title, description, tech-stack tag list, GitHub link, optional Demo link.

---

## Design System

| Token | Value |
|---|---|
| Background | `#0f1117` |
| Accent (primary) | `#2dd4bf` (Tailwind `teal-400`) |
| Text primary | `#f8fafc` |
| Text secondary | `#94a3b8` |
| Card surface | `#1e2330` |

- Dark-mode only — no light/dark toggle.
- Font: Inter (Latin) + Noto Sans SC (Chinese), loaded via `next/font`.
- Transitions: subtle fade/slide-up on scroll (Intersection Observer, no heavy animation lib).

---

## Content Convention

All user-facing strings must go through `next-intl`'s `useTranslations()` hook — **never hardcode Chinese or English text directly in JSX**. Structured data (project list, experience list) lives in `src/data/` as typed TypeScript objects and is referenced inside translation files only for labels/descriptions that change per locale.

```
src/
  app/[locale]/          # Page components
  components/            # Shared UI (Navbar, Footer, Timeline, ProjectCard…)
  data/                  # projects.ts, experience.ts — locale-agnostic metadata
  messages/
    en.json
    zh.json
  middleware.ts          # next-intl locale routing
```

---

## Key Constraints

- **No CMS** — all content is hardcoded in `src/data/` and `src/messages/`. Update content by editing those files directly.
- **Static generation preferred** — use `generateStaticParams` for `[locale]` so all pages are pre-rendered at build time.
- **No Blog module** — intentionally excluded from v1; can be added later as `src/app/[locale]/blog/`.
