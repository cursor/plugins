# hypo-stack

Hypothesis- and strategy-driven data analysis, layered on [pstack](../pstack/). pstack supplies the principles. hypo-stack adds a mode that starts every analysis from a decision, a Yes/No hypothesis tree that prunes itself as you answer it, and checks that stop silent data damage before a number reaches a report.

## Install

hypo-stack needs pstack. Both ship in the `toki-plugins` marketplace, which is this repository. The examples use `F:/develop/pstack-fork` as the clone path.

**From settings.** This works in every Claude Code client, including the VS Code extension, where `/plugin` is not available. Add the marketplace and both plugins to `~/.claude/settings.json`, then start a new session:

```json
{
  "extraKnownMarketplaces": {
    "toki-plugins": {
      "source": { "source": "directory", "path": "F:\\develop\\pstack-fork" }
    }
  },
  "enabledPlugins": {
    "pstack@toki-plugins": true,
    "hypo-stack@toki-plugins": true
  }
}
```

**From the terminal CLI.** In a `claude` session:

```
/plugin marketplace add F:/develop/pstack-fork
/plugin install pstack@toki-plugins
/plugin install hypo-stack@toki-plugins
```

**After you change this repository**, run `/plugin marketplace update toki-plugins` in the CLI, or start a new session, so the installed copy picks up the change.

**Check it.** In a new session, `/hypo-mode` is in the slash menu.

**Python.** The tools need Python 3.9 or newer, standard library only. On Windows, `python` may be the Microsoft Store stub, which prints `Python` and exits 49. Run the tools with `uv run python`, or `py -0p` lists the interpreters the launcher knows, and `py -V:<tag>` picks one.

## Start an analysis

Run each analysis in its own folder outside this repository, so its data and history stay with it. Use git there so the changes to `tree.json` are versioned too.

```
mkdir F:/develop/my-analysis && cd F:/develop/my-analysis && git init
```

Open that folder in Claude Code and start with `/hypo-mode`. The mode writes `tree.json`, `plan.md`, `pins.json`, the scripts, and `report.md` into it.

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
