# AGENTS — Specs y maquetación (fase 1)

Contrato para humanos y agentes que escriban o implementen a partir de estos specs. Cursor: el [`AGENTS.md`](../../AGENTS.md) de la raíz remite aquí.

---

## Antes de tocar nada

1. Leer [`README.md`](README.md) → [`phase-1/components.md`](phase-1/components.md) → el **spec abierto** de la unidad → [`../context/phase-1/progress.md`](../context/phase-1/progress.md).
2. Hechos solo desde [`../context/knowledge-base/ecuestriando.md`](../context/knowledge-base/ecuestriando.md).
3. Visual solo desde [`../design/DESIGN.md`](../design/DESIGN.md).
4. Arquitectura y rutas: [`../context/phase-1/architecture.md`](../context/phase-1/architecture.md).

---

## Una sola identidad visual

- Tokens: primary `#F57C00`, secondary `#1B1B1B`, cream `#FFFAF1`, peach `#F6E7D5`.
- Tipografía: Playfair Display (display) · Montserrat (UI/labels) · Inter (body).
- Botones: un **Primary** y un **Secondary** compartidos (`shared/components/ui`). No reinventar colores, radios ni hover por página.
- Diálogos / drawers / skeletons: solo los compartidos.
- Iconos UI: Lucide. Marcas de marca (WhatsApp, etc.): brand-icons compartidos.
- Alineación de hero y títulos de sección: **centrado en mobile, izquierda desde `lg`** (`text-center lg:text-left`). Misma regla en todas las páginas.

---

## Secciones = catálogo

- Cada bloque del cuerpo de una página **debe** mapear a un id de [`phase-1/components.md`](phase-1/components.md).
- Permitido: cambiar copy, media, orden y variante documentada.
- Prohibido: CSS/clases “especiales” para una sola página, nuevas variantes inventadas en el momento, o un card/banner distinto al del sistema.
- Cards, banners, FAQ, galerías, reseñas, pricing, CTA bands: **reutilizar** el mismo componente; el contenido cambia.

---

## Shell obligatorio

Toda página pública:

1. **Header** — BrandLockup · nav (labels ES, href EN) · CTA “Agenda tu clase” → WhatsApp `322 952 2069` · mobile hamburger + drawer.
2. **Body** — solo secciones del catálogo según el spec de la página.
3. **ContactLocation** — canales (dirección, teléfono, correo) + CTA WhatsApp + enlace Maps (o embed si hay URL). **Sin formulario mailto.** Mismo bloque en todas; no duplicar mapa en el body de Contacto.
4. **Footer** — fondo secondary, lockup, nav, dirección KB, teléfono, correo, slogan “Transformando vidas”.

Contacto canónico UI: **km 1 vía a Pradera, Palmira, Valle del Cauca** · **322 952 2069** · **Ecuestriando@gmail.com**. Ignorar teléfono/correo de ejemplo del PNG del design system.

---

## Copy y datos honestos

- Español (`es-CO`) en UI. Inglés en rutas, carpetas, identificadores de código.
- Headlines de producción: de la KB o `[por confirmar]`.
- No inventar: número de estudiantes, reseñas, fechas de eventos, tarifas de equinoterapia, bios de equipo, URLs de mapa/video/redes.
- Si el bloque depende de datos faltantes: estado vacío / mensaje “por confirmar” — no relleno falso.

---

## SEO y performance (cuando se implemente)

- Un solo `h1` por página (el del PageHero salvo que el spec diga lo contrario).
- `generateMetadata` por ruta; `sitemap` / `robots`.
- Hero: imagen `priority` + aspect box. Resto: lazy + ratios estables.
- PageLoader ligero (CSS/SVG); no bloquear LCP con assets pesados.

---

## Disciplina de specs

- Un archivo = una unidad de entrega (`00-foundation` → `01-home` → …).
- Specs = documentación. No escribir código de aplicación “por adelantado” en esta carpeta.
- Al cerrar una unidad: actualizar [`progress.md`](../context/phase-1/progress.md).
- Si un dato de la KB cambia: actualizar KB primero, luego el spec afectado.
