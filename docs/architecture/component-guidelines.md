# Component Design and API Guidelines

To maintain consistency across the enterprise UI layer (`@repo/ui`), all primitive components must conform to the following architectural patterns:

## 1. Controlled Props & Ref Forwarding
All interactive primitive components (e.g., `Button`, `Input`) must forward React refs (`React.forwardRef`) to native HTML elements and support standard HTML attributes (`HTMLButtonElement`, `HTMLInputElement`).

## 2. Polymorphic and Compositional APIs
Components should favor composition over complex boolean prop trees. Prefer variant props (`variant="primary" | "secondary" | "destructive"`) and size props (`size="sm" | "md" | "lg"`).

## 3. Zero Business Logic Isolation
Components in `@repo/ui` must remain 100% domain-agnostic. No domain entity types or API calls are permitted within this package.
