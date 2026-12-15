# Guided Frontend — Design Decision

**Surface:** `website` (portfolio)

**Design direction (Human Design Support)**  
Match the Magic UI open-source portfolio at https://portfolio-magicui.vercel.app/ (source: dillionverma/portfolio). Do not invent a new visual language. Restate and implement that reference with Marcx’s real content.

## Layout regions

1. **Shell** — `max-w-2xl mx-auto`, vertical stack (`gap-14`), top flickering-grid fade, bottom padding for dock.
2. **Hero** — “Hi, I'm Marcx” + short tagline; circular avatar (GitHub) on the right (stacks above on mobile).
3. **About** — `h2` + muted prose from bio.
4. **Work Experience** — accordion rows: logo circle, company, title, dates; expandable description.
5. **Education** — school row with logo placeholder, degree, dates (AMA / AMACC Cavite, BS AI, 1st year).
6. **Skills** — wrapped badge cloud (name only; icons optional if already available).
7. **Projects** — centered “My Projects” pill + title + 2-col card grid with screenshot, tech badges; private → no fake links.
8. **Contact** — bordered card + “Get in Touch”; GitHub-only CTA (no invented email/Twitter).
9. **Dock** — fixed bottom floating dock: Home + GitHub + Theme toggle; tooltips; magnification.

## Type / color / spacing

- Geist (already in project) for sans; tracking-tighter on hero.
- Semantic shadcn tokens (`background`, `foreground`, `muted-foreground`, `primary`, `border`, `card`).
- Narrow column rhythm: section `gap-y-4` / `gap-y-6` / `gap-y-8` as in the template.
- No wide dashboard, no top sticky header bar, no category tabs as primary nav.

## Motion

- BlurFade stagger (`BLUR_FADE_DELAY = 0.04`).
- Dock icon magnification on hover.
- Theme toggle via class on `html`.
- `prefers-reduced-motion`: content visible without relying on blur alone (keep opacity transitions short).

## Accessibility

- Semantic sections + headings.
- Dock icons have tooltips and `sr-only` / accessible names.
- Accordion keyboard operable (existing shadcn accordion).
- Avatar has alt text; contrast via semantic tokens.

## Non-goals for this design

- Blog, hackathons timeline, LinkedIn/X/YouTube icons without real URLs.
- Next.js App Router / SSR.
- Invented contact email or employer logos beyond a simple initial/placeholder.

## Done when

- Desktop and mobile, light and dark, read as the Magic UI portfolio structure.
- Content is Marcx-only.
- Static build still deploys via existing Pages workflow.

**Next skill:** `guided-plan` → then `guided-coding` (owner requested full flow in one turn).

EVIDENCE: reference page + `/tmp/magicui-portfolio/src/app/{page,layout}.tsx` + section components -> PASS (structure mapped)
