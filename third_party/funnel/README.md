# Funnel

Cursor plugin that connects agents to [Funnel](https://funnel.io), the marketing data hub, through Funnel's official remote [Model Context Protocol](https://modelcontextprotocol.io/) server.

Funnel brings your marketing data, field definitions, and business context together in one integration covering Google Ads, Facebook Ads (Meta), TikTok Ads, LinkedIn Ads, Google Analytics, Microsoft Advertising (Bing Ads), Shopify, HubSpot, and 600+ other platforms. Agents can list and load workspaces, find fields, pull and re-slice cross-channel data, and, with your approval, manage custom fields, exports, data sources, dashboards, portals, budgets, and scheduled tasks.

## Install

1. Open **Cursor Settings → Plugins**.
2. Search for **Funnel**.
3. Click **Install**, then complete the Funnel sign-in prompt.

Or run `/add-plugin funnel` in chat.

## MCP

```json
{
  "mcpServers": {
    "funnel": {
      "type": "http",
      "url": "https://mcp.ai.funnel.io/mcp",
      "auth": {
        "CLIENT_ID": "4HiYmsg53mSStXa3UqfStADOhZ1tF6Y0"
      }
    }
  }
}
```

Auth is OAuth 2.0 with PKCE (S256) against Funnel's authorization server at `login.funnel.io`. Funnel does not offer dynamic client registration, so the plugin pins Funnel's published public client ID — the same one in Funnel's own Cursor setup snippet. There is no secret or API key to configure. Cursor opens Funnel's sign-in page when the plugin connects, and each user signs in with their own Funnel account; the connection has the same workspace access and permissions as that user.

The URL above is Funnel's global region. If your subscription is on `app.eu.funnel.io`, use `https://mcp.eu.ai.funnel.io/mcp` instead; copy the exact server URL from **AI → MCP** in Funnel.

## Before you connect

You need a Funnel account with access to at least one workspace, and at least one connected data source in that workspace so queries return data. Write tools need the matching edit permission in the workspace. Funnel MCP is available on all plans and does not consume Flexpoints by itself, but data sources and exports created through it consume Flexpoints the same way they do in Funnel.

## What agents can do

| Area | Tools |
| --- | --- |
| Workspace preparation | `list_workspaces`, `load_workspace`, `get_workspace_context` |
| Field discovery | `search_fields` (semantic, browse, and search modes), `get_dimension_values`, `list_guides` |
| Pull and analyze data | `query_data` (query, compare_channels, aggregate, compute_metric, restore), `prepare_data` |
| Views | `visualize_data`, `visualize_budget_pacing`, `visualize_creatives`, `get_creative_images` |
| Workspace management | Tools for custom fields, exports, data sources, dashboards, portals and brands, Flexpoint usage, budgets, conventions, scheduled tasks, workspaces and users, and saved Data Explorer views |
| Measurement | `measurement_*` tools for MMM, measurement reports, incrementality tests, media plans, and forecasting (Measurement add-on only) |
| Tool search | `search_tools` |

Read tools look up data, definitions, and settings and do not change anything in Funnel. Write tools first prepare the change and show what will change; the change runs only after you approve it in the conversation, and prepared changes expire (30 minutes for most, one hour for custom field previews). The hosted server is the source of truth for tool names and schemas; see Funnel's [Quick start guide](https://help.funnel.io/en/articles/15014203-quick-start-guide-using-funnel-mcp) for the current list. Call `list_workspaces` as a read-only smoke test after connecting.

## Notes

- Have the agent run `list_workspaces`, then `load_workspace`, then `get_workspace_context` at the start of a session so later queries use your workspace's fields, conventions, and terminology.
- `query_data` returns up to 500 rows by default. If a table is truncated, re-slice it (coarser breakdown, a filter, or a shorter date range) instead of raising the row limit.
- Workspace admins can mark sensitive fields so Funnel MCP returns `(blocked)` instead of their values.
- Everything the agent can read or change follows your Funnel role in each workspace.
- Revoke access by disconnecting the plugin in Cursor.

## Docs

- Quick start guide: https://help.funnel.io/en/articles/15014203-quick-start-guide-using-funnel-mcp
- Connect Funnel MCP from Funnel AI: https://help.funnel.io/en/articles/15502539-connect-funnel-mcp-from-funnel-ai
- Funnel MCP overview: https://funnel.io/funnel-mcp
- Listing manifests: https://github.com/funnel-io/funnel-mcp
- Server URL (global): https://mcp.ai.funnel.io/mcp

Logo is Funnel's official green logomark from Funnel's brand assets.

## License

MIT
