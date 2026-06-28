# ADR-007: CSS Custom Properties & Vanilla CSS Token Architecture

## Context
Enterprise styling solutions must maintain zero runtime overhead, high performance, and effortless theme customizability without forcing heavy runtime CSS-in-JS dependencies.

## Decision
We adopt standard Vanilla CSS with CSS Custom Properties (CSS variables) for design tokens in `@repo/ui`. Components encapsulate styles via clean CSS modules / semantic utility classes tied directly to token variables (`var(--surface)`, `var(--accent)`).

## Consequences
- Zero JavaScript runtime overhead for style calculation.
- Native CSS theme switching by updating custom properties on `:root` or dark mode data attributes.
