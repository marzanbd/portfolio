# Marzan — Portfolio

Personal portfolio of **Md Abdullah Al Marzan**, System Integration & Cloud DevOps Engineer and Full-Stack Developer.

Monochrome, space-themed single-page site inspired by Vercel and xAI.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the build
```

> On Windows PowerShell, use `npm.cmd` if script execution is disabled.

## Project Structure

```text
public/              static assets (portrait)
src/
  components/        page sections & UI components
  data/              portfolioData.ts — all site content
  types/             TypeScript types
  App.tsx            page layout
  index.css          global styles
```

## Editing Content

All text (bio, skills, experience, projects, contact links) lives in
[`src/data/portfolioData.ts`](src/data/portfolioData.ts). Update it there — no need to touch components.

## Features

- Interactive starfield background
- Scroll-reveal portrait
- Animated architecture diagrams for each project
- `Ctrl + K` command terminal
- Live UTC+6 clock and one-click copy for contact details

---

© 2026 Md Abdullah Al Marzan. All rights reserved.
