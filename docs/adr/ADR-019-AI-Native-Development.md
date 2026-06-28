# ADR-019: AI-Native Development & Autonomous Agent Governance

## Context
With AI coding assistants operating as pair programmers and autonomous maintenance agents, codebases require structured machine-readable memory systems and strict architectural control layers to prevent AI drift.

## Decision
We establish a native AI governance system, including `.ai-memory/` for persistent session state and `.agent/` for deterministic execution checklists. All AI interactions must follow the 6-step loop (Discovery -> Documentation First -> Implementation -> Validation -> Memory Update -> Completion Report).

## Consequences
- Enables seamless agent context recovery across turns.
- Prevents architectural hallucination by grounding decisions in ADRs.
