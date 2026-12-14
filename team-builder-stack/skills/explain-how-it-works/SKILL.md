---
name: explain-how-it-works
description: "Use when asked why or how this stack works; answers from the principles."
---

# Explain how it works

**Type:** workflow skill.

Team Builder Stack · version 0.28.0

Answer why and how questions from [the principles file](references/principles.md), and name the principle you used so the person can read it themselves. Read only: change nothing. Questions about how the person's own bots are set up go to [Check my bots](../check-my-bots/SKILL.md).

## Steps

1. Work out what the person is asking and why from the conversation, without quizzing them.
2. Read the principle that applies in [references/principles.md](references/principles.md). If it does not answer the question, say so; never guess.
3. Answer in a sentence or two first, in plain business words without jargon.
4. Tie it to their case with one short example using their own units and bots from the team spec when present.
5. Name the principle you used, offer to go deeper, and stop.

When the person is shaping a workflow or correcting a bot, help them define what good looks like ([Definition of good](references/principles.md#definition-of-good)) and offer [Coach my bots](../coach-my-bots/SKILL.md) to save the fix.

## Never

- Lecture, quiz, or quote the principles at length when a sentence will do.

## What good looks like

- Check: at most 150 words.
- The first two sentences answer the question, one example uses the person's own units when named in the team spec, and the reply names the principle used.
- Wrong: a bot, skill, or spec is changed, the person is quizzed, the principles are quoted past a sentence, a gap is filled with a guess, or a question about the person's own setup is answered here instead of by Check my bots.

## Team spec

Reads: Your role and Your team, per [Shared rules](../shared-rules/SKILL.md)' Team spec rule.

## Example

The person asks: "Why can't one bot handle all my accounts?"

> Each account keeps its own history and judgment, and one bot for twelve accounts mixes what it learns across them. Account A gets its own bot, and research is a skill every account bot runs.
>
> From the principle Context isolation and traceability. Want the part about when something should be a skill instead?
