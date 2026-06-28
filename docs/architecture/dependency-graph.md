# Application Dependency Graph & Architectural Boundaries

This document defines the formal dependency graph governing all applications in the monorepo.

## Architectural Layers

```mermaid
graph TD
    App["app (Routing & Layouts)"]
    Modules["modules (Domain Capabilities)"]
    Shared["shared (Reusable Primitives)"]
    Core["core (Kernel Infrastructure)"]

    App --> Modules
    App --> Shared
    App --> Core

    Modules --> Shared
    Modules --> Core

    Shared -. Forbidden .-> Modules
    Shared -. Forbidden .-> App
    Core -. Forbidden .-> Modules
    Core -. Forbidden .-> App
    Modules -. Forbidden Cross-Import .-> Modules
```

## Layer Hierarchy Matrix

| Source Layer (`From`) | Can Import `app` | Can Import `modules` | Can Import `shared` | Can Import `core` |
| --- | --- | --- | --- | --- |
| `app` | Yes (Internal) | **YES** | **YES** | **YES** |
| `modules` | **NO** | Self Only | **YES** | **YES** |
| `shared` | **NO** | **NO** | Yes (Internal) | **NO** |
| `core` | **NO** | **NO** | **NO** | Yes (Internal) |

## Dependency Rules Summary
1. **Unidirectional Downward Flow**: High-level routing (`app`) orchestrates lower-level domains (`modules`), which leverage shared primitives (`shared`) and infrastructure (`core`).
2. **Module Isolation**: A domain module (e.g. `modules/auth`) MUST NOT import directly from another domain module (e.g. `modules/billing`).
3. **Purity of Shared & Core**: `shared` and `core` must remain 100% domain-agnostic and free of references to specific business modules or route components.
