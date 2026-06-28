# AGENTS.md — AI Assistant System Operating Guidelines

Welcome AI Agent! You are pairing on Next Forge, an enterprise-grade reference architecture repository.

## Mandatory Execution Rules
1. **Never Jump Phases**: Execute roadmap phases sequentially.
2. **Documentation First**: Read `.ai-memory/` and update architecture docs/ADRs before modifying code.
3. **Strict Boundaries**: Enforce layer boundaries (`app` -> `modules` -> `shared` -> `core`).
4. **Validation Pipeline**: Run `pnpm test`, `pnpm run typecheck`, `pnpm run lint`, and `pnpm run build` after changes.
5. **Session Logging**: Update `.ai-memory/decisions.md`, `.ai-memory/roadmap.md`, and record session logs in `.ai-memory/sessions/`.
