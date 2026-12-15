# AGENTS.md

## Guided

- Framework: Vite 8 + React 19 + TypeScript + Tailwind 4 + shadcn/ui (radix-nova) + Magic UI. Source of standards: Magic UI portfolio template (https://github.com/dillionverma/portfolio) + existing project components.
- ui.surface: website — portfolio redesign to match https://portfolio-magicui.vercel.app/
- Design direction: single centered `max-w-2xl` column; hero greeting + avatar; About; expandable Work; Education; Skills badge cloud; Projects cards; Contact card; floating Dock nav (Home + GitHub only); BlurFade stagger; light mode only (no dark theme / toggle).
- Structure: keep Vite static SPA (not Next.js). Port template patterns, not the App Router or blog/hackathons.
- Content invariant: only Marcx Estillore facts from profile README / existing site / owner-provided logos. No invented employers, dates, emails, or socials beyond GitHub. Work: Acute Dialysis Care (Software Engineer, 2+ years); Costmed Pharmacy and Velamart client projects. Education: AMA BS AI (1st year, second degree); Baste BSIT (Graduated). Logos in `public/logos/` with white rounded `object-contain` avatars. Avatar: GitHub `u/70312672`.
- Plan file: overwrite `docs/plans/current.json` only for Plan IR. Human-readable plan: `docs/plans/magicui-portfolio-redesign.md`.
- Gotcha: template uses Next.js `Link` / `react-markdown` / next-themes; adapt to `<a>`, plain text/markdown-lite, and class-based theme toggle for static Pages deploy.
- Deploy: existing `.github/workflows/deploy.yml` → GitHub Pages at root (`base: "/"`).
- Verify 2026-12-15: npm run build PASS; preview screenshots desktop/mobile light/dark captured; PR opened (do not merge).
