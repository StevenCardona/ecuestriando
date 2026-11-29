# Spec — Equinotherapy (Equinoterapia)

**Unidad:** 3 · **Ruta:** `/equinotherapy` · **Label UI:** Equinoterapia  
**Depende de:** [`02-school.md`](02-school.md)  
**Gate:** lectura clara en mobile; huecos KB visibles como estados honestos; CTA WhatsApp fuerte.

---

## Objetivo

Página propia del programa de **terapia asistida con caballos**. Comunicar el propósito con calidez, sin inventar metodología detallada, tarifas, diagnósticos ni equipo hasta que la KB los tenga. Tono humano: vínculo, calma, llegar · conectar · crecer.

---

## SEO

| Campo | Valor |
| --- | --- |
| `title` | Equinoterapia · Ecuestriando Palmira |
| `description` | Terapia asistida con caballos en Club Deportivo Ecuestriando, Palmira. Contáctanos por WhatsApp para orientarte. |
| `h1` | Equinoterapia |
| `lang` | es-CO |

---

## Orden de secciones

1. PageHero (`full`) — WhatsApp + highlights
2. EditorialSplit (`gallery`) — ceja + copy + collage 2×2 (sin CTA; WhatsApp solo en hero)
3. InfoFacts — “Para quién” (compacto)
4. MediaGallery (`grid`)
5. ReviewList (`marquee` + video placeholder)
6. FaqList
7. *(shell)* ContactLocation
8. *(shell)* Footer

**Fuera de esta página:** CtaBand · CTA a Escuela · badges Fedequinas/Asdeoccidente.

---

## 1. PageHero — `full`

| Campo | Contenido |
| --- | --- |
| Ceja | Ninguna (la ceja vive en el EditorialSplit debajo) |
| `h1` | Equinoterapia |
| Apoyo | Terapia asistida con caballos en un entorno cercano y seguro. |
| Highlights | Vínculo calmado · Acompañamiento por WhatsApp · Sede km 1 vía a Pradera, Palmira |
| CTA primario | **Hablar por WhatsApp** (mensaje equinoterapia) |
| Sin | Ceja · CTA secundario · badges de avales |

---

## 2. EditorialSplit — `gallery`

| Campo | Contenido |
| --- | --- |
| Ceja | Conexión · Bienestar |
| Headline | El caballo como compañero de bienestar |
| Cuerpo | Equinoterapia + vínculo + pilares (sin metodología/tarifas/equipo en el párrafo) |
| Pulsos | Llegar · Conectar · Crecer |
| CTA | Ninguno (WhatsApp solo en el hero) |
| Media | Collage 2×2 limpio (aspect bajo) |

---

## 3. Para quién — InfoFacts

**Título:** ¿Para quién pensamos este espacio?  
**Layout:** icono + título en la misma fila; `compact`.

| Ítem | Texto |
| --- | --- |
| Familias | Familias que buscan un acompañamiento terapéutico con caballos. |
| Bienestar | Personas que encuentran en el caballo un camino de bienestar y conexión. |
| Orientación | Metodología, perfiles, tarifas y equipo te los orientamos por WhatsApp. |

---

## 4. MediaGallery — `grid`

| Campo | Contenido |
| --- | --- |
| Título | En sesión |
| Ítems | 3–4 fotos de sede / vínculo |

---

## 5. ReviewList — `marquee`

Mismo componente configurable: título, apoyo, ítems, `showGoogleBadge`, `video` placeholder equinoterapia. Marquee sin huecos.

---

## 6. FaqList

Primera pregunta abierta. Respuestas honestas (tarifas / equipo por confirmar). Agenda → WhatsApp + ContactLocation.

---

## Shell

ContactLocation + Footer.

---

## Criterios de aceptación

- [ ] Ningún precio ni metodología inventada en el párrafo editorial
- [ ] WhatsAppCta en hero; sin CTA WhatsApp en editorial
- [ ] Highlights en hero; sin “Palmira” en el apoyo
- [ ] ReviewList con video + marquee continuo
- [ ] Componentes solo del catálogo
- [ ] Mobile legible, un solo `h1`
