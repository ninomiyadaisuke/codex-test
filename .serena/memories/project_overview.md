# Project Overview

## Purpose
Codex landing site implemented with Next.js 14 and Tailwind CSS showcasing Codex AI collaboration features in Japanese.

## Architecture
- Next.js App Router located under `app/` with shared UI in `components/`.
- Static assets live in `public/`.
- Tailwind configuration in `tailwind.config.js`; PostCSS pipeline in `postcss.config.js`.
- Serena metadata stored under `.serena/`.
- Node dependencies vendored in `node_modules/`. No custom CLI or harness modules are present in this workspace snapshot.

## Entry Points
- `app/page.tsx`: main landing page content and sections.
- `app/layout.tsx`: global layout wrapper.
- `components/reveal.tsx`: shared animation component.

## Dependencies
- React 18, Next.js 14, Tailwind CSS 3, TypeScript 5, ESLint with Next config.
