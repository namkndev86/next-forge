# Layer Definition & Governance Rules

This document outlines the operational responsibilities and governance constraints for each application layer.

---

## 1. Routing Layer (`src/app/`)

### Responsibilities
- Next.js App Router presentation handlers (`page.tsx`, `layout.tsx`, `route.ts`, `loading.tsx`, `error.tsx`).
- Top-level application providers and global layouts.
- Route-level data fetching orchestration.

### Constraints
- Must not contain complex business logic or raw data transformations.
- Must delegate business capabilities to domain modules in `src/modules/`.

---

## 2. Domain Modules Layer (`src/modules/`)

### Responsibilities
- Domain-driven feature implementation (e.g., `auth`, `user-profile`, `dashboard`).
- Feature-specific UI components, custom hooks, services, and schemas.
- Module encapsulation using a strictly exported public API via `index.ts`.

### Constraints
- Cannot import from `src/app/`.
- Cannot import directly from another domain module (`src/modules/<other-domain>`).

---

## 3. Shared Primitives Layer (`src/shared/`)

### Responsibilities
- Reusable UI elements (Buttons, Inputs, Modals, Badges).
- Generic utility functions (date formatting, string manipulation).
- Domain-agnostic UI hooks (`useMediaQuery`, `useDebounce`).

### Constraints
- Must remain pure and business-agnostic.
- Cannot import from `src/modules/`, `src/core/`, or `src/app/`.

---

## 4. Application Kernel Layer (`src/core/`)

### Responsibilities
- Infrastructure clients (HTTP client, API abstractions).
- Telemetry, logging, and error monitoring singletons.
- Global security headers, CSP, and runtime environment configuration.

### Constraints
- Cannot import from `src/modules/`, `src/shared/`, or `src/app/`.
