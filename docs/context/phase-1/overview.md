# Phase 1 — Overview

Build the public web app for Ecuestriando: **mobile-first**, **SEO-first**, **performance-first**. Warm, human, easy to use on a phone.

**Domain:** [`../knowledge-base/ecuestriando.md`](../knowledge-base/ecuestriando.md)  
**Design:** [`../../design/DESIGN.md`](../../design/DESIGN.md)  
**Specs:** [`../../specs/phase-1/`](../../specs/phase-1/) · [`../../specs/README.md`](../../specs/README.md) · [`../../specs/AGENTS.md`](../../specs/AGENTS.md)  
**Architecture:** [`architecture.md`](architecture.md) · **Build plan:** [`build-plan.md`](build-plan.md) · **Progress:** [`progress.md`](progress.md)

---

## Goal

A fast Next.js site for Club Deportivo Ecuestriando (Palmira). Clear paths to WhatsApp and contact. Phase 1 ships a **static maqueta** using copy and facts from the knowledge base. Phase 2 moves content and images to Sanity.

## In scope (when build starts)

| Piece | Path (UI label ES) | Status |
| --- | --- | --- |
| Project bootstrap (packages, tokens, layout shell) | — | Not started |
| Home | `/` (Inicio) | Not started |
| School | `/school` (Escuela) | Not started |
| Equinotherapy | `/equinotherapy` (Equinoterapia) | Not started |
| About | `/about` (Nosotros) | Not started |
| Contact | `/contact` (Contacto) | Not started |
| Events | `/events` (+ `/events/[slug]` when needed) (Eventos) | Not started |

Shared on every public page: **Header** · page body · **ContactLocation** (channels + WhatsApp + Maps; no mailto form) · **Footer**. Mobile: hamburger drawer.

## Out of scope for phase 1

| Item | Notes |
| --- | --- |
| Sanity CMS | Phase 2 |
| Chatbot / payments | Not planned |
| Sanity / phase-2 content | See phase-2 overview |

## Product principles

1. **Mobile-first** — calm, human, readable on a phone; large tap targets
2. **SEO** — one `h1` per page, metadata, sitemap, robots, Spanish content, English URLs
3. **Performance** — fast LCP, lazy below-fold media, skeletons, branded page loader (horse motion concept)
4. **One design system** — tokens and components from [`DESIGN.md`](../../design/DESIGN.md); shared Button / Dialog / Skeleton
5. **English routes & code** — Spanish only for user-facing copy and the knowledge base
6. **Honest data** — prices and facts only from the KB; mark gaps `[por confirmar]`

## Success (phase 1 build, later)

- Foundation boots locally with navigable shell
- All six page areas reachable on mobile without friction
- WhatsApp / contact CTAs clear on Home and School
- SEO baseline (metadata, sitemap, robots) in place
- No invented fees or event dates on anything shown publicly
