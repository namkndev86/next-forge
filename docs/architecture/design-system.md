# Enterprise Design System Architecture (`@repo/ui`)

The design system provides domain-agnostic UI components, design tokens, typography scales, spacing rules, and theme abstractions across all enterprise monorepo applications.

## Design Tokens Schema
Design tokens are exposed via CSS custom properties in `@repo/ui/tokens.css`:
- **Color Tokens**: Surface backgrounds, text contrast, borders, primary accent gradients, and feedback semantics (`success`, `warning`, `destructive`).
- **Typography Scale**: Standardized font families, font weights (`regular`, `medium`, `semibold`, `bold`), and line-height values.
- **Spacing Scale**: 4px grid system tokens (`--space-1` to `--space-16`).
- **Radii Tokens**: Border radius primitives (`--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-full`).
