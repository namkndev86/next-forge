# Enterprise Testing Strategy & Architecture Pyramid

High-quality enterprise software relies on a balanced testing pyramid that provides high confidence, fast feedback loops, and robust regressions prevention.

## The Testing Pyramid

```text
       /\
      /  \     E2E Tests (Playwright)
     /----\    Integration Tests (React Testing Library)
    /------\   Unit Tests (Vitest)
   /--------\  Architecture Tests (ESLint Boundaries)
```

## Testing Levels & Technology Allocation

| Testing Level | Primary Engine | Focus Scope | Target File Pattern |
| --- | --- | --- | --- |
| **Unit Testing** | Vitest | Core services, API clients, utilities, RBAC functions. | `*.test.ts` |
| **Component Testing** | Vitest / React Testing Library | UI design primitives (`@repo/ui`). | `*.test.tsx` |
| **E2E Testing** | Playwright | Full user flows across production Next.js builds. | `e2e/*.spec.ts` |
| **Architecture Testing** | ESLint / Boundaries | Layer isolation and circular dependency prevention. | CI Lint Check |
