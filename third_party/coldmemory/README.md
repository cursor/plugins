# ColdMemory

Cursor plugin that connects agents to [ColdMemory](https://github.com/coldstack-dev/coldstack) over local stdio MCP (`coldmemory==0.3.6` on PyPI, Apache-2.0, pure Python 3.11+ standard library with zero runtime dependencies).

ColdMemory indexes local Markdown folders, Notion exports, and git repositories on CPU. Every `memory_ask` call verifies quotes against live disk with `file:line` citations, drops deleted or edited notes on the next call, and resolves conflicting history through a Keyed Decision Ledger.

## Prerequisites

- Linux with Python 3.11+ and `uv` (`uvx`)
- Initialize your local store once before first use:

```bash
uvx coldmemory==0.3.6 init /path/to/notes --store ~/.local/share/coldmemory --clients none
```

## MCP

```json
{
  "mcpServers": {
    "coldmemory": {
      "command": "uvx",
      "args": [
        "coldmemory==0.3.6",
        "mcp",
        "--local-unsigned",
        "--tools",
        "memory_ask",
        "--store",
        "~/.local/share/coldmemory"
      ]
    }
  }
}
```

## What agents can do

| Tool | Capabilities |
| --- | --- |
| `memory_ask` | Query local Markdown notes, repositories, and keyed decisions with verified live `file:line` citations and automatic secret redaction |

## Notes

- Runs locally over stdio; opens no network port and makes zero LLM calls at ingest.
- To update a durable project rule, record it with `uvx coldmemory==0.3.6 decide --store ~/.local/share/coldmemory <key> "<decision>"`.
