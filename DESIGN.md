---
name: MIO & PORTEL Advocacia
description: The corporate reception of a modernist office tower — deep petrol fields, brand-blue active panels, structural hairlines, editorial Bodoni display over a functional grotesque.
colors:
  petrol: "#062E3C"
  brand: "#016087"
  structure: "#244D5B"
  mist: "#A9C7D2"
  ice: "#E8EEED"
  mineral: "#F5F7F5"
  white: "#FFFFFF"
  petrol-deep: "#031F2B"
typography:
  display:
    fontFamily: "\"Bodoni Moda\", \"Bodoni 72\", Didot, serif"
    fontSize: "clamp(3rem, 4.3vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "\"Bodoni Moda\", \"Bodoni 72\", Didot, serif"
    fontSize: "clamp(2.5rem, 4.5vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "\"Bodoni Moda\", \"Bodoni 72\", Didot, serif"
    fontSize: "clamp(1.85rem, 2.7vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "\"Archivo\", \"Avenir Next\", \"Segoe UI\", sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "\"Archivo\", \"Avenir Next\", \"Segoe UI\", sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.14em"
components:
  button-light:
    backgroundColor: "{colors.ice}"
    textColor: "{colors.petrol}"
    padding: "0.9rem 1.35rem"
    height: "52px"
  button-light-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.petrol}"
  text-link:
    textColor: "{colors.ice}"
    height: "44px"
  text-link-hover:
    textColor: "{colors.mist}"
  nav-link:
    textColor: "{colors.mist}"
    height: "44px"
    typography: "{typography.label}"
  nav-link-hover:
    textColor: "{colors.ice}"
  nav-contact:
    backgroundColor: "{colors.ice}"
    textColor: "{colors.petrol}"
    padding: "0 1rem"
    height: "44px"
  nav-contact-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.petrol}"
---

# Design System: MIO & PORTEL Advocacia

## Overview

**Creative North Star: "Recepção corporativa" (The Corporate Reception)**

The site behaves as the reception and directory of a modernist corporate tower: it orients with precision, presents the people, and keeps contact immediate. Large flat fields of deep petrol and brand blue stand in for glass and lacquered panels; thin structural hairlines stand in for mullions and brushed metal. The direction contract's "blued glass" and "brushed metal" are realized purely tonally — the build is matte, flat color with no gradients, texture, or translucency.

The layout is editorial and asymmetric. A narrow index rail (36%) carries the section heading; a wide field (64%) carries the content, separated by a 1px hairline. The vector MP monogram appears at architectural scale in the hero; the real team portraits carry the human texture. Content is fully legible without JavaScript or motion — animation only ever changes light and state, never reveals or hides information.

The page refuses the generic centered law-firm hero and the category's clichés. There is no gold, no scales, no gavel, no stock photography, no rounded cards, no drop shadows.

**Key Characteristics:**
- Deep petrol fields (`{colors.petrol}`) alternating with mineral and ice reading planes.
- Bodoni Moda editorial display against Archivo functional grotesque; both self-hosted WOFF2.
- 1px structural hairlines and perfectly square corners; zero border-radius and (except one) zero shadows.
- Numbered wayfinding indices and roman-numeral cadence in the values sequence.
- Real team portraits at protagonist scale (4:5 frames, face-focused, `object-position: center 20%`).
- Direct external contact everywhere (WhatsApp, phone, mailto); a fixed WhatsApp bar follows the scroll on mobile.

## Colors

A cool, desaturated blue-green family: one deep petrol field tone, one brand blue for active moments, one structural blue for text and lines on light, one mist for text and lines on dark, and three near-whites for reading surfaces.

### Primary
- **Azul da Marca** (`{colors.brand}`): the canonical brand blue, measured from the supplied logo artwork. Marks active moments: the hero MP panel, hovered directory rows, section indices, numerals (`01`–`06`), selection background, scrollbar thumb, and links/body emphasis on light surfaces. Never a decorative wash on inert content.

### Secondary
- **Petróleo Profundo** (`{colors.petrol}`): the signature field color. The fixed header, hero, values, and contact sections are petrol; it is also the default body text color on light surfaces. On dark fields, text flips to ice and mist.

### Tertiary
- **Azul Estrutural** (`{colors.structure}`): secondary text on light surfaces (lede paragraphs, card descriptions, legal body) and the base hue of light-context hairlines, drawn at 25–30% opacity (`rgb(36 77 91 / 25%)` and up).
- **Névoa Azulada** (`{colors.mist}`): secondary text, numerals, and icons on dark fields, and the base hue of dark-context hairlines (`rgb(169 199 210 / 25%)` and down to 18%).

