# Enterprise Security Baseline Architecture (`@repo/core/security`)

The security platform establishes defense-in-depth principles across client and server execution environments.

## Core Security Standards

### 1. Content Security Policy (CSP) & Secure Headers
Strict HTTP response headers prevent Cross-Site Scripting (XSS), Clickjacking, and MIME-type sniffing:
- `Content-Security-Policy`: Restricts authorized script, style, and connect origins.
- `X-Frame-Options: DENY`: Prevents framing in external sites.
- `X-Content-Type-Options: nosniff`: Disables MIME sniffing.
- `Referrer-Policy: strict-origin-when-cross-origin`: Controls referrer data leakage.

### 2. Input Sanitization & Runtime Validation
All incoming user parameters and body payloads are validated against Zod schemas and sanitized (`sanitizeHtml`) before database or presentation component injection.
