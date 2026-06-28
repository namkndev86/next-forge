# ADR-001: Monorepo Architecture & Layered Boundaries

## Context
Enterprise applications require long-term maintainability, strict separation of concerns, and clear ownership boundaries as engineering teams scale. Monorepo architectures enable clear sharing of design systems and tooling configurations while isolating application logic.

## Decision
We adopt a **Turborepo + pnpm workspace** monorepo architecture with explicit domain layering within application apps:

1. **Workspace Top-Level Directories**:
   - `apps/`: Next.js applications (e.g. `apps/web`).
   - `packages/`: Shared business/UI packages (`@repo/ui`, `@repo/config`).
   - `tooling/`: Standardized developer configs (`@repo/typescript`, `@repo/eslint-config`).
   - `docs/`: System architecture documentation and ADR records.
   - `scripts/`: Development generators and automation scripts.

2. **Application Domain Layering (`apps/web/src/`)**:
   - `app/`: Next.js presentation routes and page handlers.
   - `modules/`: Self-contained business domain capabilities.
   - `shared/`: Domain-agnostic UI primitives and utilities.
   - `core/`: Application kernel, infrastructure, and contracts.

## Consequences
- Prevents circular dependencies and god folders.
- Accelerates onboarding through predictable structure.
- Prepares repository for scaling from single-app to multi-app monorepo seamlessly.
