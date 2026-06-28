# Engineering & Coding Conventions

## Code Style & Standards
- **TypeScript**: Strict mode enabled. No `any` types allowed. Use explicit return types on public exports.
- **Imports**: Use absolute path aliases (`@/modules/...`, `@/shared/...`, `@/core/...`).
- **Exports**: Use explicit named exports or controlled barrel exports.
- **Naming**:
  - Components: `PascalCase`
  - Hooks: `useCamelCase`
  - Utilities & Modules: `kebab-case` or `camelCase` based on layer conventions.

## Feature Driven Conventions
- Every module in `src/modules/<domain>` must encapsulate its components, hooks, services, and types.
- Shared primitives live strictly in `src/shared/` and must remain domain-agnostic.
