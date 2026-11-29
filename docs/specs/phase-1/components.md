# Catálogo de secciones — fase 1

Piezas reutilizables del sitio. Cada spec de página elige **orden**, **variante** y **contenido**. No se inventan estilos fuera de este catálogo ni de [`DESIGN.md`](../../design/DESIGN.md).

**Alineación por defecto (hero y títulos de sección):** centrado en mobile · izquierda desde `lg` (`text-center lg:text-left`).

**Shell (no es “sección de página”):** Header · ContactLocation · Footer — ver [`00-foundation.md`](00-foundation.md).

---

## PageHero

Banner a sangre (LCP). Una imagen de fondo con overlay legible; copy encima.

**Código:** `@/shared/components/sections` → `PageHero`

| Campo | Notas |
| --- | --- |
| `ratingBadge` (opcional) | Slot encima del h1 — normalmente `GoogleRatingBadge`. Único elemento sobre el título. |
| `eyebrow` (opcional) | `SectionEyebrow` — ceja Montserrat uppercase + línea corta a la izquierda (ej. Escuela · Caballo de paso) |
| `badges` (opcional) | `{ src, alt, label }[]` — logos + nombre (ej. Fedequinas, Asdeoccidente). Omitir en Escuela. |
| `h1` / `title` | Un solo H1 de la página; tipografía ancha y legible |
| Apoyo | 1–2 frases Inter |
| `highlights` (opcional) | 2–3 bullets de una línea bajo el apoyo (ej. Equinoterapia) |
| CTA primario | Button Primary (WhatsApp o ruta) |
| CTA secundario (opcional) | Button Secondary o text link |
| `image` | `priority` en `full` |
| Overlay | Degradado **izquierda → derecha** (`from-secondary` → transparente) + refuerzo inferior suave. No capa plana uniforme. |

**Variantes:** `full` · `compact`

**Alineación:** `text-center lg:text-left`.

---

## GoogleRatingBadge

Pill compacto fiel al mockup de Google Reviews.

| Campo | Notas |
| --- | --- |
| Layout | G · rating **4,6** · 5 estrellas · **67 opiniones** |
| Visual | Fondo charcoal, texto blanco, estrellas amarillas |

Uso: encima del h1 en PageHero Escuela; opcional en ReviewList.

---

## ClassSession

Cómo es la clase con datos propios (método Lupe + hechos KB) y **una** foto.

| Campo | Notas |
| --- | --- |
| Copy | Ceja, headline, cuerpo |
| Hechos | Lista vertical numerada `01`… en círculo primary (label + valor); no grilla de cards |
| Media | Una foto (sin carrusel) |
| Temas | Cards “Lo que trabajamos…” con scroll horizontal |

Desktop: split copy \| foto. Mobile: copy centrado + foto.

---

## PillarMoments

Banda emocional de los tres pilares: **Educación · Conexión · Bienestar**. Uso en páginas internas (p. ej. Nosotros); **no** en Home tras alineación al design system.

**Código:** `PillarMoments` en `@/shared/components/sections`

| Campo | Notas |
| --- | --- |
| `title` / `support` | Headline grande + subtítulo |
| `images` (opcional) | Galería 3–4 fotos sin captions; **mismo aspect** en todas |
| Cards | Icono + título **en la misma fila**; descripción debajo. Desktop: grilla de 3. Mobile: carrusel horizontal (snap) |

---

## QuickLinksStrip

Franja bajo el PageHero (design system). Accesos rápidos con icono línea + label.

| Campo | Notas |
| --- | --- |
| Ítems | 3–4 links (label + href + icono Lucide) |
| Fondo | Cream / peach; divisores sutiles |
| Layout | Fila en desktop; wrap / 2×2 en mobile |

**Variante:** `default`.

---

## StatsBand

Banda oscura (`#1B1B1B`). Cards compactas: icono + label en una fila; cifra animada debajo.

**Código:** `StatsBand` en `@/shared/components/sections`

| Campo | Notas |
| --- | --- |
| Ítems | `{ value, label, icon, suffix? }` — contador al entrar en viewport |
| Título (opcional) | Playfair |

**Variante:** `dark`. Logos de aval van en `PageHero.badges`, no aquí.

---

## MediaGallery

Galería fotográfica con ratios fijos (sin CLS). Gradiente inferior + `title` / `caption` por ítem.

**Código:** `MediaGallery` en `@/shared/components/sections`

**Variantes**

| Id | Layout |
| --- | --- |
| `featured` | Desktop: una imagen grande + grilla 2×2. **Mobile:** una tile por fila, mismo aspect ratio en todas. |
| `grid` | Grilla uniforme 2×2 / 3 columnas |
| `strip` | Tira horizontal / scroll suave en mobile |

Lazy load. Hover de zoom suave solo si la card es interactiva; si no, estáticas.

---

## EditorialSplit

Presentación narrativa (no lista básica). Patrón editorial del design system.

