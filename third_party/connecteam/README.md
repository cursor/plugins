# Connecteam

Cursor plugin that connects agents to [Connecteam](https://connecteam.com) through Connecteam's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Ask about your Connecteam company in plain language: who's working today, open shifts, hours and timesheets, time off and balances, tasks, forms and people. Read-only, with the signed-in admin's own Connecteam permissions.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Connecteam**.
3. Click **Install**, then complete the Connecteam sign-in prompt.

Or run `/add-plugin connecteam` in chat.

## MCP

```json
{
  "mcpServers": {
    "connecteam": {
      "type": "http",
      "url": "https://mcp.connecteam.com/mcp"
    }
  }
}
```

Auth is OAuth through Connecteam sign-in with dynamic client registration, so there is no client ID, client secret, or API key to configure. Each person signs in with their own Connecteam admin account, and tool calls run read-only with that admin's permissions.

## What agents can do

| Category | Capabilities |
| --- | --- |
| Scheduling and shifts | Check who is working today or this week, find open shifts, and inspect unconfirmed shifts |
| Time clock and timesheets | Query employee hours and timesheets |
| Time off | Check time-off requests and balances |
| Operations and people | Read tasks, forms, and people directory details |

This summary comes from Connecteam's plugin submission; the server is the source of truth for tool names and schemas, and available data depends on the signed-in admin's Connecteam permissions.

## Docs

- Website: https://connecteam.com
- Server URL: https://mcp.connecteam.com/mcp

Logo is Connecteam's mark, the favicon published on `connecteam.com`, at 256×256.

## License

MIT
