# Spec — Home (Inicio)

**Unidad:** 1 · **Ruta:** `/` · **Label UI:** Inicio  
**Depende de:** [`00-foundation.md`](00-foundation.md)  
**Gate:** hero DS + franja QuickLinks; CTAs WhatsApp; fotos reales; LCP `priority`; mobile-first.

**Componentes:** [`components.md`](components.md)  
**Visual:** [`../../design/design-system.png`](../../design/design-system.png) + [`DESIGN.md`](../../design/DESIGN.md)  
**Ritmo mobile:** [`../../design/mobile/design.png`](../../design/mobile/design.png)

---

## Objetivo

Primera impresión alineada al design system: conexión persona–caballo, caminos claros a WhatsApp y a los programas. Copy y hechos solo de la KB (Palmira), salvo cifras provisionales de estudiantes/campeonatos en StatsBand.

---

## SEO

| Campo | Valor |
| --- | --- |
| `title` | Ecuestriando · Escuela y club ecuestre en Palmira |
| `description` | Club Deportivo Ecuestriando en Palmira. Educación, conexión y bienestar con caballos. Agenda tu clase por WhatsApp. |
| `h1` | Conectando personas con caballos. |
| `lang` | es-CO |

---

## Orden de secciones

1. PageHero (`full`, estilo DS)
2. QuickLinksStrip
3. MediaGallery (`featured`)
4. StatsBand (contadores animados)
5. ProgramGrid (`overlay`)
6. ReviewList (reseñas de maqueta)
7. FaqList (6 ítems)
8. *(shell)* ContactLocation (canales + mapa embed, sin formulario)
9. *(shell)* Footer

**Fuera de Home:** PillarMoments, EditorialSplit.

---

## 1. PageHero — `full`

| Campo | Contenido |
| --- | --- |
| Logos aval | Fedequinas (imagen sola) + Asdeoccidente (lockup PNG); badges blancos misma altura |
| `h1` | Conectando personas con caballos. |
| Apoyo | Escuela y club ecuestre en Palmira. Formamos, acompañamos y cuidamos el vínculo entre personas y caballos. |
| CTA primario | **Agenda tu clase** → WhatsApp `322 952 2069` |
| CTA secundario | **Conocer la escuela** → `/school` |
| Imagen | `/images/socios.webp` (priority) |

Sin ceja “Educación · Conexión · Bienestar”.

---

## 2. QuickLinksStrip

| Ítem | Href |
| --- | --- |
| Escuela de Chalanería | `/school` |
| Equinoterapia | `/equinotherapy` |
| Monta recreativa | WhatsApp |
| Eventos | `/events` |

---

## 3. MediaGallery — `featured`

| Campo | Contenido |
| --- | --- |
| Título | La vida en Ecuestriando |
| Apoyo | Momentos en la sede — km 1 vía a Pradera, Palmira. |
| Ítems | 5 fotos con `title` + `caption`; gradiente inferior; featured + 2×2 alineados en altura |

---

## 4. StatsBand

Fondo secondary, contenido centrado (ceja + título + apoyo). Fila de 4 cifras: icono → número animado → label. Sin cards con borde.

| Valor | Label |
| --- | --- |
| 5 | Programas |
| 55 | Minutos por clase |
| 120+ | Estudiantes (provisional) |
| 18+ | Campeonatos (provisional) |

Sin logos de aval aquí (van en el hero).

---

## 5. ProgramGrid — `overlay`

Gradiente inferior fuerte. 5 programas KB. Chalanería → `/school`; equinoterapia → `/equinotherapy`; estimulación / edad de oro / monta → WhatsApp.

---

## 6. ReviewList — `marquee`

Reseñas de maqueta (≈10) + badge Google. Dos filas en direcciones opuestas. Antes del FAQ.

---

## 7. FaqList

6 preguntas: ubicación, agenda WhatsApp, programas, horario paso, edades, método Lupe.

---

## Shell

- **ContactLocation:** canales + CTA WhatsApp + **iframe** `mapEmbedUrl` (Club Ecuestriando). Sin botón “Ver en Google Maps”. Sin formulario.
- **Footer:** datos KB.
- **PageLoader:** overlay `fixed` a pantalla completa (por encima de header/footer) en carga y cambio de ruta.

---

## Criterios de aceptación

- [ ] Logos Fedequinas/Asdeoccidente solo en hero
- [ ] Galería con captions y columnas alineadas
- [ ] Stats animados; 6 FAQs; mapa embed en contacto
- [ ] Loader cubre toda la viewport
