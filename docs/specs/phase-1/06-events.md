# Spec — Events (Eventos)

**Unidad:** 6 · **Rutas:** `/events` · `/events/[slug]` · **Label UI:** Eventos  
**Depende de:** [`05-contact.md`](05-contact.md)  
**Gate:** lista sin fechas inventadas; empty state limpio; detalle listo para cuando exista un evento real en KB.

---

## Objetivo

Presentar cabalgatas, encuentros ecuestres y actividades del club. En fase 1 la KB no tiene fichas concretas: la maqueta muestra **estructura + vacío honesto**. Los ejemplos del design system (cabalgata navideña, etc.) son **referencia visual**, no contenido publicable.

---

## SEO — listado `/events`

| Campo | Valor |
| --- | --- |
| `title` | Eventos · Ecuestriando |
| `description` | Cabalgatas y encuentros ecuestres en Club Deportivo Ecuestriando, Palmira. Próximas fechas por confirmar. |
| `h1` | Eventos ecuestres |
| `lang` | es-CO |

## SEO — detalle `/events/[slug]`

| Campo | Valor |
| --- | --- |
| `title` | `{nombre del evento} · Ecuestriando` |
| `description` | Desde ficha del evento (cuando exista) |
| `h1` | Nombre del evento |
| 404 | Si el slug no existe / no hay datos |

---

## Listado `/events` — orden de secciones

1. PageHero (`compact` o `full`)
2. EditorialSplit corto **o** párrafo de intro (preferir EditorialSplit `side` ligero / o bloque de texto con tipografía de sección — si es solo un párrafo, usar el patrón de título+body del DS sin inventar componente nuevo; si hace falta media, EditorialSplit)
3. EventList (`grid`) — empty state si no hay ítems
4. CtaBand (`dark`)
5. *(shell)* ContactLocation
6. *(shell)* Footer

---

## 1. PageHero

| Campo | Contenido |
| --- | --- |
| Ceja | Eventos |
| `h1` | Eventos ecuestres |
| Apoyo | Cabalgatas, encuentros y actividades para vivir la comunidad Ecuestriando. |
| CTA primario | **Agenda tu clase** → WhatsApp (siempre disponible) |
| CTA secundario | **Contáctanos** → `/contact` |
| Fact strip | Fechas y fichas: por confirmar |
| Imagen | Encuentro / cabalgata — `[por confirmar]` |

---

## 2. Intro

| Campo | Contenido |
| --- | --- |
| Título | Comunidad en movimiento |
| Cuerpo | En Ecuestriando organizamos y participamos en cabalgatas, encuentros ecuestres y actividades abiertas a la comunidad. Publicaremos aquí fechas y detalles cuando estén confirmados. |
| Media | Opcional `[por confirmar]` |

---

## 3. EventList

**Título:** Próximos eventos

### Empty state (fase 1 actual)

- Mensaje: **Próximos eventos por confirmar.**
- Apoyo: Síguenos escribiendo por WhatsApp al **322 952 2069** o revisa esta página más adelante.
- **No** mostrar cards de ejemplo del design system como si fueran reales.

### Cuando existan eventos en KB / fase 2

Cada **EventCard**:

| Campo | Notas |
| --- | --- |
| Fecha badge | Día + mes (dato real) |
| Imagen | Asset del evento |
| Título | Nombre |
| Ubicación | Lugar (sede u otro) |
| Link | **Ver detalles** → `/events/[slug]` |

Variante grilla oscura o cream según DS (cards del sistema; fondo de sección puede ser peach o cream, no un tema nuevo).

---

## 4. CtaBand — `dark`

| Campo | Contenido |
| --- | --- |
| Headline | ¿Quieres enterarte del próximo encuentro? |
| Apoyo | Escríbenos y te contamos lo que se viene. |
| CTA | **WhatsApp** → `322 952 2069` |

---

## Detalle `/events/[slug]` — plantilla

Solo se implementa la ruta y el layout; sin slugs inventados en build estático salvo fixtures de desarrollo **no desplegados** como contenido real.

**Orden sugerido:**

1. PageHero (`compact`) — título = nombre evento; ceja fecha/lugar
2. EditorialSplit o cuerpo largo — descripción
3. InfoFacts — fecha, hora, lugar, aforo `[por confirmar]`
4. MediaGallery (`strip`) — fotos del evento
5. CtaBand — inscripción / WhatsApp
6. ContactLocation · Footer

**Campos mínimos de ficha (para fase 2 / KB futura):**

| Campo | Requerido |
| --- | --- |
| `slug` | sí |
| `title` | sí |
| `date` | sí |
| `location` | sí |
| `summary` | sí |
| `body` | opcional |
| `image` | opcional |
| `ctaLabel` / WhatsApp | opcional |

Sin esos datos confirmados: no generar páginas públicas de ejemplo.

---

## Criterios de aceptación

- [ ] `/events` no muestra fechas ni nombres de eventos inventados
- [ ] Empty state claro y con WhatsApp
- [ ] Ruta `[slug]` preparada sin contenido falso en producción
- [ ] EventCard = componente de catálogo (cuando haya datos)
- [ ] Shell ContactLocation + Footer presentes
