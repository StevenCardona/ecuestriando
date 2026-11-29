# Spec — About (Nosotros)

**Unidad:** 4 · **Ruta:** `/about` · **Label UI:** Nosotros  
**Depende de:** [`03-equinotherapy.md`](03-equinotherapy.md)  
**Gate:** historia / pilares legibles; equipo oculto; sin biografías inventadas; página visual (poco texto, media + bullets).

---

## Objetivo

Mostrar cómo es la familia Ecuestriando: Club Deportivo en Palmira, slogan y pilares, con splits imagen|texto, galería + pilares unidos, avales con cifras de club y reseñas.

---

## SEO

| Campo | Valor |
| --- | --- |
| `title` | Nosotros · Ecuestriando Palmira |
| `description` | Conoce Club Deportivo Ecuestriando en Palmira. Educación, conexión y bienestar. Transformando vidas. |
| `h1` | Transformando vidas |
| `lang` | es-CO |

---

## Orden de secciones

1. PageHero (`full`) — ceja + highlights; **sin CTA marcado**
2. EditorialSplit (`side`, `imagePosition="left"`) — quiénes somos (2 párrafos + 2 bullets)
3. PillarMoments — título + subtítulo + galería uniforme + 3 cards (scroll horizontal en mobile)
4. AvalesStrip — título + subtítulo; logos + cifras en la misma fila
5. ReviewList (`marquee`)
6. *(shell)* ContactLocation
7. *(shell)* Footer

**Omitir:** TeamGrid · CtaBand · MediaGallery · EditorialSplit gallery “sede” · video hasta asset confirmado.

---

## 1. PageHero — `full`

| Campo | Contenido |
| --- | --- |
| Ceja | Nosotros |
| `h1` | Transformando vidas |
| Apoyo | Club Deportivo Ecuestriando… educación, conexión y bienestar. |
| Highlights | Pilares · Sede Palmira · Avales |
| CTA | Ninguno |

---

## 2. EditorialSplit — quiénes somos

| Campo | Contenido |
| --- | --- |
| Ceja | Sobre Ecuestriando |
| Headline | Quiénes somos |
| Cuerpo | Dos párrafos; `*peso*` (semibold) y `**subrayado**` con moderación |
| Bullets | 2 ítems numerados (`01`… en círculo primary); mismo tamaño de texto que el cuerpo |
| Imagen | Pista / persona–caballo |

---

## 3. PillarMoments

| Campo | Contenido |
| --- | --- |
| Título | Una sede donde el vínculo se vive |
| Subtítulo | Palmira · formar/acompañar · Transformando vidas |
| Galería | 4 fotos, **mismo** `aspect-[4/3]` en desktop y mobile |
| Pilares | Educación · Conexión · Bienestar — icono + título en fila; **mobile:** carrusel horizontal |

---

## 4. AvalesStrip + cifras

| Campo | Contenido |
| --- | --- |
| Título | Avalados por |
| Subtítulo | Respaldados por federaciones ecuestres. (**no** repetir Fedequinas/Asdeoccidente en texto) |
| Logos | Fedequinas · Asdeoccidente (izquierda) |
| Cifras | Desktop: misma fila a la derecha; número + label; divisores verticales naranja. Mobile: grilla 2×2 sin scroll horizontal |

**Métricas provisionales (maqueta):**

| Valor | Label |
| --- | --- |
| 8+ | Años acompañando |
| 120+ | Estudiantes |
| 15 | Personas en el equipo |
| 80+ | Familias |

---

## 5. ReviewList — `marquee`

Reseñas provisionales + badge Google (mismo patrón Home/Equino).

---

## Shell

ContactLocation + Footer (Contacto con iconos MapPin / Phone / Mail).

---

## Criterios de aceptación

- [ ] Quiénes somos: 2 párrafos + 2 bullets
- [ ] Galería PillarMoments con alturas iguales
- [ ] Pilares scroll horizontal en mobile
- [ ] Cifras en fila clara con divisores naranja en desktop; 2×2 en mobile; sin panel oscuro
- [ ] Sin sección “Palmira / sede y gente”
- [ ] Footer Contacto con iconos
