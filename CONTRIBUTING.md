# Contributing to Next Forge

We welcome contributions! Please review our architectural guidelines before submitting pull requests.

## Workflow Rules
1. **Check ADRs**: Verify existing Architectural Decision Records in `.ai-memory/decisions.md`.
2. **Follow Boundaries**: Do not import private internal module files or break layer boundaries.
3. **Add Tests**: Include Vitest tests for any new core utilities or UI components.
4. **Pass Checks**: Ensure `pnpm test`, `pnpm run typecheck`, and `pnpm run lint` pass cleanly before submitting PRs.
