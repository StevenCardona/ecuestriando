---
name: Ecuestriando Warm Connection
colors:
  background: '#FFFAF1'
  on-background: '#1B1B1B'
  surface: '#FFFAF1'
  surface-dim: '#F6E7D5'
  surface-bright: '#FFFFFF'
  surface-container-lowest: '#FFFFFF'
  surface-container-low: '#FFFAF1'
  surface-container: '#F6E7D5'
  surface-container-high: '#F0DCC4'
  surface-container-highest: '#E8D0B4'
  on-surface: '#1B1B1B'
  on-surface-variant: '#5C4A3A'
  inverse-surface: '#1B1B1B'
  inverse-on-surface: '#FFFAF1'
  outline: '#C4A882'
  outline-variant: '#E8D0B4'
  surface-tint: '#F57C00'
  primary: '#F57C00'
  on-primary: '#FFFFFF'
  primary-container: '#FFB74D'
  on-primary-container: '#3E1F00'
  primary-hover: '#E65100'
  inverse-primary: '#FFB74D'
  secondary: '#1B1B1B'
  on-secondary: '#FFFAF1'
  secondary-container: '#333333'
  on-secondary-container: '#FFFAF1'
  accent-peach: '#F6E7D5'
  brand-blue: '#1E4DB7'
  brand-blue-soft: '#3D6FD9'
  error: '#BA1A1A'
  on-error: '#FFFFFF'
  error-container: '#FFDAD6'
  on-error-container: '#93000A'
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.01em
  display-hero-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.01em
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
  headline-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
  headline-md:
    fontFamily: Montserrat
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
  headline-sm:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.04em
  label-md:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Montserrat
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.05em
  slogan:
    fontFamily: handwritten script or brand script from logo lockup
    note: Use only for slogan Transformando vidas; do not invent a second script for UI
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.5rem
  lg: 0.75rem
  xl: 1rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

Ecuestriando is a warm, human equestrian school and club in Palmira. The visual system expresses **connection between people and horses**: education, wellbeing, and community — not institutional coldness.

Visual reference: [`design-system.png`](design-system.png). Logo lockup: [`assets/logo.jpg`](assets/logo.jpg).

**Look & feel**

- Warm cream canvas (`#FFFAF1`), soft peach slabs (`#F6E7D5`), orange CTAs (`#F57C00`), near-black text and dark sections (`#1B1B1B`).
- Photography: outdoor light, emotional human–horse moments, real students and therapists — never stock-generic or neon.
- Soft rounded corners on buttons, cards, and media (~8–16px). Calm shadows; no candy multi-layer glow.
- Mobile-first: large tap targets, readable type, single-column collapse by default.

**Do**

- One composition per viewport; brand visible as a hero-level signal on branded surfaces.
- Generous whitespace between sections.
- Shared Header · page body · ContactLocation · Footer on every public page.

**Don’t**

- Purple gradients, neon glow, emoji rows, floating promo stickers on heroes.
- Dashboard chrome, dense newspaper columns, or inventing copy/prices outside the knowledge base.

## Logo

- Stylized black line-art horse head in profile with a **blue butterfly** accent in the neck/mane area.
- Wordmark: **ECUESTRIANDO** — bold condensed sans, all caps, black.
- Slogan under the wordmark: **Transformando vidas**.
- On the provided mark, the lockup sits on a solid orange field; on the site, prefer logo on cream/white or inverted lockups for dark footers — do not stretch or recolor the horse/butterfly independently of approved assets.

Brand pillars from the system sheet: **Educación · Conexión · Bienestar**.

## Colors

| Role | Hex | Use |
| --- | --- | --- |
| Primary (Principal) | `#F57C00` | Primary buttons, key accents, active states |
| Primary hover | `#E65100` | Button / link hover |
| Secondary (Secundario) | `#1B1B1B` | Body text, header/footer slabs, dark “Nosotros” bands |
| Neutral (Neutro) | `#FFFAF1` | Page background |
| Accent peach (Acento) | `#F6E7D5` | Soft section backgrounds, card washes |
| Surface white | `#FFFFFF` | Cards, inputs |
| Brand blue (logo only) | `#1E4DB7` | Rare brand accent tied to the butterfly — not a third primary for everyday UI |

## Typography

