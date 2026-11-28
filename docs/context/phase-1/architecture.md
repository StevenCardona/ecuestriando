# Phase 1 — Architecture

Why and how the phase-1 app will be structured. Delivery order lives in [`build-plan.md`](build-plan.md). Page and section specs: [`../../specs/phase-1/`](../../specs/phase-1/).

Pattern mirror: Asdeoccidente (Next.js App Router, feature folders, shared site shell).

---

## Stack

| Layer | Choice | Role |
| --- | --- | --- |
| App | Next.js (App Router) + TypeScript (strict) | Routes, SSR/SSG, SEO |
| UI | Tailwind CSS + shadcn/ui + Lucide | Design-system components, icons |
| Brand icons | Shared SVGs (WhatsApp, Instagram, etc. as needed) | Social marks |
| Data fetching | TanStack React Query | Client reads (phase 1: static/KB-backed; phase 2: Sanity) |
| URL state | nuqs | Typed search params when needed |
| Client UI state | Zustand | Only if a small global UI need appears; prefer local state |
| CMS | Sanity (Studio at `/studio`) | **Phase 2** — not required to ship phase-1 maqueta |
| Hosting (later) | Vercel | Deploy + previews |

No separate custom backend in phase 1 beyond Next route handlers. Chatbot and payments are out of scope.

---

## Language rules

| Layer | Language |
| --- | --- |
| File names, components, hooks, models, utils, API keys in code | English |
| URL paths | English (`/school`, `/equinotherapy`, `/about`, …) |
| Folder names under `docs/` and `web/` | English |
| User-visible copy, `lang` on pages | Spanish (`es-CO`) |
| Knowledge base | Spanish |

---

## Routes

| UI label (ES) | Path | Notes |
| --- | --- | --- |
| Inicio | `/` | Home |
| Escuela | `/school` | Chalanería / caballo de paso, fees, method |
| Equinoterapia | `/equinotherapy` | Therapy program |
| Nosotros | `/about` | About |
| Contacto | `/contact` | Dedicated contact page |
| Eventos | `/events` | List |
| Evento (detalle) | `/events/[slug]` | When event detail is needed |
| Studio | `/studio` | Phase 2 |

Public routes use English paths only. Do not add Spanish path aliases unless a later SEO migration explicitly requires redirects.

---

## Folder structure (planned `web/`)

```text
web/
  src/
    app/
      layout.tsx                 # html lang, fonts, providers
      (site)/
        layout.tsx               # SiteShell
        page.tsx                 # Home
        school/page.tsx
        equinotherapy/page.tsx
        about/page.tsx
        contact/page.tsx
        events/
          page.tsx
          [slug]/page.tsx
      studio/[[...tool]]/        # Phase 2
    features/
      home/
      school/
      equinotherapy/
      about/
      contact/
      events/
      layout/                    # SiteShell, Header, Footer, ContactLocation, MobileNav, BrandLockup
      site/                      # site settings helpers (phase 2 from Sanity)
    shared/
      components/ui/             # Button, Dialog, Skeleton, …
      components/                # SafeImage, brand-icons, PageLoader, …
      lib/                       # react-query, utils, image helpers
      config/site.ts             # siteUrl, WhatsApp helpers, navItems
```

**Flow:** light route in `app/` → feature `app/` (smart) → feature `components/` (dumb) → `shared/components/ui`.

---

## Shared layout

Every public page (`SiteShell`):

1. **Header** — BrandLockup; desktop `navItems`; mobile hamburger + drawer; WhatsApp / “Agenda tu clase” CTA
2. **Body** — feature content only
3. **ContactLocation** — channels + WhatsApp + Maps link (same on all pages; no mailto form)
4. **Footer** — lockup, nav, address, phone, email, socials, slogan

### Shared UI patterns

- **`PageHero`** — full-bleed LCP banner (`next/image` priority)
- **`SafeImage`** — below-fold lazy images with reserved aspect boxes
- Skeletons matching final layout
- **`PageLoader`** — branded loader (horse moving side-to-side or equivalent light CSS/SVG motion) while navigation/content loads; must stay lightweight

---

## Design system

Source: [`../../design/DESIGN.md`](../../design/DESIGN.md) and [`../../design/design-system.png`](../../design/design-system.png).

- Tokens: primary orange `#F57C00`, secondary `#1B1B1B`, cream `#FFFAF1`, peach `#F6E7D5`
- Type: Playfair Display (display) · Montserrat (UI) · Inter (body)
- Same Button / Dialog / Skeleton everywhere
- Lucide for UI icons; brand marks via shared brand-icons

---

## Content policy by phase

| Phase | Content source |
| --- | --- |
| 1 (maqueta) | Knowledge base + static assets; do not invent missing fees/events |
| 2 (Sanity) | Published CMS documents; empty CMS → empty/hidden UI |

---

## SEO

- `lang="es-CO"`, `metadataBase`, per-route `generateMetadata`, single `h1`
- `sitemap.ts`, `robots.ts` (disallow studio when it exists)
- JSON-LD where useful (`PageJsonLd`)
- Spanish content; English URLs

---

## Performance

- Hero image `priority`; below-fold lazy
- Stable aspect ratios (no CLS)
- Prefer static generation / server components where possible
- Avoid heavy client bundles for decorative motion
- Page loader must not delay meaningful paint with large media

---

## Naming & quality bar

- Clear English names for functions and variables
- Simple over clever; strong TypeScript; no `any` for domain models
- Congruent UI: if a shared control exists, use it
- Mobile review before desktop polish on every feature
