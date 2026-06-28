# ADR-006: Standalone Design System Monorepo Package

## Context
Multiple web applications in an enterprise monorepo require consistent UI styling, accessibility standards, and reusable component primitives. Inlining component primitives inside application routes causes code duplication and visual fragmentation.

## Decision
We establish `@repo/ui` as an independent monorepo workspace package hosting all domain-agnostic UI primitives, design tokens, and theme definitions.

## Consequences
- Single source of truth for visual components and design tokens across all monorepo applications.
- Speeds up application development by providing pre-built, accessible primitives (`Button`, `Input`, `Card`, `Badge`, `Spinner`).
