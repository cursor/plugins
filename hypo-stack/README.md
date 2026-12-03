# hypo-stack

Hypothesis- and strategy-driven data analysis, layered on [pstack](../pstack/). pstack supplies the principles. hypo-stack adds a mode that starts every analysis from a decision, a Yes/No hypothesis tree that prunes itself as you answer it, and checks that stop silent data damage before a number reaches a report.

## Install

```
/plugin marketplace add <path to this repository>
/plugin install pstack@toki-plugins
/plugin install hypo-stack@toki-plugins
```

## Use

```
/hypo-mode Do we roll the new onboarding out to everyone? Data is in data/events.csv and data/cohort.csv.
```

```
/hypo-mode I want a map of world ports for the challenge, but I don't have a claim yet. Data is in ports.csv.
```

The mode asks what the analysis decides, grows a hypothesis tree with you one question at a time, and stops with `plan.md` for your approval. After you approve, it answers the tree node by node, grows new hypotheses from what it finds, and writes `report.md` from the tree.

## Skills

| Skill | Use it when |
|---|---|
| [`/hypo-mode`](./skills/hypo-mode/SKILL.md) | Analyzing data to decide something, exploring data, or making a map or chart that has to make a claim. |
| [`principle-decide-before-you-measure`](./skills/principle-decide-before-you-measure/SKILL.md) | Referenced by `hypo-mode`. Name the decision before any query, and measure nothing no answer would act on. |

## Tools

In [`skills/hypo-mode/scripts/`](./skills/hypo-mode/scripts/). Python 3.9 or newer, standard library only.

| Tool | Does |
|---|---|
| `tree_tool.py` | Keeps the hypothesis tree: prune, cut, answer with evidence, show what to check next, report, and record how the hypotheses changed. |
| `pin.py` | Fingerprints the input files so a rerun can prove it read the same data. |
| `data_check.py` | Fails on rows lost between steps, join keys that don't match, and blanks or text in number columns. Imports into a notebook. |
