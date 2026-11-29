# Wingify

Cursor plugin that connects agents to [Wingify](https://wingify.com), the experimentation and digital experience optimization platform (home of VWO), through Wingify's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Pull campaign reports and daily performance data, list campaigns and account configuration, analyze heatmaps and session recordings for a page, calculate A/B test sample sizes, read Data Platform segments and attributes, and create, clone, update, start, pause, or stop A/B and Split URL test campaigns in the signed-in Wingify account.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Wingify**.
3. Click **Install**, then complete the Wingify sign-in prompt, pick the account to connect, choose a permission level, and approve the connection.

Or run `/add-plugin wingify` in chat.

## MCP

```json
{
  "mcpServers": {
    "wingify": {
      "type": "http",
      "url": "https://mcp.wingify.ai/mcp"
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) and Dynamic Client Registration against Wingify's authorization server at `app.wingify.com`. Cursor registers itself and prompts for Wingify sign-in when the plugin connects, so there is no API key or client ID to configure. On the authorization screen you select the Wingify account to connect and the permission level to grant (`admin`, `publish`, `design`, or `browse`); the connection then has that level of access to that account.

The server URL above is Wingify's Global region. Wingify also runs regional servers for accounts hosted in Europe (`https://mcp-eu.wingify.ai/mcp`) and Asia (`https://mcp-as.wingify.ai/mcp`); if your account lives in one of those regions, add the matching URL as a custom MCP server instead of using this plugin.

## Before you connect

You need a Wingify account. What the agent can read and change follows the permission level you grant at sign-in and your role in the account; see Wingify's Roles and Permissions documentation. Campaign creation and status changes are write tools, so grant a level that allows them only when you want the agent to make changes.

## What agents can do

| Area | Read | Write |
| --- | --- | --- |
| Account | Get Wingify Account Details and Configuration | — |
| Campaigns | Get Wingify Campaigns List Overview, Get Wingify Campaign Report, Get Wingify Campaign Daily Data, Get Wingify Campaign Variation Code | Create Wingify A/B Test/Campaign, Create Wingify Split URL Test/Campaign, Clone Wingify Campaign, Update Wingify Campaign Configuration, Update Wingify Campaign Status |
| Planning | Calculate Sample Size | — |
| Behavior analytics | Analyze Wingify Heatmap Data, Analyze Wingify Recording Data | — |
| Data Platform | Get Wingify Data Platform entities | — |

Wingify documents 14 tools at the time of writing (9 read, 5 write). The hosted server is the source of truth for tool names and schemas; see [Connect Wingify with AI Tools using Wingify's MCP Server](https://help.wingify.com/hc/en-us/articles/58792565345305-Connect-Wingify-with-AI-Tools-using-Wingify-s-MCP-Server) for the current list. Ask for your campaigns list as a read-only smoke test after connecting.

## Notes

- `Update Wingify Campaign Status` starts, pauses, or stops live campaigns, and the create and clone tools add campaigns to your account. Confirm the campaign and the intended change before approving.
- Running campaigns cannot be modified through the MCP server; pause the campaign first, then update its configuration.
- Heatmap and recording analysis works per page (for example a pricing page) and can be narrowed to a time range.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Connect Wingify with AI tools using Wingify's MCP server: https://help.wingify.com/hc/en-us/articles/58792565345305-Connect-Wingify-with-AI-Tools-using-Wingify-s-MCP-Server
- MCP Integrations help section: https://help.wingify.com/hc/en-us/sections/58725683801369-MCP-Integrations
- Wingify REST API reference: https://developers.wingify.com/
- Server URL: https://mcp.wingify.ai/mcp

Logo is Wingify's official kea-bird favicon, published on wingify.com.

## License

MIT
