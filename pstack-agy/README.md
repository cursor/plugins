# pstack for Antigravity (agy)

`pstack-agy` brings Lauren Tan's [pstack](https://github.com/cursor/plugins/tree/main/pstack) ("poteto stack") engineering methodology to Google Antigravity (`agy`). It gives you disciplined agent workflows, rigorous software principles, and multi-agent coordination.

## Getting Started

1. Run `/setup-pstack` to configure Antigravity reasoning models (`pro`, `flash`, `inherit`) in `.agents/rules/pstack-models.md`.
2. Use `/poteto-mode` whenever you need deep, verified, unslopped engineering work.

## Antigravity Integrations

- **Subagents**: Uses Antigravity's `invoke_subagent` with `Workspace: "branch"` or `"share"` for isolated parallel execution.
- **Checklists**: Tracks phases and execution steps with `update_steps`.
- **User Interactions**: Interactively clarifies requirements and confirmations with `ask_question`.
- **Transcripts**: Recalls past sessions and audits agent runs from Antigravity session transcripts.
- **Rules & Skills**: Stores rules under `.agents/rules/` and skills under `.agents/skills/`.

## License

MIT
