# ADR-008: TanStack Query for Asynchronous Server State

## Context
Asynchronous remote API state requires complex caching, deduplication, background revalidation, optimistic updates, and loading/error states. Managing remote state manually in custom React hooks or Redux stores leads to massive boilerplate and stale data bugs.

## Decision
We adopt **TanStack Query (v5+)** as the mandatory standard for asynchronous server state management across all monorepo applications.

## Consequences
- Built-in request deduplication, background refetching, and window focus revalidation.
- Seamless hydration support for Next.js App Router server components and SSR streaming.
