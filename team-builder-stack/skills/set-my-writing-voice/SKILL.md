---
name: set-my-writing-voice
description: "Use when bots should sound like you; writes a Writing voice skill from your writing after a yes."
---

# Set my writing voice

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Write or update one standard skill (default name `Writing voice`) so every bot sounds like the person without copying voice rules into other skills (brand or compliance standards remain separate standard skills per [workflow-skill.md](../write-a-workflow-skill/references/workflow-skill.md#standard-utility-or-workflow-specific)). `Words to use` and `Words to avoid` in that skill are the single list of preferred and avoided terms; the words check ([references/words_check.py](references/words_check.py)) and claims check both read from it. An empty list flags nothing.

## Steps

1. Read the team spec. If Your workflows names a voice skill in use, open it and update from step 5 (reading weekly audit pairs; never search sent mail on updates, skipping steps 2-4). Otherwise write a new skill from step 2.
2. **Read real writing:** With permission, inspect recent sent emails, messages, or documents (or split recent chats into 2-3 date slices with fresh subagents, keeping patterns seen in 2+ slices). Ask which pieces they are proud of and why; ask about tone, words, or format only where their writing does not answer it.
3. **One-time setup pass (first write only):** If bots already drafted for the person, compare a few drafts with sent versions read-only to capture recurring habits (later updates use weekly audit pairs, never sent-mail hunts).
4. **Draft:** Fill [references/template.md](references/template.md) from their writing with made-up names, populating `Words to use` and `Words to avoid` (or leaving both tables empty; never copy words into the rules file). Start from plain words and short sentences unless their writing shows otherwise; mark or ask about gaps.
5. **Or update:** List differences between the saved skill, recent writing, chat corrections, and weekly audit pairs (never search sent mail). Propose one-line edits with reasons, keeping uncontradicted parts.
6. **Review:** Show the full skill or edits and follow [Shared rules](../shared-rules/SKILL.md) (ask save / change / not now when this bot saves).
7. **Check and save:** Verify the name (`writing-voice` by default) is free and not a plugin skill name. Run the spec check ([spec check reference](../build-my-team/references/spec-check/README.md#check-a-draft)) with the person's rules file when one exists, and run [references/words_check.py](references/words_check.py) (An empty list flags nothing). Fix every line it flags before you save; ask on missing facts. Save after a yes per [Shared rules](../shared-rules/SKILL.md) (noting it reaches every bot, leaving no working-folder copy), and have [Verify work](../verify-work/SKILL.md) read it back.
8. **Update Your workflows:** After the yes in step 7, record its name as the voice skill in use under Your workflows.

## Outcomes

State one: **Written**, **Current**, **Updated**, or **Left as is**.

## What good looks like

- Every rule comes from the person's writing or answers (or is marked); examples are their own writing; step 3 runs only on initial write (updates read weekly audit pairs); word tables reflect real writing or stay empty.

## Team spec

Reads: Your workflows, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

> Since your voice skill was saved, you cut greetings from three drafts and wrote "customer" instead of "client". Two edits: add a Words to use row for customer (avoiding client) and cap emails at five lines. Apply both, pick one, or leave as is?
