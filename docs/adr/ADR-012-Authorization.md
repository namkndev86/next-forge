# ADR-012: Declarative Role-Based Access Control (RBAC)

## Context
Hardcoding complex permission checks inside component rendering methods creates security gaps and makes authorization auditing difficult.

## Decision
We adopt a declarative RBAC architecture backed by explicit permission evaluation functions (`hasPermission`) and reusable UI guards (`AuthGuard`) in `@repo/core`.

## Consequences
- Single location to inspect and audit permission granting logic.
- Declarative, clean UI component code.
