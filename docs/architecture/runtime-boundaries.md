# Server and Client Runtime Execution Boundaries

In Next.js App Router applications, components execute either in Node.js/Edge server environments or browser client environments. Maintaining strict runtime execution boundaries prevents hydration mismatches and security leaks.

## Execution Rules

### Rule 1: Server Components by Default
All components in `src/app/` and `src/modules/` are Server Components unless explicitly annotated with `'use client'`.

### Rule 2: Safe Environment Detection
Direct access to `window`, `document`, or `localStorage` without environment verification is forbidden. Use kernel utilities (`isServer`, `isClient`) or execute browser code inside `useEffect`.

### Rule 3: Client Provider Boundary Isolation
Global context providers (Query Client, Theme Provider) must be wrapped in a Client Component container (`CoreProvider`) before inclusion in root server layouts.
