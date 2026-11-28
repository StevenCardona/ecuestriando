# Spec — School (Escuela)

**Unidad:** 2 · **Ruta:** `/school` · **Label UI:** Escuela  
**Depende de:** [`01-home.md`](01-home.md) (foundation + home gate)  
**Gate:** camino claro a agendar clase; tarifas exactas de KB; sin precios inventados; mobile-first.

**Anclas:** `#estimulacion` · `#edad-de-oro` · `#monta-recreativa`

---

## Objetivo

Página principal de **chalanería / equitación en caballo de paso** (método Lupe, tarifas, horarios, política). Resumen honesto de Estimulación, Edad de oro y Monta recreativa (aún sin página propia) + enlace a Equinoterapia.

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

1. PageHero (`full`)
2. EditorialSplit (`side` o `overlay`) — método Lupe
3. InfoFacts — datos de clase
4. PricingCards
5. InfoFacts / bloque texto — política de ausencias
6. ProgramGrid (`list` o `cards-3`) — otros programas + link Equinoterapia
7. MediaGallery (`grid` o `strip`)
8. FaqList
9. CtaBand (`dark`)
10. *(shell)* ContactLocation
11. *(shell)* Footer

---

## 1. PageHero — `full`

**Alineación:** centro mobile / izquierda desktop

| Campo | Contenido |
| --- | --- |
| Ceja | Escuela · Caballo de paso |
| `h1` | Escuela de Chalanería y caballo de paso |
| Apoyo | Equitación del caballo criollo de paso para niños, jóvenes y adultos. Formamos con el método Lupe y un equipo multidisciplinario. |
| CTA primario | **Agenda tu clase** → WhatsApp `322 952 2069` |
| CTA secundario | **Ver tarifas** → `#tarifas` (ancla a PricingCards) |
| Fact strip | Clases de 55 minutos · Martes a sábado |
| Imagen | Clase / caballo de paso — `[por confirmar]` |

---

## 2. EditorialSplit — método Lupe

**Variante recomendada:** `side` (o `overlay` si se busca el mismo ritmo visual que Home)

| Campo | Contenido |
| --- | --- |
| Ceja / label | Metodología |
| Headline | Método Lupe |
| Cuerpo | En Ecuestriando enseñamos equitación en caballo de paso con la metodología **método Lupe**, con la que forman campeones en esta modalidad. Un grupo de profesionales multidisciplinario acompaña el proceso deportivo. |
| CTA opcional | **Agenda tu clase** → WhatsApp |
| Imagen | Entrenamiento / instructor — `[por confirmar]`; nombres de instructores `[por confirmar]` — no inventar bios |

---

## 3. InfoFacts — datos de clase

**Título:** Cómo son las clases

| Label | Valor |
| --- | --- |
| Público | Niños, jóvenes y adultos |
| Duración | 55 minutos por clase |
| Días | Martes a sábado |
| Horario | Día y hora a convenir entre las partes |
| Avales | Fedequinas · Asdeoccidente |

---

## 4. PricingCards — id ancla `tarifas`

**Título:** Mensualidades  
**Apoyo:** Valores en pesos colombianos (COP).

| Plan | Clases | Valor |
| --- | --- | --- |
| 1 clase por semana | 4 al mes | $230.000 COP |
| 2 clases por semana | 8 al mes | $420.000 COP |
| 3 clases por semana | 12 al mes | $600.000 COP |

**Matrícula (bajo las cards):**

- Título: Matrícula anual  
- Valor: **$150.000 COP** (pago único anual)  
- Incluye: póliza de seguro, materiales de trabajo y buzo del uniforme.

CTA bajo bloque o por card: **Agenda tu clase** → WhatsApp.

Primera clase gratuita / oferta de prueba: `[por confirmar]` — no mostrar hasta confirmar.

---

## 5. Política de ausencias

Usar InfoFacts `stacked` o párrafo bajo pricing (mismas tipografías; no un estilo nuevo).

| Campo | Contenido |
| --- | --- |
| Título | Ausencias |
| Texto | La clase a la que no se pueda asistir será **reprogramada en el mismo mes** siempre que se cancele con tiempo. Si no dan aviso, se da la clase por vista. |

---

## 6. ProgramGrid — otros programas

**Título:** Más experiencias en Ecuestriando  
**Apoyo:** Además de la escuela de caballo de paso.

| Id ancla | Card | Descripción | Link |
| --- | --- | --- | --- |
| `estimulacion` | Estimulación adecuada ecuestre | Actividades para el desarrollo temprano y sensorial. | (ancla propia; detalle ampliado `[por confirmar]`) · o WhatsApp |
| `edad-de-oro` | Edad de oro | Programa orientado al adulto mayor. | idem |
| `monta-recreativa` | Monta recreativa | Paseos y experiencias recreativas al aire libre. | idem |
| — | Equinoterapia | Terapia asistida con caballos. | `/equinotherapy` · Saber más |

Detalle de tarifas/metodología de estimulación, edad de oro y monta: `[por confirmar]` — copy corto solo con definición KB.

---

## 7. MediaGallery

| Campo | Contenido |
| --- | --- |
| Título | En la pista y en la sede |
| Variante | `grid` o `strip` |
| Ítems | 3–6 fotos de clases — `[por confirmar]` |

---

## 8. FaqList

**Título:** Preguntas sobre la escuela

| # | Pregunta | Respuesta |
| --- | --- | --- |
| 1 | ¿Cuánto cuesta la mensualidad? | Desde $230.000 COP (1 clase por semana / 4 al mes) hasta $600.000 COP (3 clases por semana / 12 al mes). También está el plan de 2 clases por semana a $420.000 COP. |
| 2 | ¿Qué incluye la matrícula? | $150.000 COP anuales: póliza de seguro, materiales de trabajo y buzo del uniforme. |
| 3 | ¿Cuánto dura cada clase? | 55 minutos. |
| 4 | ¿Puedo recuperar una clase si falto? | Sí, si cancelas con tiempo: se reprograma en el mismo mes. Sin aviso, la clase se da por vista. |
| 5 | ¿Hay edad mínima o cupos? | Cupos, niveles y edad mínima exacta: por confirmar. Escríbenos por WhatsApp al 322 952 2069. |

---

## 9. CtaBand — `dark`

| Campo | Contenido |
| --- | --- |
| Headline | Empieza tu camino en el caballo de paso |
| Apoyo | Agenda tu clase y te orientamos en horarios y plan. |
| CTA | **Agenda tu clase** → WhatsApp |
| Video | No — salvo URL confirmada |

---

## Shell

ContactLocation + Footer (datos KB).

---

## Criterios de aceptación

- [ ] Tarifas y matrícula idénticas a la KB
- [ ] Método Lupe visible sin inventar nombres de instructores
- [ ] Anclas `#estimulacion`, `#edad-de-oro`, `#monta-recreativa` funcionan desde Home
- [ ] CTA WhatsApp claro en hero y CtaBand
- [ ] Solo componentes del catálogo
