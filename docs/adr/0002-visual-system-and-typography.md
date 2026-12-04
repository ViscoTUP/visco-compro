---
status: accepted
---

# Modern Builder Visual System, Verified Logo Tokens, and Mobile-Native Baseline

`visco-compro` adopts a light-mode "Modern Builder / Craft Tech" visual direction using `Plus Jakarta Sans` (headings), `Inter` (body), and `JetBrains Mono` (technical metadata/tags), paired with exact hex tokens extracted from the `Visco TUP` logo assets (`#1135A7` navy wordmark, `#EDB3FD` lilac accent, `#77AEFD` orbit, and `#1B4EF5` WCAG-compliant primary CTA) plus mandatory `mobile-native` CSS rules.

## Considered Options

- **Option 1 (Chosen): Modern Builder light system (`Plus Jakarta Sans` + `Inter` + `JetBrains Mono`) with architectural hairlines and interactive 4-Path tabs.** Inspired by live research on Stripe (two-tone hero H1), Clerk (4-tab switcher collapsing `2x2` on mobile), Dicoding (3-stage "Fondasi -> Praktik -> Akselerasi AI" stepper), Dub.co (clean light surface + grid), and Hack Club / MLH (authentic student proof).
- **Option 2 (Rejected): `Montserrat + Inter` with Calm Company Fund offset cards.** `Montserrat` paired with generic bento cards produced an "AI template / Stitch slop" look in `Visco.fig`, and `calmfund.com` failed SSL verification (`net::ERR_SSL_PROTOCOL_ERROR`).
- **Option 3 (Rejected): Editorial Serif + Mono (Mintlify / Hack Club style).** Strong character, but less aligned with Visco's geometric tech wordmark than `Plus Jakarta Sans`.

## Consequences

- `docs/design/DESIGN.md` (Draft 0.1) is retired; `docs/design/DESIGN-COMPRO.md`, `docs/design/design-tokens.css`, and `docs/brand/BRAND-GUIDELINES.md` are the single design source of truth.
- `Visco TUP/` currently only contains raster PNG exports; SVG exports of the V+orbit mark and full lockup remain a release prerequisite before production implementation.
- All mobile viewports (`390px`) must enforce `100svh` hero sizing, `@media (hover: hover) and (pointer: fine)` hover gating, `touch-action: manipulation`, and `-webkit-tap-highlight-color: transparent`.
