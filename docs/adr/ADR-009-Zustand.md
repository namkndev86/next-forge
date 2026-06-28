# ADR-009: Zustand for Global Client State Management

## Context
While TanStack Query manages server data, applications still require global client-only state (e.g. sidebar toggle states, active active workspace identifiers, local preferences). Heavy state management frameworks like Redux introduce unnecessary boilerplate, while React Context can trigger wide re-render trees.

## Decision
We adopt **Zustand** for lightweight, high-performance global client state management in `@repo/core`.

## Consequences
- Atomic state selectors prevent unnecessary component re-renders.
- Unopinionated, minimal API with native middleware support (e.g., `persist` for localStorage synchronization).
