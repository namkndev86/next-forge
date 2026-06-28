# Authentication Architecture (`@repo/core/auth`)

The authentication subsystem establishes identity verification, session state lifecycle, and secure token propagation across client and server environments.

## Core Concepts

### 1. Identity & Session Abstraction
User identity is represented by a standardized `User` interface containing immutable identifiers (`id`, `email`, `role`). Session state (`Session`) tracks token validity, expiration timestamps, and active user claims.

### 2. Token Propagation
Authentication tokens are injected into `ApiClient` headers via authorization interceptors, ensuring all backend communications carry verified bearer credentials.
