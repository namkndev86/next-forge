# Domain Glossary

- **Reference Architecture**: A standardized blueprint and best-practice template designed for long-term scalability, extensibility, and maintainability across multiple enterprise products.
- **Feature Driven Architecture (FDA)**: An architectural organization pattern where code is grouped primarily by domain capability / business feature rather than technical role (controllers, models, views).
- **App Layer**: The Next.js routing and presentation routing layer (`src/app`).
- **Module Layer**: Domain-owned business logic and UI capabilities (`src/modules`).
- **Shared Layer**: Reusable, domain-agnostic primitives and utility functions (`src/shared`).
- **Core Layer**: Application kernel, telemetry, HTTP clients, and infrastructure contracts (`src/core`).
