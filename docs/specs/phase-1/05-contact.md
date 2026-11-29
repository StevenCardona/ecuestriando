# Spec — Contact (Contacto)

**Unidad:** 5 · **Ruta:** `/contact` · **Label UI:** Contacto  
**Depende de:** [`04-about.md`](04-about.md)  
**Gate:** canales claros; WhatsApp evidente; **un solo** mapa (el de ContactLocation del shell); mobile-first.

---

## Objetivo

Página dedicada a contactar Ecuestriando: teléfono/WhatsApp, correo y dirección. El mapa vive en **ContactLocation** (igual que en el resto del sitio).

---

## SEO

| Campo | Valor |
| --- | --- |
| `title` | Contacto · Ecuestriando Palmira |
| `description` | WhatsApp 322 952 2069 · Ecuestriando@gmail.com · km 1 vía a Pradera, Palmira. Escríbenos por WhatsApp o correo. |
| `h1` | Hablemos |
| `lang` | es-CO |

---

## Orden de secciones

1. PageHero (`compact`)
2. ContactChannels
3. *(opcional)* FaqList corto — 2–3 preguntas de contacto
4. *(shell)* ContactLocation — mapa + canales
5. *(shell)* Footer

No CtaBand oscura con segundo mapa. No segundo formulario en el body.

---

## 1. PageHero — `compact`

| Campo | Contenido |
| --- | --- |
| Ceja | Contacto |
| `h1` | Hablemos |
| Apoyo | Estamos en Palmira. Escríbenos por WhatsApp o correo; también puedes usar el bloque de ubicación más abajo. |
| CTA primario | **Escribir por WhatsApp** → WhatsApp `322 952 2069` |
| CTA secundario | Ninguno |
| Imagen | Sede / acceso — `[por confirmar]`; o hero más corto con overlay suave |

---

## 2. ContactChannels

| Campo | Contenido literal |
| --- | --- |
| Título | Canales |
| WhatsApp / Teléfono | **322 952 2069** |
| Correo | **Ecuestriando@gmail.com** |
| Dirección | **km 1 vía a Pradera, Palmira, Valle del Cauca** |
| Redes | `[por confirmar]` — ocultar íconos hasta URLs reales |

Sin horario de escuela, sin botón WhatsApp duplicado y sin tarjeta «Qué escribir» (el CTA vive en el hero).

Mensaje prellenado de WhatsApp: helper en `site.ts` / `contactWhatsAppMessage`.

---

## 3. FaqList (opcional, corto)

**Título:** Antes de escribirnos

| # | Pregunta | Respuesta |
| --- | --- | --- |
| 1 | ¿Cuál es el camino más rápido? | WhatsApp al 322 952 2069. |
| 2 | ¿Dónde están ubicados? | km 1 vía a Pradera, Palmira, Valle del Cauca. |
| 3 | ¿Tienen video de cómo llegar? | Cuando esté disponible lo verás en la sección de ubicación. Por ahora: km 1 vía a Pradera, Palmira. |

---

## 4. Shell — ContactLocation

Id ancla sugerido: `ubicacion`.

| Pieza | Spec |
| --- | --- |
| Título | Encuéntranos / Cómo llegar |
| Mapa | Embed `[por confirmar]` — skeleton o ratio vacío honesto |
| Canales | Teléfono, correo, dirección + CTA WhatsApp |

Misma implementación que en Home/School; en Contacto el hero **no** incluye un segundo mapa.

---

## Criterios de aceptación

- [ ] Un solo mapa en la página (ContactLocation)
- [ ] Teléfono y correo = KB (no los del mock del design system)
- [ ] WhatsApp CTA visible above-the-fold en mobile (hero)
- [ ] Sin redes inventadas
- [ ] Sin tarjeta «Qué escribir» ni horario en ContactChannels
- [ ] Componentes: PageHero, ContactChannels, FaqList opcional, shell
