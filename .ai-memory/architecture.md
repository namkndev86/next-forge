# System Architecture Reference

## Overview
This repository serves as an enterprise-grade reference architecture for Next.js web applications, following domain-oriented design and feature-driven boundaries.

## Architectural Layers
- `apps/`: Application entrypoints (e.g. Next.js App Router applications).
  - `src/app/`: Next.js routing layer, pages, and API handlers.
  - `src/modules/`: Business domain boundaries and capabilities.
  - `src/shared/`: Reusable primitives, UI components, utilities (no business logic).
  - `src/core/`: Application kernel, infrastructure services, and global contracts.
- `packages/`: Shared packages across applications (UI library, config packages, core types).
- `tooling/`: Shared tool configurations (ESLint, Prettier, TypeScript, Tailwind).
- `docs/`: Human-facing documentation and architectural records.
- `scripts/`: Development and code-generation scripts.

## Dependency Graph & Rules
- `modules` -> `shared`, `core`
- `app` -> `modules`, `shared`, `core`
- **Forbidden**: `shared` -> `modules`/`app`, `modules` cross-coupling, circular dependencies.
