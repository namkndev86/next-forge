# ADR-017: Automated Code Generation & DX Tooling

## Context
Manual creation of directory structures, index barrel exports, and component templates is prone to human error, resulting in architectural drift and inconsistent file layouts across feature modules.

## Decision
We implement automated Node.js scaffolding scripts in `scripts/generate-module.js` and provide CLI helpers in root `package.json`.

## Consequences
- Reduces feature module setup time from minutes to seconds.
- Guarantees 100% compliance with Bounded Context folder standards and public index exports.
