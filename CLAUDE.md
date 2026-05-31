# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Dev server at http://localhost:4200 (live reload)
npm run build      # Production build → dist/portfolio/browser/
npm run watch      # Incremental dev build with watch mode
npm test           # Unit tests via Vitest
ng generate component <name>  # Scaffold a new standalone component
```

## Architecture

This is an Angular 21 single-page portfolio site using **standalone components** (no NgModules). It has no Angular Router — navigation is anchor-based (`#section-id`).

**Data layer:** All portfolio content lives in `src/app/core/data/portfolio.data.ts` as readonly typed constants (`EXPERIENCES`, `SKILL_GROUPS`, `PROJECTS`, `EDUCATION`, `CERTIFICATES`, `NAV_LINKS`). To update site content, edit only this file.

**Feature sections:** Each section of the page is a standalone component under `src/app/features/` (hero, about, experience, skills, projects, education, contact). They receive data via `@Input()` from the root component.

**Root component** (`src/app/app.ts`): Uses `OnPush` change detection. Imports all feature components and the nav, passes data down as inputs.

**Shared:** `src/app/shared/components/nav/` contains the navigation bar.

## Key Constraints

- **TypeScript strict mode** is enabled — all types must be explicit, no implicit `any`.
- **Style budget:** Angular enforces a 4 kB per-component CSS limit and 500 kB initial bundle limit. Keep styles lean.
- **SCSS:** Each component has its own `.component.scss`. Global tokens/resets go in `src/styles.scss`.
- **Prettier config** (`.prettierrc` or `prettier.json`): 100-char line width, single quotes, Angular HTML parser.
- **Deployment target:** Vercel serves `dist/portfolio/browser/` with a catch-all rewrite to `index.html`.
- **No test scaffolding by default:** `angular.json` sets `skipTests: true` for `ng generate component`.