### Neutral
- **Gelo** (`{colors.ice}`): inverted text on petrol, the light-button surface, and the practice-directory section background.
- **Branco Mineral** (`{colors.mineral}`): the page background and the default reading field.
- **Branco Puro** (`{colors.white}`): the hover state of ice surfaces (buttons, nav contact, directory links) and selection text.
- **Petróleo Abissal** (`{colors.petrol-deep}`): the footer field — the darkest tone in the system, one step below petrol.

### Named Rules
**The Active Panel Rule.** Brand blue appears only as active surfaces — the hero monogram panel, hovered practice rows, section indices, and the text cursor's selection. Inert surfaces are petrol, mineral, or ice; brand blue never backgrounds passive content.

**Never State By Blue Alone.** Brand blue never communicates selection or state by itself. Current navigation pairs `aria-current` with an underline (and an em-dash on mobile), practice rows invert their entire row, and focus always shows the 3px outline.

## Typography

**Display Font:** Bodoni Moda (with `"Bodoni 72"`, Didot, serif) — self-hosted `bodoni-moda-latin.woff2`, weights 400–600, `font-display: swap`.
**Body Font:** Archivo (with `"Avenir Next"`, `"Segoe UI"`, sans-serif) — self-hosted `archivo-latin.woff2`, weights 400–700.

**Character:** A high-contrast editorial serif speaks only at display scale; a neutral grotesque carries every functional word. The pairing mirrors the world's thesis — reception-desk precision (Archivo) under boardroom signwriting (Bodoni Moda). The logo and monogram are always the supplied vector artwork, never typeset text.

### Hierarchy
- **Display** (Bodoni Moda 400, `clamp(3rem, 4.3vw, 4.25rem)`, line-height 1.04, −0.035em): hero H1, capped at ~13.5ch and balance-wrapped. The legal page's H1 scales to `clamp(3rem, 5vw, 5rem)`.
- **Headline** (Bodoni Moda 400, `clamp(2.5rem, 4.5vw, 4.5rem)`, line-height 1.08, −0.035em): section H2s, capped at ~13ch; the contact H2 tightens to 12ch.
- **Title** (Bodoni Moda 400, `clamp(1.85rem, 2.7vw, 2.5rem)`, line-height 1.15, −0.025em): service-bay and practice-area H3s; team names run slightly larger (`clamp(1.9rem, 3vw, 2.75rem)`), practice rows slightly smaller (`clamp(1.55rem, 2.5vw, 2.15rem)`).
- **Lead** (Bodoni Moda 400/500, `clamp(1.85rem, 3vw, 2.65rem)`, line-height 1.28, −0.02em): the editorial opening statement of a section's content field; its `<strong>` switches to brand blue at weight 500.
- **Body** (Archivo 400, 1rem, line-height 1.65): default; institutional paragraphs run 0.9375rem at line-height 1.7, capped at 65ch. Hero intro is `clamp(1rem, 1.35vw, 1.125rem)` at 55ch.
- **Label** (Archivo 500–600, 0.6875rem, line-height 1.4, 0.08–0.32em tracking, uppercase): wayfinding indices, nav links, directory labels, OAB numbers, contact labels, footer headings, and the location line.

### Named Rules
**The Two-Voice Rule.** Bodoni Moda is reserved for display-scale moments (display, headline, title, lead, values, numerals on dark). Archivo carries everything functional. Neither substitutes for the other, and no third typeface enters the system.

**Tighten As It Grows.** Display sizes are capped in ch (13.5ch H1, 13ch H2) and balance-wrapped; tracking tightens to −0.035em as size climbs. Body text never exceeds ~68ch.

## Layout

The spatial model is a fixed header plus full-bleed stacked bands, each band a flat color field. Content lives in a 1380px container (`--container`) with fluid inline padding (`clamp(1.5rem, 4vw, 4rem)`). Section rhythm is `clamp(5rem, 9vw, 9rem)` vertical padding (4.5rem fixed at ≤720px).

Editorial sections split **36% index rail / 64% content field**: hero grid, about, values, contact, and the legal page all use `minmax(260–360px, 36%) minmax(0, 1fr)` columns divided by a 1px hairline on the rail's right edge. The practice directory is a single-column ledger of rows; services are a 3-column bordered grid; the team is 2-up; the footer is `1.6fr / 0.7fr / 1fr`. The contact section inverts the split (`1fr / minmax(360px, 0.95fr)`).

The header is fixed at 84px (72px ≤720px) and petrol; `scroll-padding-top` equals its height so anchors never land under it. Focus is moved to the target section after in-page navigation.

