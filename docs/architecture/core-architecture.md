# Application Kernel Architecture (`@repo/core`)

The application kernel encapsulates global infrastructure services, telemetry abstractions, runtime boundaries, and state providers.

## Kernel Abstractions

### 1. Environment & Configuration System
Type-safe runtime environment parsing backed by schema validation. Prevents invalid deployments by failing fast if required variables are missing.

### 2. Telemetry Services
- **Logger**: Pluggable logger interface (`info`, `warn`, `error`, `debug`) with structured JSON logging support.
- **Analytics**: Unified event tracking abstraction for client and server events.
- **Monitoring**: Performance metrics and error tracking exception capture interfaces.
- **Feature Flags**: Dynamic feature toggle evaluation system.

### 3. State & Provider Kernel
- **TanStack Query Provider**: Centralized QueryClient instance with pre-configured retry, stale time, and SSR hydration capabilities.
