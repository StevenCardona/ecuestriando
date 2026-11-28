# Phase 1 — Workflow

How humans and agents work through phase-1 docs and code.

## Before any change

1. Read [`overview.md`](overview.md) → [`architecture.md`](architecture.md) → this file → the **open spec** (when specs exist) → [`progress.md`](progress.md)
2. Domain facts only from [`../knowledge-base/ecuestriando.md`](../knowledge-base/ecuestriando.md). Do not invent prices, dates, or names.
3. Visual rules from [`../../design/DESIGN.md`](../../design/DESIGN.md). Prefer warm, human, mobile-calm over “AI landing” tropes.
4. Keep routes, folders, and code identifiers in **English**; Spanish only in user-facing copy.

## Spec discipline

- Specs live under [`../../specs/phase-1/`](../../specs/phase-1/); index and agent contract: [`../../specs/README.md`](../../specs/README.md), [`../../specs/AGENTS.md`](../../specs/AGENTS.md)
- One spec file = one delivery unit (`00-foundation` → `01-home` → `02-school` → …)
- Do not start the next feature until the previous gate in [`build-plan.md`](build-plan.md) is met
- Update [`progress.md`](progress.md) when a unit closes or status changes
- Keep docs congruent with the running app: describe what exists, mark placeholders honestly
- Assemble pages from [`../../specs/phase-1/components.md`](../../specs/phase-1/components.md); do not invent per-page styles

## Current focus

**Foundation + Home shipped** in `web/` per [`../../specs/phase-1/00-foundation.md`](../../specs/phase-1/00-foundation.md) and [`../../specs/phase-1/01-home.md`](../../specs/phase-1/01-home.md).

## UI congruence checklist (when building)

- [ ] Button from `shared/components/ui` (no one-off colors)
- [ ] Modal/Dialog from shared
- [ ] Lucide for UI icons; brand marks via shared brand-icons
- [ ] Skeleton matches final layout structure
- [ ] ContactLocation + Footer unchanged across pages
- [ ] Spanish copy; English code and routes
- [ ] Mobile-first review before desktop polish
- [ ] SEO metadata present; single `h1`
- [ ] Images: priority hero, lazy below-fold, reserved space

## Coding practices

- React / Next App Router best practices; clear server vs client boundaries
- Features thin; prefer composition
- Smart feature `app/` + hooks; dumb `components/`
- Vercel guidance when deploying