Responsive behavior at four breakpoints:
- **≤1050px:** locale tag hides; nav links loosen; hero content padding compresses.
- **≤900px:** every split collapses to one column — the hairline divider moves from the rail's left edge to the top edge of the content field; services stay 3-up; practice rows reflow to `2.5rem / 1fr / marker` with the description wrapping under the title.
- **≤720px:** the mobile menu takes over (native popover, see Components); the hero stacks promise-and-action first, MP panel second; the directory becomes a 2-column grid; services, team, contact grid, and footer stack; a fixed WhatsApp bar appears and `body` gains `padding-bottom` for it.
- **≤380px:** brand wordmark shrinks and hides its subtitle; H1 floors at 2.55rem; hero actions go full-width.

The header carries the only "sticky" behavior; there are no sticky rails or sidebars. Horizontal overflow is guarded (`min-width: 280px`, `overflow-wrap: anywhere` on contact data).

## Elevation & Depth

The system is flat. Depth is conveyed entirely by tonal layering — petrol-deep footer below petrol bands below brand-blue active panels, rising through structure and mist to ice and mineral reading planes — plus 1px hairlines that read as structure. There is no card elevation, no lift on hover, no ambient shadow field.

A single shadow exists in the build: the mobile contact bar (`box-shadow: 0 8px 24px rgb(0 0 0 / 22%)`), a functional float above content. Do not extend it elsewhere.

### Named Rules
**The Flat Reception Rule.** Surfaces are flat at rest and stay flat in every state. The only permitted depth cues are tone shifts, hairlines, and the one mobile-bar shadow; hover changes background color, never elevation.

## Shapes

Every corner in the build is square — zero `border-radius` anywhere, including buttons, the nav contact pill (a padded rectangle, not a rounded chip), panels, and frames. Form language is drawn entirely from:

- **1px structural hairlines**, tinted from structure blue on light contexts (`rgb(36 77 91 / 25%)` up to 30%) and mist on dark contexts (`rgb(169 199 210 / 18–30%)`).
- **Full-bleed rectangular color fields** — the hero MP panel, the dark section bands, the footer.
- **A 4:5 portrait frame** for team photography (`aspect-ratio: 4 / 5`, cover, `object-position: center 20%`).
- **Bespoke 1.4px-stroke SVG markers**: one diagonal arrow used everywhere (buttons, links, directory rows), one down-arrow for "conhecer a atuação", one up-arrow for "voltar ao topo", and a two-line glyph for the menu toggle. Inline SVG only; no icon fonts.

### Named Rules
**The Square Edge Rule.** All corners stay square (0 radius). Structure comes from lines and fields, never from curves; if a design wants softness, it must come from tone, not geometry.

## Components

All state transitions run 180ms on `--ease: cubic-bezier(0.22, 0.61, 0.36, 1)` (color and background-color). Focus is `:focus-visible` with a 3px `currentColor` outline, offset 5px. Touch targets are ≥44px (nav links, toggles, footer links); primary buttons are 52px tall.

### Buttons
- **Shape:** square-cornered rectangle, 1px border (0 radius).
- **Primary (light):** the only button variant — ice background and border (`{colors.ice}`), petrol text (`{colors.petrol}`), Archivo 600 at 0.875rem, min-height 52px, padding 0.9rem 1.35rem, inline-flex with 0.75rem gap for the arrow marker. Used on every dark field (hero, contact, mobile bar variant).
- **Hover / Focus:** background and border flip ice → white (`{colors.white}`), text stays petrol; 180ms ease. Dark-on-light variants do not exist in the build.
- **Mobile contact bar:** a fixed full-width-minus-margins instance (ice, petrol text, 1px mist border, 52px tall) that appears only between 65% of the hero and the contact section, with the system's single shadow.

### Text Links
- **Style:** inline-flex, 44px min-height, Archivo 500 at 0.875rem, no underline by default — a 1px `currentColor` bottom border is the permanent rule.
- **Color:** contextual — ice on petrol (hero, contact, footer), petrol on mineral (team emails); hover shifts to mist on dark, and to brand-contextually on light.
- **Arrows:** every action link carries the diagonal-arrow marker at 1em.

