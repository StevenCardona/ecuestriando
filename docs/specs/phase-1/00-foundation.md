# Spec — Foundation (bootstrap)

**Unidad:** 0 · **Ruta:** — (no es página de marketing)  
**Depende de:** docs aprobados (KB + DESIGN + architecture)  
**Gate:** app local arranca; shell navegable en mobile (Header · placeholder body · ContactLocation · Footer).

---

## Objetivo

Levantar el proyecto Next.js (App Router) + TypeScript + Tailwind + shadcn/ui según [`architecture.md`](../../context/phase-1/architecture.md), con tokens del design system, layout compartido, SEO base y UI compartida. **Sin** contenido de páginas de marketing aún (eso empieza en `01-home`).

---

## Stack (recordatorio)

| Capa | Elección |
| --- | --- |
| App | Next.js App Router + TypeScript strict |
| UI | Tailwind + shadcn/ui + Lucide |
| Estado URL | nuqs (cuando haga falta) |
| Data client | TanStack Query (fase 1: estático / KB) |
| CMS | Sanity — **fase 2** (ruta `/studio` puede quedar stub o ausente) |

---

## Entregables

### 1. Proyecto `web/`

Estructura mínima alineada a architecture. **Smart/dumb:** ruta delgada en `app/` → `features/*/app` (smart) → `features/*/components` o `shared/components/sections` (dumb) → `shared/components/ui`.

```text
web/src/
  app/(site)/layout.tsx            # SiteShell
  app/(site)/page.tsx              # Home (tras 01-home) o placeholder
  features/layout/                 # SiteShell, Header, Footer, ContactLocation, MobileNav, BrandLockup
  features/home/                   # smart app/ + data/ (desde 01-home)
  shared/components/ui/            # Button, Dialog/Sheet, Skeleton, Accordion, …
  shared/components/sections/      # catálogo reutilizable (PageHero, ProgramGrid, …)
  shared/components/               # SafeImage, PageLoader, brand-icons
  shared/config/site.ts            # siteUrl, WhatsApp helpers, navItems
  shared/lib/                      # cn, react-query, utils
```

Rutas públicas pueden existir como stubs vacíos; el gate es **shell + navegación**, no contenido completo.

### 2. Tokens y tipografía

Mapear [`DESIGN.md`](../../design/DESIGN.md):

- Colores: primary `#F57C00`, hover `#E65100`, secondary `#1B1B1B`, cream `#FFFAF1`, peach `#F6E7D5`, surfaces white/peach.
- Fonts: Playfair Display · Montserrat · Inter (cargar con `next/font` o equivalente).
- Radios / spacing del DS.
- Clases utilitarias consistentes; **no** hardcodear hex sueltos en features si ya hay token.

### 3. `site.ts` / nav

```text
navItems (label ES → href EN):
  Inicio → /
  Escuela → /school
  Equinoterapia → /equinotherapy
  Nosotros → /about
  Eventos → /events
  Contacto → /contact
```

WhatsApp: `322 952 2069`. Helper de URL `wa.me` + mensaje prellenado `[por confirmar]`.  
CTA header label: **Agenda tu clase**.

Correo: `Ecuestriando@gmail.com`.  
Dirección UI: `km 1 vía a Pradera, Palmira, Valle del Cauca`.

### 4. Header

- BrandLockup (logo [`docs/design/assets/logo.jpg`](../../design/assets/logo.jpg) o asset exportado).
- Desktop: nav + CTA Primary.
- Mobile: hamburger + drawer (Dialog/Sheet compartido); tap targets ≥ ~44px.
- Sticky opcional con elevation Level 3 del DS.

### 5. ContactLocation (todas las públicas)

| Pieza | Contenido |
| --- | --- |
| Canales | Dirección KB, teléfono/WhatsApp, correo — con iconos |
| CTA | Agenda / WhatsApp |
| Mapa | Enlace “Ver en Google Maps” (query dirección); iframe solo si hay `mapEmbedUrl` |
| Formulario | **No** — el shell no incluye mailto form |

Mismo componente en todas las páginas; estilo banda foto tipo design system (“Hablemos” / **Encuéntranos**).

### 6. Footer

- Fondo `#1B1B1B`, texto cream.
- Lockup + slogan **Transformando vidas**.
- Nav (mismos ítems).
- Teléfono, correo, dirección.
- Redes: ocultar o “próximamente” hasta URLs `[por confirmar]`.

### 7. Shared UI

- Button (Primary / Secondary) según DS.
- Dialog (drawer mobile, video, etc.).
- Skeleton (estructura genérica de sección).
- SafeImage (lazy + aspect).
- PageLoader: caballo o motion ecuestre ligero CSS/SVG; no bloquear LCP.

### 8. SEO base

- `lang="es-CO"` en `html`.
- `metadataBase` + defaults (title template tipo `%s | Ecuestriando`).
- `sitemap.ts`, `robots.ts`.
- Placeholder metadata en home stub.

### 9. Página loader / providers

- Providers: React Query (+ nuqs si aplica).
- PageLoader cableado a navegación sin assets pesados.

---

## Fuera de alcance de esta unidad

- Contenido real de Home / School / … (specs `01`–`06`).
- Sanity Studio.
- Inventar embed de mapa, reseñas o cifras.

---

## Criterios de aceptación

- [ ] `web` corre en local
- [ ] En mobile: abrir drawer, ver todos los nav items, CTA WhatsApp visible
- [ ] ContactLocation y Footer visibles bajo un body placeholder
- [ ] Tokens y Button compartido en uso (sin one-off colors)
- [ ] Un solo `h1` en el stub (o ninguno hasta Home; si stub, texto mínimo honesto)
- [ ] Sin precios ni fechas inventadas en el shell
