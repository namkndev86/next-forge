# `src/modules/` (Domain Layer)

This layer contains business domain capabilities and features.

## Rules
- Each domain lives in its own subdirectory (e.g., `src/modules/auth`, `src/modules/billing`).
- A module can export public APIs via its `index.ts` barrel.
- **Forbidden**: Cross-module direct importing (`modules/A` -> `modules/B`). Modules communicate through application events, state stores, or orchestration in `src/app`.
