# ADR-015: Unified Telemetry & Observability Platform

## Context
Operating enterprise frontend applications requires real-time insight into performance bottlenecks, runtime errors, and user interaction metrics across serverless and edge environments.

## Decision
We establish unified telemetry abstractions (`performance`, `tracing`, `health`, `monitoring`) inside `@repo/core`. All application monitoring passes through these standard contracts, decoupling application code from vendor-specific telemetry SDKs (e.g., Datadog, Sentry, OpenTelemetry).

## Consequences
- Single point of configuration for telemetry dispatching.
- Effortless testing without triggering external vendor API requests.
