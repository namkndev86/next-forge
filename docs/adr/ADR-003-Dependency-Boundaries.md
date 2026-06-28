# ADR-003: Architectural Dependency Boundaries & Automated Enforcement

## Context
Written architectural documentation often degrades over time ("architecture drift") if compliance relies solely on manual code reviews. Automated tooling is necessary to continuously enforce import constraints and detect architectural violations in CI.

## Decision
We integrate automated static analysis tooling into `@repo/eslint-config` to enforce dependency boundaries programmatically:
1. **`eslint-plugin-boundaries`**: Enforces allowed/forbidden import directions between `app`, `modules`, `shared`, and `core`, as well as preventing cross-module and deep module internal imports.
2. **`eslint-plugin-import` (`import/no-cycle`)**: Detects and rejects any circular dependency graph in pull requests.

## Alternatives Considered
- **Manual PR Reviews**: Rejected because manual checks are error-prone and fail to scale with team growth.
- **Custom AST Scripts**: Rejected in favor of battle-tested ESLint boundary plugins.

## Consequences
- Immediate feedback in IDEs and pull requests when an unauthorized import is attempted.
- Guarantees zero circular dependencies across the entire monorepo codebase.
