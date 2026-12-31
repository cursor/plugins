# wengu 温故

Cross-session persistent memory for AI agents — pure-stdlib, single-file Python, zero dependencies.

> 温故而知新，可以为师矣 ——《论语·为政》

Agents start every session from zero: re-reading the same files, re-asking the same questions, re-stepping on bugs already fixed together. wengu distills the loop into three steps — **settle observations → inject compact index → retrieve on demand** — so the next session starts where the last one ended.

## What you get

- **8 MCP tools**: `wengu_add`, `wengu_summary`, `wengu_index`, `wengu_search`, `wengu_timeline`, `wengu_get`, `wengu_forget`, `wengu_stats`
- **Three-layer progressive retrieval**: keyword index → timeline context → full-text details
- **Tiny footprint**: single-file core (~220 lines), peak memory ~12.5 MB, JSONL plain-text storage
- **No telemetry, no dependencies**: pure Python standard library

## Setup

No configuration needed. The plugin connects to the hosted endpoint out of the box. Your observations are stored under the project name you pass to each tool call — pick one per codebase (e.g. `myproj`) and keep using it.

## Honest limits

- Keyword retrieval is not semantic retrieval: paraphrases won't match unless they hit literal terms.
- Observation compression (observer) requires an external model; the hosted endpoint stores what you settle, nothing more.

## Links

- Source: https://github.com/tanbopiao/wengu
- PyPI: https://pypi.org/project/wengu/
- License: AGPL-3.0-or-later (or commercial)
