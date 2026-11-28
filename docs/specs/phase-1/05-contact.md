# Spec — Contact (Contacto)

**Unidad:** 5 · **Ruta:** `/contact` · **Label UI:** Contacto  
**Depende de:** [`04-about.md`](04-about.md)  
**Gate:** canales claros; WhatsApp evidente; **un solo** mapa (el de ContactLocation del shell); mobile-first.

---

## Objetivo

Página dedicada a contactar Ecuestriando: teléfono/WhatsApp, correo, dirección y orientación de qué escribir. El mapa, el formulario mailto y el video “cómo llegar” **no se duplican** en el body: viven en **ContactLocation** (igual que en el resto del sitio).

---

## SEO

| Campo | Valor |
| --- | --- |
| `title` | Contacto · Ecuestriando Palmira |
| `description` | WhatsApp 322 952 2069 · Ecuestriando@gmail.com · km 1 vía a Pradera, Palmira. Agenda tu clase. |
| `h1` | Hablemos |
| `lang` | es-CO |

---

## Orden de secciones

1. PageHero (`compact`)
2. ContactChannels
3. *(opcional)* FaqList corto — 2–3 preguntas de contacto
4. *(shell)* ContactLocation — mapa + formulario + video
5. *(shell)* Footer

No CtaBand oscura con segundo mapa. No segundo formulario en el body.

---

## 1. PageHero — `compact`

| Campo | Contenido |
| --- | --- |
| Ceja | Contacto |
| `h1` | Hablemos |
| Apoyo | Estamos en Palmira. Escríbenos por WhatsApp o correo; también puedes usar el formulario más abajo. |
| CTA primario | **Agenda tu clase** → WhatsApp `322 952 2069` |
| CTA secundario | opcional **Ver ubicación** → ancla `#ubicacion` en ContactLocation |
| Imagen | Sede / acceso — `[por confirmar]`; o hero más corto con overlay suave |

---

## 2. ContactChannels

| Campo | Contenido literal |
| --- | --- |
| Título | Canales |
| WhatsApp / Teléfono | **322 952 2069** — botón o link Primary “Escribir por WhatsApp” |
| Correo | **Ecuestriando@gmail.com** |
| Dirección | **km 1 vía a Pradera, Palmira, Valle del Cauca** |
| Horario escuela (referencia) | Clases de caballo de paso: martes a sábado (otros programas: consultar) |
| Redes | `[por confirmar]` — ocultar íconos hasta URLs reales |

**Qué escribir (copy de ayuda):**

> Cuéntanos si buscas clases de caballo de paso, equinoterapia u otra experiencia. Si puedes, indica días preferidos y si es para niño, joven o adulto. Te respondemos por WhatsApp o correo.

Mensaje prellenado de WhatsApp: `[por confirmar]` (helper en `site.ts` puede usar un default neutro tipo “Hola, quiero información sobre Ecuestriando” hasta confirmar copy con el cliente).

---

## 3. FaqList (opcional, corto)

**Título:** Antes de escribirnos

| # | Pregunta | Respuesta |
| --- | --- | --- |
| 1 | ¿Cuál es el camino más rápido? | WhatsApp al 322 952 2069. |
| 2 | ¿El formulario llega a dónde? | Al correo Ecuestriando@gmail.com (mailto). |
| 3 | ¿Tienen video de cómo llegar? | Cuando esté disponible lo verás en la sección de ubicación. Por ahora: km 1 vía a Pradera, Palmira. |

---

## 4. Shell — ContactLocation

Id ancla sugerido: `ubicacion`.

| Pieza | Spec |
| --- | --- |
| Título | Encuéntranos / Cómo llegar |
| Mapa | Embed `[por confirmar]` — skeleton o ratio vacío honesto |
| Formulario | Nombre, correo, mensaje → mailto `Ecuestriando@gmail.com` |
| Video | Dialog solo con URL `[por confirmar]` |

Misma implementación que en Home/School; en Contacto el hero **no** incluye un segundo mapa.

---

## Criterios de aceptación

- [ ] Un solo mapa en la página (ContactLocation)
- [ ] Teléfono y correo = KB (no los del mock del design system)
- [ ] WhatsApp CTA visible above-the-fold en mobile
- [ ] Sin redes inventadas
- [ ] Componentes: PageHero, ContactChannels, FaqList opcional, shell
