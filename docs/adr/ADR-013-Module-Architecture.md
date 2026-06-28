# ADR-013: Encapsulated Domain Module Architecture

## Context
As frontend engineering organizations scale, monolithic component trees and cross-feature dependencies create tight coupling, breaking change cascades, and merge conflicts.

## Decision
We mandate self-contained domain modules inside `src/modules/` enforcing strict Bounded Context isolation. Modules communicate exclusively via application state, events, or route composition in `src/app/`. Direct cross-module imports are prohibited.

## Consequences
- Prevents spaghetti dependencies and god components.
- Facilitates autonomous team ownership over specific domain capability modules.
