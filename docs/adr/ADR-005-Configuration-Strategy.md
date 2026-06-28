# ADR-005: Type-Safe Environment Configuration Strategy

## Context
Missing or misconfigured environment variables (`process.env`) cause silent runtime failures in production. Raw access to `process.env` throughout codebase components lacks type safety and validation.

## Decision
We enforce schema validation using `zod` within `@repo/config`. Environment variables are parsed and validated at application startup, exporting a frozen, strongly-typed configuration object (`env`).

## Consequences
- Application fails immediately on startup with explicit error diagnostics if environment variables are invalid.
- Auto-completion and strict type inference for all configuration properties across the workspace.
