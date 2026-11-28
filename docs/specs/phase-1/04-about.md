# Spec — About (Nosotros)

**Unidad:** 4 · **Ruta:** `/about` · **Label UI:** Nosotros  
**Depende de:** [`03-equinotherapy.md`](03-equinotherapy.md)  
**Gate:** historia / pilares legibles; equipo oculto o “por confirmar”; sin biografías inventadas.

---

## Objetivo

Contar quiénes somos: Club Deportivo Ecuestriando, Palmira, slogan y pilares. Historia larga y misión/visión detalladas quedan `[por confirmar]` con intro honesta.

---

## SEO

| Campo | Valor |
| --- | --- |
| `title` | Nosotros · Ecuestriando |
| `description` | Conoce Club Deportivo Ecuestriando en Palmira. Educación, conexión y bienestar. Transformando vidas. |
| `h1` | Transformando vidas |
| `lang` | es-CO |

---

## Orden de secciones

1. PageHero (`full`)
2. EditorialSplit (`overlay` o `side`) — historia / intro
3. PillarMoments — pilares ampliados
4. AvalesStrip
5. TeamGrid — **omitir o placeholder** hasta nombres
6. MediaGallery (`grid`)
7. *(shell)* ContactLocation
8. *(shell)* Footer

CtaBand opcional; no obligatorio si el hero + ContactLocation bastan.

---

## 1. PageHero — `full`

| Campo | Contenido |
| --- | --- |
| Ceja | Nosotros |
| `h1` | Transformando vidas |
| Apoyo | Club Deportivo Ecuestriando. Una escuela y club ecuestre en Palmira que une educación, conexión y bienestar. |
| CTA primario | **Agenda tu clase** → WhatsApp |
| CTA secundario | **Ir a la escuela** → `/school` |
| Imagen | Familia / comunidad con caballos — `[por confirmar]` |

---

## 2. EditorialSplit — historia

| Campo | Contenido |
| --- | --- |
| Headline | Quiénes somos |
| Cuerpo (confirmado) | Somos **Club Deportivo Ecuestriando**, ubicados en el km 1 vía a Pradera, Palmira, Valle del Cauca. Estamos avalados por **Fedequinas** y **Asdeoccidente**. Acompañamos a quienes quieren aprender equitación y chalanería, a familias que buscan equinoterapia, y a quienes viven experiencias de estimulación, edad de oro o monta recreativa. |
| Nota | Historia extendida, misión y visión en copy largo: **por confirmar**. No rellenar con texto genérico inventado. |
| Slogan accent | Transformando vidas |
| CTA | **Hablar con nosotros** → `/contact` o WhatsApp |
| Imagen | `[por confirmar]` |

---

## 3. PillarMoments — ampliado

**Título:** Nuestros pilares

| Pilar | Texto |
| --- | --- |
| Educación | Enseñamos con método y respeto: desde el caballo de paso hasta el acompañamiento deportivo. |
| Conexión | Creemos en el vínculo entre personas y caballos como experiencia humana, no solo técnica. |
| Bienestar | Cuidamos procesos de terapia, estimulación y actividades para todas las edades. |

Misma pieza que Home; copy más largo permitido en esta página.

---

## 4. AvalesStrip

| Campo | Contenido |
| --- | --- |
| Título | Avalados por |
| Texto | Fedequinas · Asdeoccidente |
| Logos | Assets oficiales `[por confirmar]`; si no hay logo, tipografía Montserrat suficiente |

---

## 5. TeamGrid

| Estado | Comportamiento |
| --- | --- |
| Sin nombres en KB | **No renderizar** la sección, o un único mensaje: **Equipo por confirmar.** |
| Con datos | Foto · nombre · rol — solo lo confirmado |

Instructores / equipo terapéutico: `[por confirmar]` en KB.

---

## 6. MediaGallery — `grid`

| Campo | Contenido |
| --- | --- |
| Título | Nuestra sede y nuestra gente |
| Ítems | 4–6 fotos — `[por confirmar]` |

---

## Shell

ContactLocation + Footer.

---

## Criterios de aceptación

- [ ] `h1` = Transformando vidas (o el del hero; un solo H1)
- [ ] Sin biografías ni misión/visión inventadas
- [ ] Pilares Educación · Conexión · Bienestar visibles
- [ ] Avales Fedequinas y Asdeoccidente
- [ ] TeamGrid no inventa personas
