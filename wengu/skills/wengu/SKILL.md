---
name: wengu
description: Cross-session persistent memory for coding agents. Use when the user asks to remember observations, record decisions or bugfixes, recall what happened in previous sessions, or mentions wengu / persistent memory / memory bank. Captures observations to a plain-text JSONL store, injects a compact index at session start, and retrieves details through three progressive layers (keyword index, timeline, full text).
---

# Wengu (温故) — Cross-Session Persistent Memory

> "Reviewing the old as a way to realize the new" — *The Analects* (论语·为政)

Every new agent session starts from zero: re-reading the same files, re-asking
the same questions, re-stepping on bugs that were already fixed together. Wengu
distills the loop into three steps — **capture observations → inject index →
retrieve on demand** — so the next session starts where the last one ended.

## When to use

- The user asks you to remember a decision, bugfix, feature note, or session summary.
- A new session begins and you want to recall prior context for the current project.
- The user mentions wengu, persistent memory, or a memory bank.

## How it works

Storage is `~/.wengu/<project>.jsonl` — one observation per line, plain text,
human-readable, trivially migratable (copy the file and you are done).

### 1. Capture observations

```bash
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" add --project myproj --type decision \
  --title "Switched gateway to FastMCP" \
  --narrative "Official SDK has no MCPServer class; construct via FastMCP instead" \
  --fact "SDK 1.30.0 lacks the class" --file kernel_mcp_server.py
```

Record types: `decision` / `bugfix` / `feature` / `refactor` / `note` / `summary`.

### 2. Session-end summary (Stop equivalent)

```bash
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" summary --project myproj \
  --text "Completed two gateway fixes and verified the handshake"
```

### 3. Session-start index injection (~10-20 tokens per row)

```bash
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" index --project myproj --limit 50
```

### 4. Three progressive retrieval layers

```bash
# Layer 1: keyword-scored index rows
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" search --project myproj --query "gateway fix"
# Layer 2: timeline context around a record
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" timeline --project myproj --id 2
# Layer 3: full-text details by ID
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" get --project myproj --id 1 --id 2
```

### 5. Stats

```bash
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" stats --project myproj
```

## MCP server

The plugin also ships an MCP stdio server (`wengu_mcp.py`) exposing the same
seven tools (`wengu_add`, `wengu_index`, `wengu_search`, `wengu_timeline`,
`wengu_get`, `wengu_summary`, `wengu_stats`) over JSON-RPC 2.0. It is wired up
automatically via `mcp.json` and requires only Python 3.

## Honest limits

- Keyword retrieval is not semantic retrieval: paraphrases miss unless they hit literal terms.
- Observation compression must be done by the calling model; wengu only stores and retrieves.
- No web UI, no cloud sync, no multi-host adaptation — single-machine, single-user.

## Discipline

- Never store secrets, credentials, or tokens in the memory store; redact tool output before `add`.
- The store files are the asset: back up or migrate by copying `~/.wengu/`.

## Attribution

Independently rewritten with no code lineage from
[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) (Apache-2.0),
which inspired the core scenario and the three-layer progressive retrieval idea.
