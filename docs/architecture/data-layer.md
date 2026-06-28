# Data Layer Architecture (`@repo/core/api`)

The data layer governs network communication, request serialization, response mapping, and error normalization across all enterprise features.

## Architecture & Components

### 1. `ApiClient` Abstraction
A standardized, fetch-based HTTP wrapper providing:
- Unified request headers & authentication token injection points.
- Automatic JSON parsing and generic response typing.
- Structured error normalization via `ApiError`.

### 2. Error Normalization
All HTTP and network errors are wrapped in a strongly typed `ApiError` class containing status codes, error codes, and human-readable messages to prevent unhandled promise rejections.
