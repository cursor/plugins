# OliveTurn

Cursor plugin that connects agents to [OliveTurn](https://research-connect.oliveturn.com) through OliveTurn's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

If you can read the research, your AI should too. Let it analyze scholarly full text from trusted sources you can access. Research Connect is an access and evidence broker for scholarly literature, not a search engine, working with your own entitlements or those of your institution or library.

## Install

In Cursor, open **Settings -> Plugins**, search for **OliveTurn**, click **Install**, and complete the sign-in prompt. You can also run `/add-plugin oliveturn`.

## MCP

```json
{
  "mcpServers": {
    "oliveturn": {
      "type": "http",
      "url": "https://research-connect.oliveturn.com/mcp"
    }
  }
}
```

OliveTurn Research Connect supports OAuth 2.0 with dynamic client registration (and open-access mode without an institutional login), so there is no client ID or API key to configure.

## What agents can do

| Area | Tools |
| --- | --- |
| Research Connect | `authenticate_service`, `fetch`, `get_access_context`, `get_entitlements`, `get_extension_status`, `get_setup_guidance`, `invoke_tool`, `list_connectors`, `pair_extension`, `read_document`, `reset_session`, `resolve_pmid`, `submit_feedback`, `test_extension` |

## Docs

- Website: https://research-connect.oliveturn.com
- MCP server: https://research-connect.oliveturn.com/mcp

Logo is the OliveTurn logo from the vendor's plugin submission.

## License

MIT
