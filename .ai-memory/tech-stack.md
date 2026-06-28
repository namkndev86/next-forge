# Technology Stack Specification

## Core Framework & Language
- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript 5+ (Strict Mode enabled)
- **Runtime**: Node.js LTS / pnpm monorepo architecture

## UI & Styling
- **Styling**: Tailwind CSS v4 / Vanilla CSS modules
- **Component Primitives**: Radix UI / Shadcn UI primitives
- **Icons**: Lucide React

## State Management & Data Fetching
- **Server State**: TanStack Query (React Query) v5+
- **Client State**: Zustand v4+
- **Form Management**: React Hook Form
- **Schema Validation**: Zod

## Quality Assurance & Tooling
- **Linter**: ESLint with custom security and architectural boundary plugins
- **Formatter**: Prettier
- **Git Hooks**: Husky & lint-staged
- **Testing**: Vitest / React Testing Library (Unit & Integration), Playwright (E2E)
