# Skilllr

Cursor plugin that connects agents to [Skilllr](https://skilllr.com) through Skilllr's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Skilllr gives companies one shared home for their AI rules, brand voice, and department playbooks. Load live company rules, check drafts against deterministic quality checks before sending, and submit rule improvements to a human-reviewed Inbox.

## Install

In Cursor, open **Settings -> Plugins**, search for **Skilllr**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin skilllr
```

## MCP

```json
{
  "mcpServers": {
    "skilllr": {
      "type": "http",
      "url": "https://skilllr.com/api/mcp"
    }
  }
}
```

Skilllr supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own Skilllr account.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_company_rules` | Load live company AI rules, brand voice, and available team playbooks |
| `check_output` | Check drafts against deterministic company quality rules before sending |
| `save_feedback` | Submit suggested rule improvements to the human-reviewed Inbox |

## Docs

- Website: https://skilllr.com
- MCP Server URL: https://skilllr.com/api/mcp

Logo is the Skilllr logo from the vendor's plugin submission.

## License

MIT
