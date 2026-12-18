---
name: automate-me
description: "Turn repeated conversational habits or workflows into a permanent Antigravity skill in .agents/skills/. Use for /automate-me, 'make this a skill', or 'automate my workflow'."
---

# Automate Me for Antigravity

Analyze recent transcripts or current task workflows and package them into an Antigravity skill.

## Steps

1. Analyze repeated patterns, commands, or guardrails from the current session.
2. Confirm the proposed skill name and triggers with the user via `ask_question`.
3. Scaffold the skill at `.agents/skills/<skill-name>/SKILL.md`:
   - Valid YAML frontmatter: `name` (lowercase kebab-case), `description` (actionable triggers).
   - Clear Markdown body: Trigger, Workflow, Guardrails, and Output contract.
4. Verify the skill can be parsed and is ready for use.