### Navigation
- **Bar:** fixed 84px petrol header, 1px mist-25% bottom hairline; monogram (34×31px, forced white via `filter`) + Bodoni Moda wordmark with a tracked "ADVOCACIA" subtitle; centered links; "Maringá · PR" locale at right.
- **Links:** Archivo 500, 0.6875rem, +0.08em, uppercase, mist; hover and `aria-current` turn ice and draw a 1px underline that scales in from the left (180ms).
- **Contact item:** an inverted ice rectangle (petrol text, 44px tall, 1rem inline padding) that flips to white on hover — the header's only filled control.
- **Mobile (≤720px):** the link list is a native `popover="auto"` panel dropping below the header with a `rgb(3 31 43 / 45%)` backdrop; a "Menu" toggle (`aria-expanded`, 20×12px line glyph) drives it. Without popover support, a class-based fallback (`is-open`, backdrop omitted) with outside-click and Escape closing takes over; Escape/outside-click also close the native popover, and focus returns to the toggle. Links close the menu on selection; a section-scrolling `IntersectionObserver` (rootMargin −22%/−62%) keeps `aria-current` synced; on mobile the current link gains an em-dash prefix instead of the underline.

### Practice Directory Rows
- **Style:** ledger rows on ice — 1px structure-28% top border each (28% line above and below the list), grid `3rem / minmax(230px, 1.1fr) / 1fr / 1.25rem` aligned to baseline with 1–3rem gaps; numeral in brand blue (tabular), Bodoni Moda title, 54ch structure description, 45%-opacity arrow marker at right.
- **State:** hover/focus inverts the entire row to brand blue with ice text (numeral included) and full-opacity marker — the row lights up; nothing moves. 180ms ease.

### Services Bays
- **Style:** three equal columns built purely from 1px structure-30% borders (top/left on the grid, right/bottom on cells) on mineral — no card chrome, no radius, no shadow; min-height 390px, padding `clamp(1.75rem, 3vw, 2.75rem)`, flex column.
- **Content:** brand-blue numeral with a 4rem gap below, Bodoni Moda title, structure description (48ch), and a brand-blue uppercase caption pinned to the bay's foot by `margin-top: auto`.
- **State:** hover swaps the cell background mineral → ice (180ms); nothing else changes.

### Team Cards
- **Frame:** 4:5 photo frame (ice placeholder background) with the real portrait, name in Bodoni Moda `clamp(1.9rem, 3vw, 2.75rem)`, brand-blue OAB line (`0.6875rem`, +0.14em, uppercase), and a text-link email at right (stacks below the name ≤900px).
- **Imagery:** real portraits only — `object-fit: cover`, `object-position: center 20%`, declared dimensions, lazy below the fold. No silhouettes, crops-as-graphics, or stock stand-ins.

### Contact Grid
- **Style:** on petrol, a 2×2 (`1fr` each ≤720px) grid of 145px-min cells drawn with 1px mist-25% borders (top/left on the grid, right/bottom on cells); each cell pairs a mist uppercase label with an ice link or address block at 0.875rem, wrapping anywhere.

### Hero Directory Strip
The band below the hero fold: a title cell ("Áreas de atuação" over a "Diretório / 01—06" index line) plus linked cells for the first three practice areas, divided by 1px mist-25% lines on petrol. Each cell stacks an uppercase tracked index line over a Bodoni Moda title (`clamp(1.25rem, 2vw, 1.75rem)`); hover/focus inverts the whole cell to ice with petrol text and structure-blue index, 180ms. At ≤720px the strip reflows to a 2-column grid with the title cell full-width. The same numbered-index idiom labels every section ("01 / O escritório" … "06 / Contato", brand blue on light, mist on dark), and the values sequence counts in Bodoni Moda roman numerals (`i.` … `v.`).

## Do's and Don'ts

### Do:
- **Do** split editorial sections 36% index rail / 64% content field with a 1px hairline between them.
- **Do** keep every corner square and every surface flat; use tone and hairlines for structure.
- **Do** reserve brand blue (`{colors.brand}`) for active panels, indices, numerals, and selection — and always pair state with an underline, full-row inversion, or focus outline.
- **Do** keep contact direct and visible: WhatsApp button in the hero and contact section, phone/mailto links, and the mobile contact bar between them.
- **Do** preserve the type contract: Bodoni Moda at display scale only, Archivo for everything functional, self-hosted WOFF2 with system fallbacks.
- **Do** keep transitions at 180ms on the standard ease and honor `prefers-reduced-motion` by removing them.
- **Do** use the real vector monogram/signature artwork (`mark.svg`, `mark-white.svg`, `logo-white.svg`) — never typeset the logo.

### Don't:
- **Don't** round corners, add drop shadows (the mobile contact bar's is the sole exception), or use gradients and glass/translucency effects.
- **Don't** use gold, scales, gavels, column imagery, or stock photography — the world's only imagery is the real team portraits.
- **Don't** let the panels degrade into a generic centered hero or a uniform card grid; the asymmetric split and ledger rows are the layout.
- **Don't** set body copy in Bodoni Moda or headings in Archivo, and don't introduce a third typeface.
- **Don't** hide content behind interaction: every section renders fully without JavaScript, and motion only changes light and state.
