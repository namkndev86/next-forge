# TanStack Query Caching & Query Key Strategy

To guarantee cache invalidation accuracy and eliminate string-literal collisions across domain modules, all query keys must be generated using structured Query Key Factories.

## Query Key Factory Standard
```typescript
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: string) => [...userKeys.lists(), { filters }] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
};
```

## Cache Lifetime Defaults
- **Stale Time**: 60 seconds by default to prevent repetitive network refetches.
- **Garbage Collection (GC Time)**: 5 minutes.
