# Spec — Events (Eventos)

**Unidad:** 6 · **Ruta:** `/events` · **Label UI:** Eventos  
**Depende de:** [`05-contact.md`](05-contact.md)  
**Gate:** lista con cards; CTA WhatsApp solo en próximos; sin páginas de detalle.

---

## Objetivo

Presentar cabalgatas, encuentros ecuestres y actividades del club. Fase 1 muestra estructura + cards con datos de **maqueta provisional** (hasta confirmar fichas reales en KB). Sin `/events/[slug]`: la información útil vive en la card y el CTA abre WhatsApp con mensaje del evento (solo próximos).

---

## SEO — listado `/events`

| Campo | Valor |
| --- | --- |
| `title` | Eventos · Ecuestriando |
| `description` | Cabalgatas y encuentros ecuestres en Club Deportivo Ecuestriando, Palmira. Pregunta por WhatsApp. |
| `h1` | Eventos |
| `lang` | es-CO |

---

## Listado `/events` — orden de secciones

1. PageHero (`full`) — highlights, sin CTAs
2. EventList (`grid`) — hasta 8 visibles; “Ver todos” expande con carga simulada
3. *(shell)* ContactLocation
4. *(shell)* Footer

Sin CtaBand en esta página.

---

## 1. PageHero

| Campo | Contenido |
| --- | --- |
| Ceja | Eventos |
| `h1` | Eventos |
| Apoyo | Vive experiencias únicas en cabalgatas, encuentros y actividades de la comunidad Ecuestriando. |
| Highlights (3) | Sede en km 1 vía a Pradera, Palmira · Cabalgatas y encuentros publicados aquí · Escríbenos por WhatsApp si te interesa alguno |
| CTAs | Ninguno |
| Imagen | Encuentro / cabalgata (asset existente) |

---

## 2. EventList

**Título:** Próximos eventos

### Comportamiento

- Orden: fecha descendente (más lejana/futura primero: Dic → Nov → Oct…).
- Vista inicial: **8 cards** (grilla ~4×2 en desktop).
- Si hay más de 8: botón **Ver todos los eventos →**.
- Al clic: delay ~700 ms con skeleton/spinner; el resto se **agrega debajo**; no se quitan los de arriba; el botón desaparece.

### Empty state (si no hay ítems)

- Mensaje: **Próximos eventos por confirmar.**
- Apoyo: WhatsApp **322 952 2069**.

### EventCard

| Campo | Notas |
| --- | --- |
| Fecha badge | Día + mes; **naranja** si próximo; muted si pasado |
| Imagen | Asset; pasados un poco atenuados / desaturados |
| Título | Nombre |
| Ubicación | Lugar + icono pin |
| CTA | Solo **próximos**: ícono WhatsApp + **Escríbenos** · `wa.me` con mensaje del evento. Pasados: sin CTA. CTA al fondo de la card (`mt-auto`). |

Mensaje tipo: `Hola Ecuestriando, me interesa el evento "…" del …. ¿Me pueden dar más información?`

---

## Datos

Modelo mínimo: `id`, `title`, `date` (YYYY-MM-DD), `location`, `image`.

En fase 1 el array vive en `features/events/data/content.ts` como maqueta. Cuando existan fichas confirmadas, actualizar KB primero.

**Sin** ruta `/events/[slug]` en esta unidad.

---

## Criterios de aceptación

- [ ] `/events` muestra cards (maqueta o datos reales), no stub
- [ ] Hero con 3 highlights y sin botones Agenda/Contáctanos
- [ ] Sin CtaBand
- [ ] CTA WhatsApp solo en eventos próximos (label **Escríbenos** + ícono)
- [ ] Pasados atenuados, badge no primary
- [ ] Máximo 8 visibles al inicio; expand + carga simulada si hay más
- [ ] Orden por fecha descendente
- [ ] Sin páginas de detalle
- [ ] Shell ContactLocation + Footer presentes