| Role | Family | Notes |
| --- | --- | --- |
| Titles / display | **Playfair Display** | Hero and section headlines |
| UI / nav / labels | **Montserrat** | Navigation, buttons, chips |
| Body / forms | **Inter** | Paragraphs, form fields, long copy |

Mobile: drop display sizes aggressively; keep line-height generous for readability on phone.

## Layout & Spacing

- 12-column fluid grid; max content width ~`1280px` (`max-w-7xl`).
- Breakpoints: Mobile `< 768px`, Tablet `768–1024px`, Desktop `> 1024px`.
- Mobile outer margin `1.25rem`; desktop margins up to `3rem`; gutters `1–1.5rem`.
- Vertical rhythm: `space-xl`–`space-2xl` between major sections.

## Elevation & Depth

- **Level 0:** Flat cream/dark sections; hairline borders where needed (`#E8D0B4` / translucent white on dark).
- **Level 1 (cards):** Soft warm shadow, e.g. `0 2px 8px -2px rgba(27, 27, 27, 0.08), 0 1px 3px rgba(27, 27, 27, 0.04)`.
- **Level 2 (hover):** Slight lift with a whisper of orange tint in the shadow.
- **Level 3 (sticky header / drawer / modal):** Deeper charcoal shadow for chrome.

## Shapes

Soft rounded system: `rounded-lg` (~8px) default for buttons and inputs; `rounded-xl` (~12–16px) for cards and media. `rounded-full` only for avatars, dots, and circular icon buttons.

## Components

### Section eyebrow (ceja)

Small Montserrat uppercase label in primary orange (`#F57C00`), preceded by a short horizontal rule (~24px) in the same color. Shared as `SectionEyebrow`. Use above section titles and optional hero overlines — do not invent alternate eyebrow treatments per page.

### Buttons

- **Primary:** Solid `#F57C00`, white label, optional right arrow; hover `#E65100`.
- **Secondary:** White / cream fill, orange border and text, optional arrow.
- Min height comfortable for thumbs on mobile (~44px).

### Cards

- Rounded media + title overlay or caption; light shadow; image zoom on hover (`scale(1.03)` with overflow hidden) where interaction exists.
- Prefer photography cards over abstract icon-only tiles for programs.

### Forms

- White fields, subtle border, thin labels; focus ring in primary orange (2px, low blur).
- Shared **ContactLocation** shows channels (phone, email, address) + WhatsApp CTA over photography; no mailto form in the shell. Dedicated Contact page can expand patterns later.

### Icons

Thin line icons from the system sheet themes:

- Caballos (horse)
- Bienestar (heart)
- Eventos (calendar)
- Comunidad (people)

Use Lucide (or matching stroke icons) in product UI; keep stroke weight consistent.

### Navigation & shell

- **Header:** Brand lockup left; desktop nav (Inicio, Escuela, Equinoterapia, Nosotros, Eventos, Contacto); primary CTA (e.g. Agenda tu clase → WhatsApp). Mobile: hamburger + side drawer — no bottom tab bar unless later specified.
- **ContactLocation** (above footer, every public page): photo band with address, phone, email, WhatsApp CTA, Maps link (optional embed when URL exists).
- **Footer:** Dark secondary background, lockup, nav, contact facts, slogan treatment.

## Motion & loading

- Prefer 2–3 intentional motions (e.g. subtle hero fade, card hover, drawer) — not noise.
- **Page loader:** branded, lightweight; concept is a horse moving side-to-side (or similar equestrian motion) while route/content loads. Keep animation CSS/SVG-based; do not block LCP with heavy assets.

## Performance & SEO (design implications)

- Heroes are full-bleed LCP candidates: one priority image, reserved aspect box, no overlay sticker clutter.
- Below-fold images lazy-load with stable aspect ratios (no layout shift).
- One clear `h1` per page; section headlines do not compete with brand on the first viewport.
- Touch-first spacing and contrast for outdoor/sunlit mobile reading.

## Source assets

| Asset | Path |
| --- | --- |
| Design system sheet | [`design-system.png`](design-system.png) |
| Logo | [`assets/logo.jpg`](assets/logo.jpg) |
| Mobile mockup (ref visual) | [`mobile/design.png`](mobile/design.png) — ritmo/estructura; copy y hechos solo desde KB + specs |
| Future desktop mockups | [`web/`](web/) |
