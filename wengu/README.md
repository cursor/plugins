# Wengu (温故)

> 温故而知新，可以为师矣 — "Reviewing the old as a way to realize the new" (*The Analects*)

Cross-session persistent memory for coding agents. Pure Python standard
library, single file, zero dependencies.

Every new agent session starts from zero: re-reading the same files, re-asking
the same questions, re-stepping on bugs that were already fixed together.
Wengu distills the loop into three steps — **capture observations → inject
index → retrieve on demand** — so the next session starts where the last one
ended.

## Components

- **Skill** (`skills/wengu`): teaches the agent when and how to capture,
  index, and retrieve observations.
- **MCP server** (`mcp.json` → `scripts/wengu_mcp.py`): seven tools over
  JSON-RPC 2.0 stdio — `wengu_add`, `wengu_index`, `wengu_search`,
  `wengu_timeline`, `wengu_get`, `wengu_summary`, `wengu_stats`.

## Usage

```bash
# Capture an observation (decision / bugfix / feature / note)
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" add --project myproj --type decision \
  --title "Switched gateway to FastMCP" \
  --narrative "Official SDK has no MCPServer class; construct via FastMCP instead" \
  --fact "SDK 1.30.0 lacks the class" --file kernel_mcp_server.py

# Session-end summary (Stop equivalent)
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" summary --project myproj \
  --text "Completed two gateway fixes and verified the handshake"

# Session-start index injection (~10-20 tokens per row)
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" index --project myproj --limit 50

# Three progressive retrieval layers
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" search --project myproj --query "gateway fix"
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" timeline --project myproj --id 2
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" get --project myproj --id 1 --id 2

# Stats
python3 "${CURSOR_PLUGIN_ROOT}/scripts/wengu.py" stats --project myproj
```

Storage is `~/.wengu/<project>.jsonl` — one observation per line, plain text,
human-readable, trivially migratable (copy the file and you are done).

## Design trade-offs

Upstream [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)
(Apache-2.0) is a full memory system: Node.js/Bun runtimes, an Express worker,
a React UI, SQLite + Chroma vector store, 19 host adapters, telemetry and
cloud sync. Wengu keeps only the core three steps and cuts the rest:

| Dimension | claude-mem | wengu |
| --- | --- | --- |
| Runtime | Node.js 20+ / Bun | Python 3 standard library, zero deps |
| Components | worker + Express + React + SQLite + Chroma | single file, ~220 lines |
| Retrieval | full-text + vector semantic | keyword scoring + three progressive layers |
| Footprint | hundreds of MB at full form | measured peak 12.5 MB |
| Telemetry | PostHog on by default | none |
| Storage | SQLite + Chroma binaries | plain-text JSONL |

## Honest limits

- Keyword retrieval is not semantic retrieval: paraphrases miss unless they hit literal terms.
- Observation compression must be done by the calling model; wengu only stores and retrieves.
- No web UI, no cloud sync, no multi-host adaptation — single-machine, single-user.

## Attribution

Independently rewritten with no code lineage from
[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) (Apache-2.0),
which inspired the core scenario and the three-layer progressive retrieval idea.

## License

MIT
