# Code Generator and CLI Automation Guide

Code generators guarantee that every new feature module created in `apps/web/src/modules/` adheres strictly to architectural boundary rules.

## Using the Module Generator

Execute the generator CLI command passing the desired domain module name:

```bash
pnpm run generate:module billing
```

### Generated Artifacts
The generator automatically scaffolds:
- `src/modules/<name>/components/`
- `src/modules/<name>/hooks/`
- `src/modules/<name>/services/`
- `src/modules/<name>/types/`
- `src/modules/<name>/index.ts` (Public API barrel export)
