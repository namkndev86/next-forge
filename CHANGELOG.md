# CHANGELOG

All notable changes to the Next Forge enterprise reference architecture are documented in this file.

## [1.0.0] - 2026-06-28

### Added
- **Foundation & Governance**: Monorepo workspace setup using pnpm and Turborepo with shared tooling packages (`@repo/typescript`, `@repo/eslint-config`).
- **Architectural Rules Engine**: Enforced layer boundaries (`app` -> `modules` -> `shared` -> `core`) via `eslint-plugin-boundaries` and circular dependency detection.
- **Application Kernel**: Created `@repo/core` infrastructure powering telemetry, logging, monitoring, and Zod environment configuration in `@repo/config`.
- **Design System**: Created `@repo/ui` standalone design system package styled with vanilla CSS custom property tokens.
- **Data & State**: Integrated TanStack Query asynchronous state management and Zustand global client stores.
- **Auth & RBAC**: Implemented vendor-agnostic session contexts, role evaluation engines (`hasPermission`), and declarative `AuthGuard` UI primitives.
- **Reference Modules**: Scaffolded domain Bounded Context modules (`dashboard`, `users`, `settings`, `auth`) in `apps/web/src/modules/`.
- **Testing Platform**: Integrated native ESM Vitest test runner across packages for ultra-fast unit and component testing.
- **Observability Platform**: Added Web Vitals tracking, distributed correlation tracing headers, and kernel health status reporting.
- **Security Baseline**: Added Content Security Policy (CSP) builders, secure HTTP response headers, and runtime XSS input sanitization.
- **DX & Automation**: Created code generator CLI scripts (`scripts/generate-module.js`) and architecture validation checks.
- **Open Source Excellence**: Published comprehensive community governance assets (`README.md`, `CONTRIBUTING.md`, `LICENSE`, `.github/` templates).
- **AI-Native Platform**: Established persistent AI agent memory systems (`.ai-memory/`) and system operating guidelines (`AGENTS.md`).
