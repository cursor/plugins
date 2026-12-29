# Clave

Cursor plugin that connects agents to [Clave](https://tryclave.ai) through Clave's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask James, Clave's AI for restaurant operators, anything about your operations, and have James do the work in your systems: inventory, ordering, forecasting, scheduling, labor, delivery reconciliation, and more.

## Install

In Cursor, open **Settings -> Plugins**, search for **Clave**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin clave
```

## MCP

```json
{
  "mcpServers": {
    "clave": {
      "type": "http",
      "url": "https://www.clave.restaurant/mcp"
    }
  }
}
```

Clave uses OAuth 2.0 with dynamic client registration (DCR), so there is no client ID or API key to configure. Each person signs in with their own Clave account.

## What agents can do

| Tool | Description |
| --- | --- |
| `ask_james` | Ask James a restaurant operations question |
| `get_access` | Read account, stores, and whether this connection can start work |
| `get_reply` | Wait for a reply still marked working |
| `get_work` | Read status of work James prepared |
| `read_file` | Read text of a file James downloaded |

## Docs

- Website: https://tryclave.ai
- MCP Server URL: https://www.clave.restaurant/mcp

Logo is the Clave logo from the vendor's plugin submission.

## License

MIT
