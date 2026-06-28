# ADR-004: Core Application Kernel Architecture

## Context
Enterprise applications depend on core cross-cutting infrastructure services like logging, analytics, error reporting, and query caching. Coupling feature components directly to specific third-party SDKs makes future migrations difficult and complicates testing.

## Decision
We establish `@repo/core` as a standalone workspace package hosting abstract interfaces and default singletons for all infrastructure services (Logger, Analytics, Monitoring, Feature Flags, Query Provider).

## Consequences
- Business modules interact strictly with kernel interfaces rather than vendor SDKs.
- Facilitates effortless mocking during unit testing and local development.
- Single source of truth for global React context providers.
