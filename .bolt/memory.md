# Project memory

## Product intent & audience

- Redesign of Minchi website into a modern, minimal, premium brand experience.
- Showcases two main offerings: **Minchi Operate** and **Minchi Business**.
- Audience: businesses evaluating Minchi products; site must feel production-grade.

## Brand personality & voice

- Minimal, premium, refined; avoid cookie-cutter or generic templates.
- Consistent brand iconography is important — the official Minchi icon (`Minchi_Logo.png`) must be used in all brand-mark contexts.

## Visual design & UX direction

- Framework: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.
- Brand mark: `Minchi_Logo.png` is the canonical icon; old standalone "M" letter marks have been removed site-wide.
- Key pages/sections include: Homepage (Operate & Business choice cards), Ecosystem illustration, Operate page (information-flow + network illustrations), Business page, About page.
- Custom SVG illustrations are used for conceptual visuals (ecosystem, flow, network, about); brand marks within these use the official icon.
- Layouts and motion should remain stable when swapping brand assets.

## Decisions, constraints & rationale

- Do not install extra UI/icon/theme packages beyond the template defaults unless explicitly requested.
- Use Lucide React for UI icons (not for the Minchi brand mark).
- All old M-shaped marks replaced with `Minchi_Logo.png` to ensure brand consistency.
- Validation pattern: run typecheck + production build before considering work complete.

## Open questions & assumptions

- Assumed `Minchi_Logo.png` is the only approved brand icon; no alternate lockups or variants provided yet.
- Color/typography system not explicitly defined — currently inferred from existing implementation.
- Responsive breakpoints and accessibility requirements not yet specified.