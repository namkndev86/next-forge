# ADR-010: Standardized API Client & Error Normalization

## Context
Raw `fetch` calls scattered across feature components result in inconsistent header injection, duplicate error handling logic, and untyped responses.

## Decision
We implement a unified `ApiClient` class and `ApiError` hierarchy in `@repo/core`. All network requests pass through this abstraction to ensure consistent JSON parsing, authorization header injection, and structured error throwing.

## Consequences
- Single location to configure global HTTP interceptors or base URL parameters.
- Standardized error object structure across the entire frontend application.
