# freee

Cursor plugin that connects agents to [freee](https://www.freee.co.jp/) through freee's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect freee Accounting, HR, Invoicing, Sales, Project Management, IT Management and Sign to AI. Draft journal entries, register data, generate financial reports, calculate payroll, import estimates and log work hours, just by describing what you need.

## Install

In Cursor, open **Settings -> Plugins**, search for **freee**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin freee
```

## MCP

```json
{
  "mcpServers": {
    "freee": {
      "type": "http",
      "url": "https://mcp.freee.co.jp/mcp"
    }
  }
}
```

freee supports dynamic client registration (OAuth 2.0 with PKCE), so there is no client ID or API key to configure. Each person signs in with their own freee account.

## What agents can do

### Account and Company Management

| Tool | Description |
| --- | --- |
| `freee_auth_status` | Check current authentication status |
| `freee_clear_auth` | Clear stored authentication credentials |
| `freee_set_current_company` | Switch the active freee company |
| `freee_get_current_company` | Show the currently selected freee company |
| `freee_list_companies` | List accessible freee companies |
| `freee_current_user` | Get information about the current user |
| `freee_server_info` | Get MCP server information |

### freee API Operations

| Tool | Description |
| --- | --- |
| `freee_api_get` | Retrieve data from freee API endpoints |
| `freee_api_post` | Create records via freee API endpoints |
| `freee_api_put` | Update records via freee API endpoints |
| `freee_api_patch` | Partially update records via freee API endpoints |
| `freee_api_delete` | Delete records via freee API endpoints |
| `freee_api_bulk_get` | Execute multiple GET requests in one call |
| `freee_api_bulk_write` | Execute multiple write requests (POST/PUT/PATCH/DELETE) in one call |
| `freee_api_list_paths` | List available freee API endpoint paths |

## Docs

- Website: https://www.freee.co.jp/
- MCP Server URL: https://mcp.freee.co.jp/mcp

Logo is the freee logo from the vendor's plugin submission.

## License

MIT
