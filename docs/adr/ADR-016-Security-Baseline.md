# ADR-016: Enterprise Security Baseline & Header Standards

## Context
Web applications are vulnerable to client-side attacks such as Cross-Site Scripting (XSS), session hijacking, Clickjacking, and open redirects if secure headers and sanitization boundaries are missing.

## Decision
We enforce mandatory security baseline utilities inside `@repo/core/security`, including automated Content Security Policy generation (`generateCsp`), secure HTTP response headers (`getSecureHeaders`), and runtime input sanitization (`sanitizeString`).

## Consequences
- Guarantees uniform security header compliance across all monorepo presentation applications.
- Minimizes XSS risk by default.
