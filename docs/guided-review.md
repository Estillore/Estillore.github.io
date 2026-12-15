# Guided Review — Magic UI redesign

Blast radius: page shell + sections under `src/` (see `docs/plans/current.json`).

## Findings

### Fixed

- Removed wave emoji from hero greeting (project anti-emoji bias; template optional).
- Dropped Outfit font; Geist-only to match reference and subtract unused face.
- Content audit: contact socials = GitHub only; work/education/projects from README + owner education fact; no invented email.

### Medium / follow-up (accepted)

- Work dates show `2+ years – Present` because no calendar start date exists in the README (not invented).
- Education has no school logo URL; muted circle placeholder matches template empty-logo fallback.
- Skill badges are text-only (no per-skill SVG icons) — acceptable; avoids inventing icon assets.
- Blog / hackathons omitted by design.

### Low

- Accordion chevron styling may differ slightly from the template’s custom hover chevrons due to shadcn nova AccordionTrigger icons.
- Dock magnification API is Magic UI registry `Dock`/`DockIcon` (equivalent behavior to template).

## Content invariant check

| Field | Source | OK |
|-------|--------|----|
| Bio / about | profile README | yes |
| Employer / role / tenure | profile README | yes |
| Projects + tech + screenshots | README + `public/assets` | yes |
| Skills | README Languages & Tools | yes |
| Education | owner message | yes |
| Avatar | GitHub u/70312672 | yes |
| Social | GitHub only | yes |

EVIDENCE: manual content audit + `npm run build` -> PASS

**Next skill:** `guided-verify`
