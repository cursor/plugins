# QueryBear

Cursor plugin that connects agents to [QueryBear](https://querybear.com) through QueryBear's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask questions about your database in plain English. QueryBear lets you inspect tables and columns, run read-only SQL and review the queries behind each answer. Try it on a sample store or connect your own data. You choose which tables and columns are available. Database credentials stay in QueryBear. Results go to the assistant. Separate tools can change individual PostgreSQL rows only where you explicitly enable writes.

## Install

In Cursor, open **Settings -> Plugins**, search for **QueryBear**, click **Install**, and complete the sign-in prompt.

Or install via command:

```
/add-plugin querybear
```

## MCP

```json
{
  "mcpServers": {
    "querybear": {
      "type": "http",
      "url": "https://mcp.querybear.com/mcp"
    }
  }
}
```

QueryBear uses OAuth 2.1 with dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own QueryBear account.

## What agents can do

### Databases and Queries

| Tool | Description |
| --- | --- |
| `list_connections` | List accessible databases and any setup steps |
| `get_schema` | Get visible tables and columns, connection ID, and any `writeAccess` grants before using `execute_sql` |
| `execute_sql` | Run one SELECT query on visible columns and tables on a read-only connection |

## Docs

- Website: https://querybear.com
- MCP Server URL: https://mcp.querybear.com/mcp

Logo is the QueryBear logo from the vendor's plugin submission.

## License

MIT
