# Project memory

## Product intent & audience

- Redesign of Minchi website into a modern, minimal, premium brand experience.
- Showcases two main offerings: **Minchi Operate** and **Minchi Business**.
- Audience: businesses evaluating Minchi products; site must feel production-grade.

## Brand personality & voice

- Minimal, premium, refined; avoid cookie-cutter or generic templates.
- Official Minchi icon (`Minchi_Logo.png`) must be used in all brand-mark contexts.

## Visual design & UX direction

- Framework: Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`.
- Brand mark: `Minchi_Logo.png` is canonical; old standalone "M" letter marks removed site-wide.
- Key pages/sections: Homepage (Operate & Business choice cards), Ecosystem illustration, Operate page, Business page, About page.
- Custom SVG illustrations for conceptual visuals (ecosystem, flow, network, about); brand marks within these use the official icon.
- Ecosystem section: single vertical card telling a top-to-bottom story — Operate ("We manage your information") → Minchi hub ("One platform") → Business ("You manage your operations"). Two labeled connection lines ("Information flows down", "Tools flow down") with one small dot gently moving along each. No chips, side-by-side cards, caption pills, or glow rings. Mobile reads naturally as vertical flow.
- Navigation: desktop nav has "Log in" text link + "Let's Talk" CTA button; mobile menu has "Log in" button above "Let's Talk". Footer has a "Product access" column with "Log in" and "Sign up" links.
- Login/signup links point to external Minchi Business portal (`business.minchihq.com/login`, `business.minchihq.com/signup`).

## Decisions, constraints & rationale

- Do not install extra UI/icon/theme packages beyond template defaults unless explicitly requested.
- Use Lucide React for UI icons; `Minchi_Logo.png` for brand mark only.
- Login/signup access added to nav (desktop + mobile) and footer "Product access" group so users can reach the Business portal from any page.
- Ecosystem motion graphics should be simple and clear; minimal motion (dots along lines) preferred over complex multi-element animations.
- Validation pattern: run typecheck + production build before considering work complete.

## Open questions & assumptions

- Assumed `Minchi_Logo.png` is the only approved brand icon; no alternate lockups or variants provided yet.
- Color/typography system not explicitly defined — currently inferred from existing implementation.
- Responsive breakpoints and accessibility requirements not yet specified.