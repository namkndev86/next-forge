# ADR-002: Layered Architecture Standard

## Context
As frontend applications grow in scale, unconstrained file structures result in tight coupling, circular dependencies, and high cognitive load. A formal layered architecture is required to ensure predictable code placement and clean separation of concerns.

## Decision
We establish a mandatory 4-tier application architecture for all Next.js applications in this repository:
1. **Routing Layer (`src/app`)**: Pages, layouts, and route-level presentation.
2. **Domain Modules Layer (`src/modules`)**: Encapsulated feature capabilities (Bounded Contexts).
3. **Shared Primitives Layer (`src/shared`)**: Domain-agnostic UI elements and helpers.
4. **Application Kernel Layer (`src/core`)**: Infrastructure singletons, telemetry, and HTTP abstractions.

## Alternatives Considered
- **Flat Feature Folders**: Rejected due to risk of leaky abstraction and lack of infrastructure boundaries.
- **Classic MVC/Technical Layering**: Rejected because technical grouping (all components in one folder, all hooks in another) scales poorly for enterprise features.

## Consequences
- Clean separation of business logic from UI routing.
- High developer predictability across features.
- Enables strict lint enforcement of dependency direction.
