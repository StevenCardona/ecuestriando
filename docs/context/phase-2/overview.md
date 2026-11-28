# Phase 2 — Overview

**Expected outcome:** migrate the phase-1 static maqueta so page copy, images, and site identity are **editable in Sanity** and rendered dynamically on the Next.js site.

**Studio:** embedded at `/studio` (same deploy pattern as Asdeoccidente), authenticated project members only.

## In scope (high level)

- Sanity project + schemas aligned to pages: `siteSettings`, `home`, `school`, `equinotherapy`, `about`, `contact`, `events` / `event`
- Replace static KB-only runtime content with published CMS documents
- Image pipeline via Sanity CDN + existing `SafeImage` / hero patterns
- Keep English routes/code; Spanish content authored in Studio

## Out of scope unless later requested

- Chatbot
- Payments
- Extra marketing pages beyond the locked route set

## Specs

Detail specs under [`../../specs/phase-2/`](../../specs/phase-2/) are **deferred** until phase-1 maqueta build is underway. Phase-1 page specs (already written): [`../../specs/phase-1/`](../../specs/phase-1/).

## Dependency

Phase 2 starts after phase-1 pages exist as a coherent maqueta (shared shell + routes + SEO/performance baseline).
