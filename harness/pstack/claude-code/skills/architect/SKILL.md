---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
disable-model-invocation: true
---

# Architect

In Claude Code, read [the Claude Code adapter](../../docs/harness/claude-code.md) once per session before you follow this skill. It maps the Cursor names in pstack skills to Claude Code.

Before writing code, trace every system the change touches, then sketch two different shapes for it (types, signatures, module boundaries) and pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. Redesign instead of patching if workarounds repeat.

When the change needs a translated id or protocol key, the two shapes are:

- A. Each record carries the translated field. The nearest record that already has it is the template.
- B. Callers pass the stable id they already hold. The module that already fetches, caches, or subscribes maps at demand.

Pick B when a second caller would copy the same field. Sketch the identity sources the map must consult (every module that mints that id), not only the record in the current patch.

Stay in the loop while implementation fills the map. A map that consults only one of the minters is still shape A, moved down a layer. The **principle-owner-of-derivation** skill owns this class.

For a large or contested design, run the **arena** skill instead of sketching alone.
