# Toku

Cursor plugin that connects agents to [Toku](https://www.toku.com/) through Toku's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Connect Toku to check your organization, review pending HR changes and see time off and leave balances. Tools depend on the products your company enables and your Toku permissions. The connector can also offer changes and payment workflows to authorized roles. Review each.

## Install

In Cursor, open **Settings -> Plugins**, search for **Toku**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin toku
```

## MCP

```json
{
  "mcpServers": {
    "toku": {
      "type": "http",
      "url": "https://api.toku.com/mcp"
    }
  }
}
```

Toku supports OAuth 2.0 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own Toku account.

## What agents can do

| Tool |
| --- |
| `get_organization` |
| `list_pending_hr_changes` |
| `list_employees` |
| `list_payroll_runs` |

## Docs

- Website: https://www.toku.com/
- MCP Server: https://api.toku.com/mcp

Logo is the Toku logo from the vendor's plugin submission.

## License

MIT
