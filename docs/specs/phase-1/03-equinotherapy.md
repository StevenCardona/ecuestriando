# Spec — Equinotherapy (Equinoterapia)

**Unidad:** 3 · **Ruta:** `/equinotherapy` · **Label UI:** Equinoterapia  
**Depende de:** [`02-school.md`](02-school.md)  
**Gate:** lectura clara en mobile; huecos KB visibles como `[por confirmar]` / estados honestos; CTA WhatsApp fuerte.

---

## Objetivo

Página propia del programa de **terapia asistida con caballos**. Comunicar el propósito con calidez, sin inventar metodología detallada, tarifas, diagnósticos ni equipo hasta que la KB los tenga.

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

1. PageHero (`full`)
2. EditorialSplit (`side` o `overlay`)
3. PillarMoments **o** InfoFacts — “Para quién” (sin diagnósticos inventados)
4. MediaGallery (`strip` o `grid`)
5. FaqList
6. CtaBand (`dark`)
7. *(shell)* ContactLocation
8. *(shell)* Footer

*Nota:* PillarMoments aquí puede reutilizar el componente con copy terapéutico de bienestar (no sustituir pilares de marca globales si se prefiere un InfoFacts “Para quién”). Preferencia del spec: **InfoFacts / lista corta “Para quién”** + opcional mención Bienestar; no inventar perfiles clínicos.

---

## 1. PageHero — `full`

| Campo | Contenido |
| --- | --- |
| Ceja | Bienestar · Conexión |
| `h1` | Equinoterapia |
| Apoyo | Terapia asistida con caballos en un entorno cercano y seguro, en Palmira. |
| CTA primario | **Hablar por WhatsApp** → `322 952 2069` |
| CTA secundario | **Ver la escuela** → `/school` |
| Fact strip | Sede: km 1 vía a Pradera, Palmira |
| Imagen | Momento terapéutico persona–caballo — `[por confirmar]` |

---

## 2. EditorialSplit

| Campo | Contenido |
| --- | --- |
| Headline | El caballo como compañero de bienestar |
| Cuerpo | En Ecuestriando ofrecemos **equinoterapia**: terapia asistida con caballos. Acompañamos procesos de bienestar a través del vínculo con el animal, en coherencia con nuestros pilares de educación, conexión y bienestar. |
| Nota honesta | Metodología detallada, perfiles atendidos, tarifas y equipo terapéutico: **por confirmar**. Mientras tanto, te orientamos por WhatsApp. |
| CTA | **Escribir por WhatsApp** → `322 952 2069` |
| Imagen | `[por confirmar]` |

No inventar técnicas, tiempos de sesión ni precios.

---

## 3. Para quién — InfoFacts o cards cortas del catálogo

**Título:** ¿Para quién pensamos este espacio?

Copy permitido (genérico, alineado a KB “familia con necesidad terapéutica”):

| Ítem | Texto |
| --- | --- |
| Familias | Familias que buscan un acompañamiento terapéutico con caballos. |
| Bienestar | Personas que encuentran en el caballo un camino de bienestar y conexión. |
| Orientación | Cada caso se orienta de forma personal — escríbenos para conocer disponibilidad. |

**Prohibido:** listar diagnósticos, edades clínicas o promesas de resultados no confirmadas.

---

## 4. MediaGallery

| Campo | Contenido |
| --- | --- |
| Título | En sesión |
| Variante | `strip` o `grid` |
| Ítems | 3–4 fotos — `[por confirmar]` |

---

## 5. FaqList

**Título:** Preguntas frecuentes

| # | Pregunta | Respuesta |
| --- | --- | --- |
| 1 | ¿Qué es la equinoterapia en Ecuestriando? | Terapia asistida con caballos. Es uno de nuestros programas principales y tiene esta página dedicada. |
| 2 | ¿Cuáles son las tarifas? | Tarifas por confirmar. Contáctanos al 322 952 2069 para orientación. |
| 3 | ¿Quiénes conforman el equipo terapéutico? | Equipo y bios por confirmar. |
| 4 | ¿Dónde se realizan las sesiones? | En nuestra sede: km 1 vía a Pradera, Palmira, Valle del Cauca. |
| 5 | ¿Cómo agendo? | Por WhatsApp al 322 952 2069 o mediante el formulario de contacto al final de la página. |

---

## 6. CtaBand — `dark`

| Campo | Contenido |
| --- | --- |
| Headline | Conversemos sobre equinoterapia |
| Apoyo | Te escuchamos y te contamos cómo podemos acompañarte. |
| CTA | **WhatsApp 322 952 2069** |

---

## Shell

ContactLocation + Footer.

---

## Criterios de aceptación

- [ ] Ningún precio ni metodología inventada
- [ ] FAQ marca huecos con claridad
- [ ] CTA WhatsApp en hero y CtaBand
- [ ] Componentes solo del catálogo
- [ ] Mobile legible, un solo `h1`