| Campo | Notas |
| --- | --- |
| Media | Foto grande (persona–caballo / sede) o collage (`gallery`) |
| `eyebrow` (opcional) | `SectionEyebrow` — ceja naranja uppercase + línea corta encima del headline |
| `imagePosition` | `left` (default) \| `right` — lado de la media en `side`, `dark` y `gallery`. No aplica a `overlay`. |
| `body` | `string` o `string[]`. `RichText`: `*frase*` → semibold; `**frase**` → subrayado primary (usar con moderación) |
| `bullets` (opcional) | Lista corta numerada `01`… en círculo primary; mismo tamaño de texto que el cuerpo |
| Panel | Fondo cream/blanco; cita slogan o headline; cuerpo; CTA opcional |
| Pulsos (opcional) | 2–3 ítems con label + texto; mismo número en círculo primary (`01`…) |
| CTA | Si es WhatsApp → mismo `WhatsAppCta` verde del sitio (label configurable) |

**Variantes**

| Id | Layout |
| --- | --- |
| `overlay` | Desktop: panel superpuesto sobre la foto. Mobile: foto arriba, panel debajo (sin solape apretado) |
| `side` | Dos columnas clásicas (media \| copy según `imagePosition`), sin overlay |
| `dark` | Banda secondary con copy claro (uso puntual Nosotros / cierre); media según `imagePosition` |
| `gallery` | Collage 2×2 + copy según `imagePosition` (p. ej. `right` = copy izq., collage der.). Mobile: orden del DOM. Sin card enmarcada. |

Reutilizable en Home, Escuela (método Lupe), Nosotros, Equinoterapia.

---

## SectionEyebrow

Ceja compartida del design system. Código: `@/shared/components/ui/section-eyebrow`.

| Campo | Notas |
| --- | --- |
| Visual | Línea corta (~24px) + label Montserrat uppercase `primary` |
| Alineación | Centrado en mobile · izquierda desde `lg` (override con `className`) |

Usar en PageHero, EditorialSplit, ClassSession, StatsBand, ProgramGrid — no reinventar la ceja inline.

---

## ProgramGrid / ProgramCard

Grilla de programas / accesos.

**ProgramCard**

| Campo | Notas |
| --- | --- |
| Imagen | Foto preferida a icono solo |
| Título | Montserrat / Playfair según jerarquía de card del DS |
| Descripción | Una línea |
| Link | “Saber más” → ruta o ancla |

**ProgramGrid**

| Variante | Notas |
| --- | --- |
| `overlay` | Cards altas con foto a sangre + título sobre gradiente (Home / DS “servicios”) |
| `cards-4` | Hasta 4 cards clásicas (foto + texto debajo) |
| `cards-3` | Tres programas cortos |
| `list` | Lista más densa |
| `hideCta` | Prop: oculta “Saber más” (caballos / profesores informativos) |

**Rutas de producto (fase 1)**

| Programa | Destino |
| --- | --- |
| Chalanería / caballo de paso | `/school` |
| Equinoterapia | `/equinotherapy` |
| Estimulación adecuada ecuestre | `/school#estimulacion` (ancla) |
| Edad de oro | `/school#edad-de-oro` |
| Monta recreativa | `/school#monta-recreativa` |
| Eventos | `/events` |

---

## ReviewList

Prueba social (estructura tipo Google / reseñas reales) + slot de video opcional. **Un solo componente** para todas las páginas: cambia solo el content (título, apoyo, ítems, video, badge).

| Campo | Notas |
| --- | --- |
| Título | Ej. “Así se vive la escuela” / “Lo que dicen las familias” |
| Apoyo | Opcional |
| Ítems | Cita · nombre · origen (Google / etc.) · rating solo si es real |
| `showGoogleBadge` | Opcional — pill 4,6 / 67 |
| `video` (opcional) | URL embed. Sin URL: placeholder honesto, no fingir play. Aspect `4/3` mobile · `2/1` desde `lg` |
| `tone` | `cream` (default) · `peach` |

**Estado sin citas:** se puede mostrar la sección si hay `video` o refuerzo Google; **no** inventar reseñas.

**Variantes:** `cards` · `marquee` (dos filas opuestas; track repetido hasta cubrir viewport — loop sin huecos; reduced-motion → grilla).

---

## FaqList

Acordeón de preguntas frecuentes.

| Campo | Notas |
| --- | --- |
| Título | Sección |
| Ítems | Pregunta + respuesta (solo hechos KB) |

Mismas clases en todas las páginas; cambia el set de Q&A.

**Variante:** `accordion` (única).

---

## PricingCards

Planes de mensualidad + nota de matrícula (Escuela / caballo de paso).

| Plan (label) | Clases | Valor |
| --- | --- | --- |
| 1 clase por semana | 4 al mes | $230.000 COP |
| 2 clases por semana | 8 al mes | $420.000 COP |
| 3 clases por semana | 12 al mes | $600.000 COP |

**Matrícula (bloque aparte o nota bajo cards):** $150.000 COP pago único anual — incluye póliza de seguro, materiales de trabajo y buzo del uniforme.

