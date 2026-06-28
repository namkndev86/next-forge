# `src/core/` (Application Kernel Layer)

This layer encapsulates application infrastructure services, HTTP clients, telemetry, telemetry adapters, and global security boundaries.

## Rules
- Infrastructure interfaces and singletons reside here.
- **Forbidden**: Importing from `src/modules/` or `src/app/`.
