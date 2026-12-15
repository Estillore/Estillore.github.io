# Implementation Plan: Magic UI Portfolio Redesign

## Overview

Redesign Estillore.github.io to closely match the Magic UI portfolio template (https://portfolio-magicui.vercel.app/), as a static Vite + React + Tailwind + shadcn + Magic UI site that continues to deploy via the existing GitHub Pages workflow. Content stays limited to Marcx Estillore’s real bio, experience, projects, skills, and the stated education fact.

## Requirements

- Single centered narrow column (`max-w-2xl`)
- Hero with greeting, tagline, avatar
- About, Work (expandable), Education, Skills cloud, Projects cards, Contact
- Floating bottom Dock with tooltips + theme toggle
- BlurFade staggered entrances; light mode only
- Static export only; Pages deploy unchanged
- No invented employers, dates, metrics, emails, or socials (GitHub only)

## Non-goals

- Dark mode / theme toggle (owner: light-only)


- Blog / hackathons sections from the template
- Next.js server features
- New contact channels beyond GitHub

## Architecture Changes

- **Subtract first:** remove wide-layout sections (`site-header`, tabbed projects shell, full-bleed banner hero, shine-border cards as primary chrome).
- **Add:** template-shaped page shell, Dock navbar, work accordion, education row, contact card, resume-style data module.
- Keep Vite SPA; port patterns from dillionverma/portfolio into React components (no App Router).

## Implementation Steps

### Phase 1: Subtract and reshape data

1. **Resume data** (`src/data/resume.ts`)
   - Action: Replace wide portfolio data shape with template-like `DATA` (name, description, summary, avatar, work, education, skills, projects, navbar, contact.social.GitHub only).
   - Why: One source of truth matching the reference structure.
   - Risk: Low

2. **Delete unused wide-layout components**
   - Action: Remove or stop importing `site-header`, old hero/banner-centric layout, tabbed projects, footer as primary chrome.
   - Why: Subtract before add.
   - Risk: Low

### Phase 2: Shell + Magic UI primitives

3. **Dock + FlickeringGrid + BlurFadeText + Tooltip**
   - Action: Add Magic UI dock / flickering-grid (from template or `@magicui`), blur-fade-text, tooltip provider; mode toggle for dock.
   - Why: Reference chrome.
   - Risk: Medium (motion deps)

4. **App shell**
   - Action: `max-w-2xl` column, top grid fade, bottom dock, `pb-24`.
   - Why: Visual parity with layout.tsx of the template.
   - Risk: Low

### Phase 3: Sections

5. **Hero, About, Work, Education, Skills, Projects, Contact**
   - Action: Implement section components mirroring template page.tsx / work-section / projects-section / contact-section with Marcx content.
   - Why: Structure match.
   - Risk: Low–Medium (private projects → no fake hrefs)

### Phase 4: Verify

6. **Build + preview + screenshots**
   - Action: `npm run build`, local preview, desktop/mobile × light/dark screenshots.
   - Why: Prove it works.
   - Risk: Low

7. **PR (do not merge)**
   - Action: Push branch, open PR with plan link and parity notes.
   - Risk: Low

## Testing Strategy

- Production build (`tsc -b && vite build`) must pass
- Local preview smoke: hero, accordion expand, dock theme toggle, projects images load
- Visual: desktop + mobile, light + dark screenshots vs reference structure
- Content audit: no invented fields

## Risks & Mitigations

- **Risk:** Template Next.js APIs leak into static build  
  - Mitigation: Use `<a>`, client theme class, no server components
- **Risk:** Content invention while filling template slots  
  - Mitigation: Empty slots stay empty; Contact uses GitHub only
- **Risk:** Visual drift from reference  
  - Mitigation: Side-by-side screenshots; guided-verify against layout regions list

## Success Criteria

- [ ] Layout matches reference regions listed in `docs/guided-frontend-design.md`
- [ ] Content is Marcx-only (+ education fact provided by owner)
- [ ] `npm run build` green
- [ ] Screenshots captured (desktop/mobile × light/dark)
- [ ] PR open, not merged; plan linked

## Skills applied

- guided-frontend, guided-plan → (then) guided-coding, guided-review, guided-verify
- pstack: poteto-mode, subtract-before-you-add, prove-it-works, minimize-reader-load, experience-first, sequence-verifiable-units, redesign-from-first-principles (layout as if Magic UI-shaped from day one)
