# Spec — School (Escuela)

**Unidad:** 2 · **Ruta:** `/school` · **Label UI:** Escuela  
**Depende de:** [`01-home.md`](01-home.md) (foundation + home gate)  
**Gate:** camino claro a agendar clase; tarifas exactas de KB; sin precios inventados; mobile-first.

**Ancla:** `#tarifas`

---

## Objetivo

Página principal de **chalanería / equitación en caballo de paso**. Claridad total para decidir; el único paso pendiente debe ser WhatsApp. Sin enlaces a otros programas desde esta página.

---

## SEO

| Campo | Valor |
| --- | --- |
| `title` | Escuela de Chalanería · Ecuestriando Palmira |
| `description` | Equitación en caballo de paso con método Lupe. Tarifas, horarios y matrícula. Agenda tu clase en Ecuestriando, Palmira. |
| `h1` | Escuela de Chalanería y caballo de paso |
| `lang` | es-CO |

---

## Orden de secciones

1. PageHero (`full`) — GoogleRatingBadge mockup + 1 CTA
2. ClassSession — método Lupe + hechos en lista + temas (cards) + 1 foto
3. MediaGallery (`featured`) — La vida en Ecuestriando
4. ProgramGrid (`overlay`, `hideCta`) — Nuestros caballos
5. ReviewList (`marquee`) — reseñas + video placeholder
6. ProgramGrid (`overlay`, `hideCta`) — Nuestros profesores
7. PricingCards — `#tarifas`
8. FaqList — incluye ausencias
9. *(shell)* ContactLocation
10. *(shell)* Footer

**Fuera de Escuela:** CtaBand · “Más experiencias” · ceja naranja · sección Ausencias · copy Occidente.

---

## 1. PageHero — `full`

| Campo | Contenido |
| --- | --- |
| `ratingBadge` | GoogleRatingBadge: **4,6** · 5 estrellas · **67 opiniones** |
| `h1` | Escuela de Chalanería y caballo de paso |
| Apoyo | Equitación del caballo criollo de paso para niños, jóvenes y adultos. Formamos con el método Lupe y un equipo multidisciplinario. |
| CTA | **Agenda tu clase** → WhatsApp |
| Sin | eyebrow · badges Fedequinas/Asdeoccidente · CTA secundario |

---

## 2. ClassSession

| Campo | Contenido |
| --- | --- |
| Ceja | Cómo es la clase |
| Headline | Método Lupe en cada sesión |
| Cuerpo | Método Lupe + equipo multidisciplinario (KB) |
| Hechos | Público · 55 min · Martes–sábado · Horario a convenir · Avales |
| Foto | Una sola |

---

## 3–6. Galería, caballos, reseñas, profesores

- MediaGallery `featured` — fotos existentes.
- Caballos / profesores — cards overlay informativas (maqueta: nombres/bios provisional); **sin** “Saber más”.
- ReviewList — reseñas de maqueta + video placeholder + badge Google.

---

## 7. PricingCards — `#tarifas`

Planes KB ($230k / $420k / $600k) + matrícula $150k. Plan 2 clases destacado visualmente.

---

## 8. FaqList

Incluye mensualidad, matrícula, duración, días, **ausencias** (reprogramación mismo mes), cupos → WhatsApp.

---

## Criterios de aceptación

- [ ] Orden: Hero → ClassSession → Gallery → Caballos → Reseñas → Profesores → Precios → FAQ
- [ ] Badge Google fiel al mockup (4,6 + estrellas + 67)
- [ ] Tarifas = KB; ausencias solo en FAQ
- [ ] Sin CtaBand ni links a equinoterapia/otros programas
