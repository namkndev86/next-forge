# Feature Module Development Guide

Feature modules represent encapsulated domain capabilities (Bounded Contexts) within `src/modules/`.

## Standard Module Layout
```text
src/modules/<domain>/
├── components/   # Internal presentation components
├── hooks/        # Internal domain hooks & queries
├── services/     # API request services & DTO mappers
├── types/        # Domain type definitions and schemas
└── index.ts      # Public API barrel export
```

## Public API Export Rule
External presentation routes in `src/app/` MUST consume module features exclusively through the root `index.ts` barrel export. Deep internal file imports are strictly blocked by ESLint boundaries.
