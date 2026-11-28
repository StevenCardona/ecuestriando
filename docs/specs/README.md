# Specs — Ecuestriando

Specs de producto para maquetar e implementar el sitio. **Fase 1 = maquetación estática** (copy y hechos desde la knowledge base). Fase 2 (Sanity) tiene overview en contexto; sus specs quedan diferidos hasta que la maqueta exista.

**No son código.** Describen páginas, orden de secciones, textos, CTAs y huecos `[por confirmar]`. La implementación vive en `web/` cuando arranque el build.

---

## Fuentes de verdad

| Tema | Documento |
| --- | --- |
| Producto, precios, contacto | [`../context/knowledge-base/ecuestriando.md`](../context/knowledge-base/ecuestriando.md) |
| Visual / tokens | [`../design/DESIGN.md`](../design/DESIGN.md) |
| Stack, rutas, carpetas | [`../context/phase-1/architecture.md`](../context/phase-1/architecture.md) |
| Orden de entrega | [`../context/phase-1/build-plan.md`](../context/phase-1/build-plan.md) |
| Contrato para agentes | [`AGENTS.md`](AGENTS.md) |
| Catálogo de secciones | [`phase-1/components.md`](phase-1/components.md) |

---

## Regla de reutilización

Las páginas **no diseñan**. Ensamblan piezas del [catálogo](phase-1/components.md).

- Misma tipografía, radios, sombras y botones del design system.
- Lo que cambia entre páginas: **texto**, **imágenes**, **orden** y, como máximo, una **variante** ya definida en el catálogo.
- Prohibido inventar un estilo distinto por página o por bloque.
- Shell fijo en todas las públicas: Header → cuerpo → ContactLocation → Footer.

---

## Cómo leer un spec de página

Cada archivo de página sigue la misma plantilla:

1. **Objetivo** y ruta (path EN / label ES)
2. **SEO** — `title`, `description`, un solo `h1`
3. **Orden de secciones** — lista numerada
4. Por sección: **id del componente**, variante, alineación, textos literales en español, CTAs, imágenes, huecos `[por confirmar]`
5. **Shell** — ContactLocation y Footer (siempre; no se redefinen por página salvo contenido de contacto de la KB)

Datos solo de la KB. Si falta un hecho: marcar `[por confirmar]` y no inventar cifras, fechas ni nombres.

---

## Mapa de rutas (fase 1)

| UI (ES) | Path | Spec |
| --- | --- | --- |
| — (bootstrap) | — | [`phase-1/00-foundation.md`](phase-1/00-foundation.md) |
| Inicio | `/` | [`phase-1/01-home.md`](phase-1/01-home.md) |
| Escuela | `/school` | [`phase-1/02-school.md`](phase-1/02-school.md) |
| Equinoterapia | `/equinotherapy` | [`phase-1/03-equinotherapy.md`](phase-1/03-equinotherapy.md) |
| Nosotros | `/about` | [`phase-1/04-about.md`](phase-1/04-about.md) |
| Contacto | `/contact` | [`phase-1/05-contact.md`](phase-1/05-contact.md) |
| Eventos | `/events` (+ `/events/[slug]`) | [`phase-1/06-events.md`](phase-1/06-events.md) |

Nav labels (ES) ↔ paths (EN): Inicio `/` · Escuela `/school` · Equinoterapia `/equinotherapy` · Nosotros `/about` · Eventos `/events` · Contacto `/contact`.

---

## Orden de implementación

Seguir [`build-plan.md`](../context/phase-1/build-plan.md): foundation → home → school → equinotherapy → about → contact → events. No abrir la siguiente unidad hasta cumplir el gate de la anterior.
