# Feature Module Isolation & Boundary Rules

Feature modules represent bounded contexts in Domain-Oriented Design. Tight coupling between modules degrades code maintainability and hinders parallel developer velocity.

## Module Structure Template
Every module in `src/modules/<module-name>/` must strictly follow this internal structure:

```text
src/modules/<module-name>/
├── components/       # Private module components
├── hooks/            # Private module hooks
├── services/         # API calls and business services
├── types/            # TypeScript domain types & schemas
└── index.ts          # Public API barrel export
```

## Boundary Rules

### Rule 1: Public Interface Barrel
External layers (`app`) may ONLY import items from a module's root `index.ts`. Deep imports into internal module paths (e.g., `import { Foo } from '@/modules/auth/components/Foo'`) are strictly prohibited and enforced via ESLint.

### Rule 2: Zero Cross-Module Coupling
Modules must be completely self-contained. Module A (`modules/dashboard`) cannot import Module B (`modules/settings`). If two modules need to share data or functionality:
- Extract domain-agnostic helpers to `src/shared/`.
- Extract common infrastructure or data types to `src/core/`.
- Compose features at the `src/app/` route orchestration layer.

### Rule 3: Circular Dependency Zero Tolerance
Neither modules nor layers may introduce circular import references. Automated static analysis will fail CI builds containing circular dependencies.
