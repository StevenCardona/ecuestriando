# Phase 1 — Progress

Last updated: 2026-11-28

This board tracks docs readiness and build units.

## Docs

| Item | Status |
| --- | --- |
| Design assets renamed (`logo.jpg`, `design-system.png`) | Done |
| [`DESIGN.md`](../../design/DESIGN.md) | Done |
| Knowledge base [`ecuestriando.md`](../knowledge-base/ecuestriando.md) | Done |
| Phase-1 context (overview, architecture, workflow, build-plan, progress) | Done |
| Phase-2 overview | Done |
| Specs index [`../../specs/README.md`](../../specs/README.md) + [`../../specs/AGENTS.md`](../../specs/AGENTS.md) | Done |
| Component catalog [`../../specs/phase-1/components.md`](../../specs/phase-1/components.md) | Done |
| Page specs `00`–`06` under [`../../specs/phase-1/`](../../specs/phase-1/) | Done |
| Root [`AGENTS.md`](../../../AGENTS.md) | Done |

## Build units

| Unit | Spec | Status |
| --- | --- | --- |
| Foundation | [`00-foundation.md`](../../specs/phase-1/00-foundation.md) | Done |
| Home | [`01-home.md`](../../specs/phase-1/01-home.md) | Done |
| School | [`02-school.md`](../../specs/phase-1/02-school.md) | Done |
| Equinotherapy | [`03-equinotherapy.md`](../../specs/phase-1/03-equinotherapy.md) | Done |
| About | [`04-about.md`](../../specs/phase-1/04-about.md) | Done |
| Contact | [`05-contact.md`](../../specs/phase-1/05-contact.md) | Done |
| Events | [`06-events.md`](../../specs/phase-1/06-events.md) | Done |

## Notes

- `web/` boots with SiteShell (Header · body · ContactLocation sin form · Footer).
- Home alineado al design system: Hero + QuickLinksStrip + Gallery + StatsBand (avales) + ProgramGrid overlay + FAQ; fotos reales en `public/images`.
- School: Hero (Google 4,6/67) · ClassSession KB · Gallery · Caballos · Reseñas · Profesores · Precios · FAQ (ausencias). Sin CtaBand ni otros programas.
- Home: ReviewList antes del FAQ; anclas estimulación/edad/monta → WhatsApp.
- Equinotherapy: Hero + highlights · Editorial `gallery` (WhatsAppCta verde, Llegar/Conectar/Crecer) · Para quién · Gallery · Reviews+video · FAQ. Marquee ReviewList sin huecos.
- Events: Hero (3 highlights, sin CTAs) + EventList (11 demos, 8 visibles, Ver todos con carga fake; Escríbenos solo en próximos; pasados atenuados). Sin CtaBand ni `/events/[slug]`.
- About: Hero · Quiénes somos (2 párrafos + bullets) · PillarMoments · AvalesStrip + cifras · ReviewList.
- Contact: Hero compact · ContactChannels · FAQ corto · shell ContactLocation (`#ubicacion`).
- Footer Contacto: iconos MapPin / Phone / Mail; labels sin h2.
- SEO/perf: `buildPageMetadata` (canonical/OG/twitter), Organization+FAQ JSON-LD, opengraph-image, AVIF/WebP, un solo LCP priority (sin FullPageLoader), dynamic below-fold, marquee DOM reducido.
- ContactLocation CTA: **Chatea con nosotros** (consulta general). Equino: WhatsApp solo en hero; ceja del banner quitada.
- Shared: PageHero degradado L→R; `SectionEyebrow` (línea + ceja); EditorialSplit `imagePosition`; AvalesStrip; MediaGallery mobile 1 tile/fila; favicon `logo.ico`; tonos opcionales cream/peach en secciones.
- Visual: tokens DS, gradiente cream/peach, nav activa naranja, pills.
