# Phase 1 — Build plan

Sequence only. Detail lives in specs under [`../../specs/phase-1/`](../../specs/phase-1/).

## Order

1. **Foundation** — [`00-foundation.md`](../../specs/phase-1/00-foundation.md)  
   App boots, tokens from [`DESIGN.md`](../../design/DESIGN.md), layout shell (Header · ContactLocation · Footer), SEO base, shared UI, page loader shell.  
   **Gate:** local run + navigable shell on mobile.

2. **Home** `/` — [`01-home.md`](../../specs/phase-1/01-home.md)  
   Depends on foundation.  
   **Gate:** mobile hero → CTAs (WhatsApp / school); sections match spec; LCP image priority.

3. **School** `/school` — [`02-school.md`](../../specs/phase-1/02-school.md)  
   Method Lupe, programs summary, fees from KB, schedules/policies.  
   **Gate:** clear path to agenda class; no invented fees.

4. **Equinotherapy** `/equinotherapy` — [`03-equinotherapy.md`](../../specs/phase-1/03-equinotherapy.md)  
   Therapy program page.  
   **Gate:** honest empty/`[por confirmar]` areas until KB filled; strong mobile readability.

5. **About** `/about` — [`04-about.md`](../../specs/phase-1/04-about.md)  
   Nosotros: story, pillars, team when available.

6. **Contact** `/contact` — [`05-contact.md`](../../specs/phase-1/05-contact.md)  
   Dedicated contact experience; still keep shared ContactLocation on all pages.

7. **Events** `/events` (+ `[slug]` when needed) — [`06-events.md`](../../specs/phase-1/06-events.md)  
   List (and detail) without inventing dates; hide empty states cleanly.

## Gates (every feature)

- Mobile-first review before desktop polish
- Skeletons on load
- Same shared Button / Dialog / layout chrome
- Copy and numbers match knowledge base or marked `[por confirmar]`
- SEO metadata present (title, description, single `h1`)
- Performance: no layout shift on images; lazy below-fold; loader stays light

## After phase-1 pages

- Phase 2: Sanity content + images
- DNS / Search Console / analytics at launch
- Admin training on Studio (phase 2)