**Variante:** `three-up` (+ matrícula debajo). CTA por card o global → WhatsApp “Agenda tu clase”.

No inventar otros precios.

---

## InfoFacts

Franja o lista de hechos cortos (horario, duración, público, política).

| Campo | Notas |
| --- | --- |
| Ítems | Label + valor (solo KB); en `row`, icono + label en la misma fila |
| `compact` | Menos padding vertical de sección |
| `tone` | `cream` (default) · `peach` |
| Uso | Escuela (55 min, martes–sábado, etc.); Equinoterapia “Para quién”; Home fact strip puede vivir dentro de PageHero |

**Variante:** `row` (icono + título en fila, valor debajo) · `stacked`.

---

## EventList / EventCard

**EventCard:** fecha badge · imagen · título · ubicación. Próximos: badge primary + CTA **Escríbenos** (ícono WhatsApp + `wa.me` con mensaje del evento), alineado al pie (`mt-auto`). Pasados: atenuados, badge muted, sin CTA. Sin página de detalle.

**EventList:** grilla de cards. Orden por fecha descendente (más lejana/futura primero). Vista inicial 8; si hay más, botón **Ver todos los eventos** expande in-place con carga simulada (~700 ms) y agrega el resto debajo.

**Sin ítems:** estado vacío — *“Próximos eventos por confirmar”*.

**Variante:** `grid`.

---

## CtaBand

Banda de cierre antes de ContactLocation.

| Campo | Notas |
| --- | --- |
| Fondo | Secondary `#1B1B1B` |
| Headline | Playfair claro |
| CTA | Primary o Secondary según contraste |
| Media opcional | Solo si hay URL de video real; no fingir play |

**Variante:** `dark` (default).

---

## ContactChannels

Solo página Contacto (body). Lista de canales; **no** duplica mapa ni CTA WhatsApp (el CTA vive en PageHero).

| Campo | Notas |
| --- | --- |
| Teléfono / WhatsApp | 322 952 2069 |
| Correo | Ecuestriando@gmail.com |
| Dirección | km 1 vía a Pradera, Palmira, Valle del Cauca |
| Redes | Opcional; ocultar hasta URLs reales |

Sin horario, sin tarjeta «Qué escribir», sin botón WhatsApp duplicado. Canales + mapa → **ContactLocation** del shell.

---

## AvalesStrip (opcional)

Mención de avales Fedequinas · Asdeoccidente (texto o logos cuando existan assets).

**Código:** `AvalesStrip` en `@/shared/components/sections`

| Campo | Notas |
| --- | --- |
| Logos | `fedeequinas.png`, `asdeoccidente.jpg` |
| `title` / `support` | Título + subtítulo (subtítulo no debe repetir nombres ya en logos) |
| `stats` (opcional) | Desktop: misma fila que logos, número + label, separadores verticales `primary`, count-up. Mobile: grilla 2×2 sin overflow horizontal |

Usable en Nosotros. Sin `stats` queda solo con logos.

---

## TeamGrid (opcional)

Grid de personas (foto, nombre, rol).

**Hasta bios confirmadas:** ocultar la sección completa o placeholder “Equipo por confirmar”. No inventar nombres.

---

## Import

```ts
import {
  PageHero,
  GoogleRatingBadge,
  ClassSession,
  QuickLinksStrip,
  MediaGallery,
  StatsBand,
  ProgramGrid,
  FaqList,
  EditorialSplit,
  PillarMoments,
  AvalesStrip,
  ContactChannels,
  ReviewList,
  PricingCards,
  InfoFacts,
  EventList,
  EventCard,
  CtaBand,
} from "@/shared/components/sections"
```

Todas las secciones del catálogo son **dumb** (solo props). El smart layer vive en `features/<page>/`.

## Mapa rápido: qué usa cada página

| Componente | Home | School | Equino | About | Contact | Events |
| --- | --- | --- | --- | --- | --- | --- |
| PageHero | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| GoogleRatingBadge | ✓ reseñas | ✓ hero | | | | |
| ClassSession | | ✓ | | | | |
| QuickLinksStrip | ✓ | opcional | | | | |
| StatsBand | ✓ | | | opcional | | |
| PillarMoments | | | | ✓ | | |
| MediaGallery | ✓ featured | ✓ | ✓ | | | |
| EditorialSplit | | opcional | ✓ | ✓ | | |
| ProgramGrid | ✓ overlay | ✓ caballos/profs | | | | |
| ReviewList | ✓ | ✓ + video | ✓ | ✓ | | |
| FaqList | ✓ | ✓ | ✓ | | opcional | |
| PricingCards | | ✓ | | | | |
| InfoFacts | | ✓ | ✓ | | | |
| EventList | | | | | | ✓ |
| AvalesStrip | | | | ✓ + stats | | |
| ContactChannels | | | | | ✓ | |
| CtaBand | | ✓ | | | | |
| ContactChannels | | | | | ✓ | |
| ContactLocation (shell) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| TeamGrid | | | | omitir* | | |

\* Solo si hay bios confirmadas en KB; si no, omitir.
