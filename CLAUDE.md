# My Blog — Snowbow Personal Blog

## Project Overview
A personal blog with a brutal-cute design aesthetic. 
Built with Next.js 15 (App Router), Tailwind CSS v4, TypeScript.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4 + custom brutal design tokens
- **Language:** TypeScript (strict)
- **Components:** Custom component library (BrutalButton, BrutalCard, ChatWidget, etc.)
- **Deployment:** Docker (docker-compose.yml provided)

## Design Language — "Brutal Cute"
- **Primary colors:** `#FFD93D` (yellow), `#6BCB77` (green), `#FF6B6B` (red), `#4D96FF` (blue)
- **Background:** `#FFF8E7` (warm cream)
- **Font:** Geist Mono (code-like feel)
- **Borders:** Thick black borders (3-4px) on all elements
- **Shadows:** Hard box-shadows (no blur), offset 4-6px
- **Border radius:** Intentionally uneven (e.g., `rounded-[14px_4px_14px_4px]`)
- **Hover:** Scale up + deeper shadow + color shift
- **Animations:** Bouncy, playful feel
- **Tone:** Fun, informal, creative

## File Structure
```
src/
├── app/
│   ├── page.tsx              # Home page (start page)
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles + Tailwind
│   ├── about/page.tsx        # About page
│   ├── blog/
│   │   ├── page.tsx          # Blog listing
│   │   └── [id]/page.tsx     # Blog detail
│   ├── dashboard/page.tsx    # Creator dashboard
│   └── editor/page.tsx       # Content editor
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Site footer
│   ├── BrutalButton.tsx      # Styled button component
│   ├── BrutalCard.tsx        # Card component
│   ├── ChatWidget.tsx        # Chat/feedback widget
│   ├── BrutalInput.tsx        # Styled input component
│   ├── PillTag.tsx           # Tag/category pills
│   └── Toast.tsx             # Toast notifications
└── lib/
    └── blog-data.ts          # Blog post data store
```

## Design References
- `/mnt/c/Users/29677/Desktop/Try_Something/My Blog/Raw Material/` — UI references (icons, layouts, pages)
- `/mnt/c/Users/29677/Desktop/Try_Something/My Blog/stitch_silly_doodle_personal_blog/` — HTML mockups with screenshots

## Key Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `docker-compose up` — Run in Docker

## Code Standards
- TypeScript strict mode
- Components use `"use client"` when they need interactivity
- All styling via Tailwind classes (no CSS modules)
- Maintain the brutal-cute aesthetic consistently
- Chinese-friendly (support both EN/ZH content)

## Current State
- Core layout and navigation working
- Blog listing and detail pages functional
- Dashboard and editor pages exist but may be incomplete
- ChatWidget and Toast components present
- Design system (BrutalButton, BrutalCard, PillTag) established

## Goals
- Polish all pages to match the brutal-cute aesthetic
- Ensure responsive design (mobile-first)
- Add smooth animations and micro-interactions
- Complete any incomplete pages (dashboard, editor)
- Make it production-ready
