# The writing voice skill template

Fill every slot marked with angle brackets. Save the result as a skill named `writing-voice`, or the name the person chooses. Words to use and Words to avoid ship empty. A Words to use row gives the preferred term, the terms to avoid, and a one-line meaning. A Words to avoid row is optional and ships empty. Its columns are in that table. Those tables are the only list of the person's words.

```markdown
---
name: writing-voice
description: "Follow whenever you write anything a person will read; its source is <name>'s own writing."
---

# Writing voice

**Type:** standard skill.

Written with Set my writing voice on <date>, from the person's own writing. When their writing or corrections no longer match it, say so and suggest Set my writing voice.

## Tone

<two or three sentences on how the writing should feel. Start from plain words, short sentences, and technical detail only when asked, and change that only where the person's own writing says otherwise>

## Words to use

Each row gives the preferred term, the terms to avoid, separated by commas, and a one-line meaning. Words to use and Words to avoid are the only list of these words. The words check that comes with Set my writing voice reads both tables. An empty list flags nothing. Once the list has entries, the check flags a draft that uses an avoided term. The tables themselves are not a use.

| Preferred term | Terms to avoid | Meaning |
| --- | --- | --- |
| <the word to say> | <words to cut, separated by commas> | <one line on what it means> |

## Words to avoid

A row is optional and stays empty until the person's setup fills it. Each row gives the word or phrase, what to use instead, and the reason. A row here is part of the same list as Words to use.

| Word or phrase | What to use instead | Reason |
| --- | --- | --- |
|  |  |  |

## Format for each place

| Place | Format |
| --- | --- |
| <a chat> | <length, structure> |
| <an email> | <length, structure, sign-off> |
| <a record page> | <headings, what goes first> |

## Examples of the real thing

<two or three pieces of the person's own writing, with names swapped for made-up ones>

## Steps

1. Before you write, read the format for the place you are writing to.
2. Draft. Lead with the news or the ask.
3. Check the draft against Words to use, Words to avoid, and the format. Run the words check that comes with Set my writing voice on this skill and the draft. An empty list flags nothing. Once the list has entries, it flags each avoided term the draft uses. Fix what it flags.
4. Compare it with the examples. If it wouldn't sit next to them, rewrite it.

## What good looks like

- It reads like the examples.
- It's plain and short: “Account B’s renewal moved to April. I updated the page.” is the whole message.
- No avoided term from Words to use or Words to avoid.
- The first sentence says the point.

## Weekly refresh

Read the latest file in the review list folder whose name starts with audit-. That file is the weekly audit's pairs. Propose changes from those pairs. Do not search sent mail, and do not compare a draft with what was sent. That comparison is the weekly audit. Change nothing until the person says yes.
```
