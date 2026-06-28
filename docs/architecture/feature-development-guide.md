# Feature Development & Composition Guide

This guide details step-by-step instructions for implementing new business capabilities.

## Composition Workflow
1. **Model Domain Types**: Define entities and request/response mappers in `src/modules/<feature>/types/`.
2. **Implement API Services**: Wrap `ApiClient` calls inside `src/modules/<feature>/services/`.
3. **Build Query Hooks**: Expose TanStack Query data fetching hooks in `src/modules/<feature>/hooks/`.
4. **Build UI Components**: Assemble primitives from `@repo/ui` inside `src/modules/<feature>/components/`.
5. **Export Public Interface**: Export public components and hooks in `src/modules/<feature>/index.ts`.
6. **Orchestrate in Presentation Routes**: Import and compose the module inside `src/app/<route>/page.tsx`.
