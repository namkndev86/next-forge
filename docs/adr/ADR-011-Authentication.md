# ADR-011: Standardized Authentication Abstraction Layer

## Context
Enterprise products often evaluate multiple identity providers (Auth0, Clerk, NextAuth/Auth.js, custom OAuth). Coupling business modules directly to specific provider SDKs creates vendor lock-in and migration risk.

## Decision
We establish a vendor-agnostic authentication abstraction in `@repo/core`. All domain components interact exclusively with core contracts (`User`, `Session`, `useAuth`) while provider implementations remain hidden behind the abstraction boundary.

## Consequences
- Allows swapping underlying auth providers without changing feature code.
- Simplifies testing via mock authentication providers.
